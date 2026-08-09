import 'package:fittrack/services/bundled_exercise_catalog.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'reviewed demo catalog covers muscle, equipment and experience filters',
    () async {
      final exercises = await const BundledExerciseCatalog().load();

      expect(exercises, hasLength(81));
      expect(exercises.map((item) => item.id).toSet(), hasLength(81));
      expect(exercises.every((item) => item.isCatalogApproved), isTrue);
      expect(
        exercises.map((item) => item.muscleGroup).toSet(),
        containsAll(<String>{'Ngực', 'Lưng giữa', 'Vai', 'Bụng', 'Đùi trước'}),
      );
      expect(
        exercises.map((item) => item.equipment).toSet(),
        containsAll(<String>{'Không dụng cụ', 'Tạ đơn', 'Đòn tạ', 'Máy tập'}),
      );
      expect(
        exercises.map((item) => item.difficulty).toSet(),
        containsAll(<String>{'Cơ bản', 'Trung bình', 'Nâng cao'}),
      );
      expect(
        exercises.any(
          (item) =>
              item.name.toLowerCase().contains('chống đẩy') &&
              item.englishName.toLowerCase().contains('push'),
        ),
        isTrue,
      );
    },
  );
}
