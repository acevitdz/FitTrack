import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;

const _sourceUrl =
    'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';
const _repositoryUrl = 'https://github.com/yuhonas/free-exercise-db';

Future<void> main(List<String> arguments) async {
  final limit = _readLimit(arguments);
  final outputPath = arguments
      .firstWhere(
        (argument) => argument.startsWith('--output='),
        orElse: () => '--output=assets/data/free_exercise_db_staging.json',
      )
      .substring('--output='.length);

  final response = await http.get(Uri.parse(_sourceUrl));
  if (response.statusCode != HttpStatus.ok) {
    throw HttpException(
      'Free Exercise DB download failed (${response.statusCode}).',
      uri: Uri.parse(_sourceUrl),
    );
  }

  final decoded = jsonDecode(response.body);
  if (decoded is! List) throw const FormatException('Expected a JSON list.');

  final records = <Map<String, dynamic>>[];
  for (final raw in decoded) {
    if (raw is! Map) continue;
    final source = Map<String, dynamic>.from(raw);
    final sourceId = source['id']?.toString().trim() ?? '';
    final name = source['name']?.toString().trim() ?? '';
    if (sourceId.isEmpty || name.isEmpty) continue;
    final primary = _stringList(source['primaryMuscles']);
    final secondary = _stringList(source['secondaryMuscles']);
    final instructions = _stringList(source['instructions']);
    final equipment = source['equipment']?.toString().trim() ?? '';
    final level = source['level']?.toString().trim() ?? 'beginner';
    records.add({
      'id': 'fedb_$sourceId',
      'name': name,
      'englishName': name,
      'muscleGroup': primary.isEmpty ? 'general' : primary.first,
      'difficulty': level,
      'equipment': equipment.isEmpty ? 'bodyweight' : equipment,
      'location': 'home_or_gym',
      'instructions': instructions,
      'commonMistakes': const <String>[],
      'suggestedSets': 3,
      'suggestedReps': 10,
      'description': source['category']?.toString() ?? '',
      'secondaryMuscles': secondary,
      'imageUrl': _firstImage(source['images']),
      'ownerId': null,
      // Imported records are deliberately not active until reviewed.
      'isActive': false,
      'sourceProvider': 'free_exercise_db',
      'sourceExerciseId': sourceId,
      'sourceUrl': _repositoryUrl,
      'license': 'Unlicense',
      'sourceUpdatedAt': null,
      'reviewedAt': null,
      'reviewedBy': null,
      'catalogStatus': 'draft',
    });
    if (records.length >= limit) break;
  }

  final output = File(outputPath);
  await output.parent.create(recursive: true);
  await output.writeAsString(
    const JsonEncoder.withIndent('  ').convert({
      'source': {
        'provider': 'free_exercise_db',
        'url': _repositoryUrl,
        'rawUrl': _sourceUrl,
        'license': 'Unlicense',
      },
      'importedAt': DateTime.now().toUtc().toIso8601String(),
      'reviewPolicy': 'Records are inactive until reviewed and approved.',
      'exercises': records,
    }),
  );
  stdout.writeln('Wrote ${records.length} staging exercises to ${output.path}');
}

int _readLimit(List<String> arguments) {
  final value = arguments
      .firstWhere(
        (argument) => argument.startsWith('--limit='),
        orElse: () => '--limit=100',
      )
      .substring('--limit='.length);
  final limit = int.tryParse(value);
  if (limit == null || limit < 1 || limit > 1000) {
    throw const FormatException('--limit must be between 1 and 1000.');
  }
  return limit;
}

List<String> _stringList(Object? value) => value is List
    ? value
          .map((item) => item.toString().trim())
          .where((item) => item.isNotEmpty)
          .toList()
    : const [];

String? _firstImage(Object? value) {
  final images = _stringList(value);
  if (images.isEmpty) return null;
  return Uri.https(
    'raw.githubusercontent.com',
    '/yuhonas/free-exercise-db/main/exercises/${images.first}',
  ).toString();
}
