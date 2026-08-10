import 'package:flutter_test/flutter_test.dart';
import 'package:fittrack/models/active_workout.dart';
import 'package:fittrack/models/exercise.dart';

void main() {
  group('LegacySnapshotCompatibility', () {
    test('restores legacy json without execution fields into valid defaults for repetition', () {
      final legacyJson = <String, dynamic>{
        'exerciseId': 'squat',
        'name': 'Squat không tạ',
        'setCount': 3,
        'target': {
          'type': 'repetitions',
          'label': '10 lần',
          'minimum': 10,
          'maximum': 10,
        },
        'preparationSeconds': 5,
        'workDurationSeconds': 30,
        'restSeconds': 45,
        'cues': <String>[],
        'instructions': <String>[],
        'commonMistakes': <String>[],
      };

      final snapshot = WorkoutExerciseSnapshot.fromJson(legacyJson);
      expect(snapshot.executionMode, ExerciseExecutionMode.repetition);
      expect(snapshot.cueMode, ExerciseCueMode.voice);
      expect(snapshot.tempoUp, 2);
      expect(snapshot.tempoHold, 1);
      expect(snapshot.tempoDown, 2);
    });

    test('restores legacy json without execution fields into valid defaults for timer', () {
      final legacyJson = <String, dynamic>{
        'exerciseId': 'plank',
        'name': 'Plank',
        'setCount': 3,
        'target': {
          'type': 'duration_seconds',
          'label': '30 giây',
          'minimum': 30,
          'maximum': 30,
        },
        'preparationSeconds': 5,
        'workDurationSeconds': 30,
        'restSeconds': 45,
        'cues': <String>[],
        'instructions': <String>[],
        'commonMistakes': <String>[],
      };

      final snapshot = WorkoutExerciseSnapshot.fromJson(legacyJson);
      expect(snapshot.executionMode, ExerciseExecutionMode.timer);
      expect(snapshot.cueMode, ExerciseCueMode.countdown);
      expect(snapshot.tempoUp, 2);
      expect(snapshot.tempoHold, 1);
      expect(snapshot.tempoDown, 2);
    });
  });
}
