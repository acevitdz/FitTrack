const { setGlobalOptions } = require("firebase-functions/v2");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
const { getStorage } = require("firebase-admin/storage");

initializeApp();
setGlobalOptions({ region: "asia-southeast1", maxInstances: 10 });

const USER_COLLECTIONS = [
  "profile",
  "settings",
  "training",
  "schedule",
  "workoutHistory",
  "health",
  "library",
  "achievements",
  "sync",
  "weightActivityDays",
  "workoutActivityDays",
  "appState",
];

exports.buildDataExport = onDocumentCreated(
  "dataExportRequests/{requestId}",
  async (event) => {
    const request = event.data;
    if (!request) return;
    const data = request.data();
    const uid = data.userId;
    if (!uid || data.status !== "requested") return;

    const firestore = getFirestore();
    const requestRef = request.ref;
    const deletionLockRef = firestore
      .collection("_accountDeletionLocks")
      .doc(uid);
    try {
      if ((await deletionLockRef.get()).exists) {
        await requestRef.update({
          status: "cancelled",
          failureReason: "account_deletion_requested",
          updatedAt: Timestamp.now(),
        });
        return;
      }
      await requestRef.update({
        status: "processing",
        updatedAt: Timestamp.now(),
      });
      const userRef = firestore.collection("users").doc(uid);
      const userDocument = await userRef.get();
      const domains = {};
      for (const collectionName of USER_COLLECTIONS) {
        const snapshot = await userRef.collection(collectionName).get();
        domains[collectionName] = Object.fromEntries(
          snapshot.docs.map((document) => [
            document.id,
            jsonSafe(document.data()),
          ]),
        );
      }
      const payload = {
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        userId: uid,
        account: userDocument.exists ? jsonSafe(userDocument.data()) : null,
        domains,
      };
      const storagePath = `exports/${uid}/${event.params.requestId}`;
      await getStorage().bucket().file(storagePath).save(
        Buffer.from(JSON.stringify(payload, null, 2), "utf8"),
        {
          resumable: false,
          metadata: {
            contentType: "application/json; charset=utf-8",
            cacheControl: "private, max-age=0, no-store",
          },
        },
      );
      if ((await deletionLockRef.get()).exists) {
        await getStorage().bucket().file(storagePath).delete({
          ignoreNotFound: true,
        });
        await requestRef.update({
          status: "cancelled",
          storagePath: null,
          failureReason: "account_deletion_requested",
          updatedAt: Timestamp.now(),
        });
        return;
      }
      const expiresAt = Timestamp.fromMillis(
        Date.now() + 7 * 24 * 60 * 60 * 1000,
      );
      await requestRef.update({
        status: "ready",
        storagePath,
        expiresAt,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      try {
        await requestRef.update({
          status: "failed",
          failureReason: safeError(error),
          updatedAt: Timestamp.now(),
        });
      } catch (updateError) {
        console.error("Could not persist export failure", updateError);
      }
    }
  },
);

exports.deleteAccountData = onDocumentCreated(
  {
    document: "accountDeletionRequests/{requestId}",
    retry: true,
  },
  async (event) => {
    const request = event.data;
    if (!request) return;
    const data = request.data();
    const uid = data.userId;
    if (!uid || data.status !== "requested") return;

    const firestore = getFirestore();
    const requestRef = request.ref;
    const userRef = firestore.collection("users").doc(uid);
    const deletionLockRef = firestore
      .collection("_accountDeletionLocks")
      .doc(uid);
    try {
      await deletionLockRef.set({
        userId: uid,
        requestId: event.params.requestId,
        createdAt: Timestamp.now(),
      });
      await requestRef.update({
        status: "processing",
        updatedAt: Timestamp.now(),
      });
      await userRef.set(
        {
          status: "deletion_pending",
          statusUpdatedAt: Timestamp.now(),
        },
        { merge: true },
      );
      await firestore.recursiveDelete(userRef);
      const bucket = getStorage().bucket();
      await bucket.deleteFiles({ prefix: `users/${uid}/`, force: true });
      await bucket.deleteFiles({ prefix: `exports/${uid}/`, force: true });
      const exportRequests = await firestore
        .collection("dataExportRequests")
        .where("userId", "==", uid)
        .get();
      const writer = firestore.bulkWriter();
      for (const exportRequest of exportRequests.docs) {
        writer.delete(exportRequest.ref);
      }
      await writer.close();
      try {
        await getAuth().deleteUser(uid);
      } catch (error) {
        if (error.code !== "auth/user-not-found") throw error;
      }
      await requestRef.update({
        status: "completed",
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      try {
        await userRef.set(
          {
            status: "deletion_pending",
            statusReason: "account_deletion_retrying",
            statusUpdatedAt: Timestamp.now(),
          },
          { merge: true },
        );
      } catch (statusError) {
        console.error("Could not persist deletion lock status", statusError);
      }
      await requestRef.update({
        status: "failed",
        failureReason: safeError(error),
        updatedAt: Timestamp.now(),
      });
      throw error;
    }
  },
);

function jsonSafe(value) {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(jsonSafe);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, jsonSafe(item)]),
    );
  }
  return value;
}

function safeError(error) {
  const message = error instanceof Error ? error.message : String(error);
  return message.slice(0, 500);
}
