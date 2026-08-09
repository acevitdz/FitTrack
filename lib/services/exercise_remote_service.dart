import 'dart:convert';

import 'package:http/http.dart' as http;

import '../models/exercise.dart';

sealed class ExerciseLoadFailure implements Exception {
  const ExerciseLoadFailure(this.message);
  final String message;
}

class ExerciseTimeoutFailure extends ExerciseLoadFailure {
  const ExerciseTimeoutFailure() : super('Máy chủ phản hồi quá chậm.');
}

class ExerciseServerFailure extends ExerciseLoadFailure {
  const ExerciseServerFailure(super.message);
}

class ExerciseFormatFailure extends ExerciseLoadFailure {
  const ExerciseFormatFailure() : super('Dữ liệu bài tập không hợp lệ.');
}

class ExerciseRemoteService {
  ExerciseRemoteService({http.Client? client})
    : _client = client ?? http.Client();

  final http.Client _client;

  Future<List<Exercise>> fetchExercises(Uri endpoint) async {
    try {
      final response = await _client
          .get(endpoint, headers: const {'Accept': 'application/json'})
          .timeout(const Duration(seconds: 10));
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw ExerciseServerFailure('Máy chủ trả về ${response.statusCode}.');
      }
      final decoded = jsonDecode(utf8.decode(response.bodyBytes));
      if (decoded is! List) throw const ExerciseFormatFailure();
      return decoded
          .map((item) => Exercise.fromJson(item as Map<String, dynamic>))
          .toList(growable: false);
    } on ExerciseLoadFailure {
      rethrow;
    } on FormatException {
      throw const ExerciseFormatFailure();
    } on Object catch (error) {
      if (error.toString().contains('TimeoutException')) {
        throw const ExerciseTimeoutFailure();
      }
      throw ExerciseServerFailure(error.toString());
    }
  }

  void close() => _client.close();
}
