import 'package:fittrack/data/seed_data.dart';
import 'package:fittrack/screens/exercises/exercise_library_screen.dart';
import 'package:fittrack/services/notification_service.dart';
import 'package:fittrack/state/app_state.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class _NoopNotifications extends NotificationService {
  @override
  Future<void> initialize() async {}
}

void main() {
  testWidgets('exercise library omits records marked as duplicates', (
    tester,
  ) async {
    final state = AppState(
      firebaseAvailable: false,
      notificationService: _NoopNotifications(),
      testExerciseCatalog: SeedData.exercises,
    );
    final visible = state.templateExercises.first.copyWith(imageUrl: '');
    final hidden = visible.copyWith(
      id: 'hidden-duplicate-test',
      name: 'Bài trùng bị ẩn',
      sourceExerciseId: 'hidden-duplicate-test',
      isLibraryVisible: false,
    );
    state.exercises = [visible, hidden];

    await tester.pumpWidget(
      MaterialApp(home: ExerciseLibraryScreen(state: state)),
    );
    await tester.pump();

    expect(find.text(visible.name), findsOneWidget);
    expect(find.text('Bài trùng bị ẩn'), findsNothing);
    expect(find.textContaining('1/1 bài'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
