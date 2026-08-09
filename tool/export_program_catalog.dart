import 'dart:convert';
import 'dart:io';

import 'package:fittrack/data/program_seed_data.dart';
import 'package:fittrack/models/exercise.dart';
import 'package:fittrack/services/program_catalog_validator.dart';

const _reviewedExerciseInput = 'assets/data/free_exercise_db_reviewed.json';
const _defaultOutput = 'assets/data/program_catalog_reviewed.json';

void main(List<String> arguments) {
  final outputPath = _argument(arguments, 'output') ?? _defaultOutput;
  final reviewed = jsonDecode(File(_reviewedExerciseInput).readAsStringSync());
  if (reviewed is! Map || reviewed['exercises'] is! List) {
    throw const FormatException('Reviewed exercise catalog is invalid.');
  }
  final referencedExerciseIds = {
    for (final version in ProgramSeedData.versions)
      for (final session in version.allSessions)
        for (final block in [
          ...session.blocks,
          for (final variant in session.readinessVariants) ...variant.blocks,
        ])
          for (final prescription in block.prescriptions) ...[
            prescription.exerciseId,
            ...prescription.alternativeExerciseIds,
          ],
  }.toList()..sort();
  final exercises = <Exercise>[
    for (final item in reviewed['exercises'] as List)
      Exercise.fromJson(Map<String, dynamic>.from(item as Map)),
    // The authored FitTrack seed catalog is validated by Flutter tests. These
    // placeholders let this standalone exporter validate references without
    // importing Material/`dart:ui` through SeedData.
    for (final id in referencedExerciseIds)
      if (!id.startsWith('fedb_')) _localCatalogPlaceholder(id),
  ];

  const validator = ProgramCatalogValidator();
  for (final version in ProgramSeedData.versions) {
    final result = validator.validate(version, exercises: exercises);
    if (!result.isValid) {
      throw StateError('${version.id}: ${result.errors.join(', ')}');
    }
  }

  final exportedAt = DateTime.now().toUtc().toIso8601String();
  final output = File(outputPath)..parent.createSync(recursive: true);
  output.writeAsStringSync(
    const JsonEncoder.withIndent('  ').convert({
      'schemaVersion': 2,
      'exportedAt': exportedAt,
      'defaultProgramVersionId':
          ProgramSeedData.defaultFallbackProgramVersionId,
      'routeCount': ProgramSeedData.programs.length,
      'programCount': ProgramSeedData.programs.length,
      'programVersionCount': ProgramSeedData.versions.length,
      'referencedExerciseIds': referencedExerciseIds,
      'programs': ProgramSeedData.programs
          .map((program) => program.toJson())
          .toList(),
      'programVersions': ProgramSeedData.versions
          .map((version) => version.toJson())
          .toList(),
    }),
  );
  stdout.writeln(
    'Wrote ${ProgramSeedData.programs.length} programs and '
    '${ProgramSeedData.versions.length} versions to $outputPath',
  );
}

Exercise _localCatalogPlaceholder(String id) => Exercise(
  id: id,
  name: id,
  englishName: id,
  muscleGroup: 'FitTrack seed',
  difficulty: 'Cơ bản',
  equipment: 'Theo catalog FitTrack',
  location: 'Theo catalog FitTrack',
  instructions: const ['Theo hướng dẫn FitTrack.', 'Thực hiện có kiểm soát.'],
  commonMistakes: const ['Không bỏ qua cue an toàn.'],
  suggestedSets: 1,
  suggestedReps: 1,
);

String? _argument(List<String> arguments, String name) {
  final prefix = '--$name=';
  for (final argument in arguments) {
    if (argument.startsWith(prefix)) return argument.substring(prefix.length);
  }
  return null;
}
