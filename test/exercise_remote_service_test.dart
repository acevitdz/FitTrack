import 'dart:convert';

import 'package:fittrack/services/exercise_remote_service.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/testing.dart';
import 'package:http/http.dart' as http;

void main() {
  test('HTTP service parses typed exercise list', () async {
    final client = MockClient((request) async {
      expect(request.headers['Accept'], 'application/json');
      return http.Response(
        jsonEncode([
          {
            'id': 'push_up',
            'name': 'Chống đẩy',
            'englishName': 'Push-up',
            'muscleGroup': 'Ngực',
            'difficulty': 'Cơ bản',
            'equipment': 'Không dụng cụ',
            'location': 'Tại nhà',
            'instructions': ['Giữ thân thẳng'],
            'commonMistakes': ['Võng lưng'],
            'suggestedSets': 3,
            'suggestedReps': 10,
          },
        ]),
        200,
        headers: {'content-type': 'application/json; charset=utf-8'},
      );
    });
    final service = ExerciseRemoteService(client: client);

    final result = await service.fetchExercises(
      Uri.parse('https://example.test/exercises'),
    );

    expect(result, hasLength(1));
    expect(result.single.name, 'Chống đẩy');
  });

  test('HTTP service exposes server failure for status 500', () async {
    final service = ExerciseRemoteService(
      client: MockClient((_) async => http.Response('error', 500)),
    );

    expect(
      () => service.fetchExercises(Uri.parse('https://example.test/exercises')),
      throwsA(isA<ExerciseServerFailure>()),
    );
  });
}
