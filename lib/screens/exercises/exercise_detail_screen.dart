import 'package:flutter/material.dart';

import '../../models/exercise.dart';
import '../../models/program.dart';
import '../../state/app_state.dart';
import '../../theme/app_colors.dart';
import '../../widgets/common_widgets.dart';
import 'exercise_progress_screen.dart';

class ExerciseDetailScreen extends StatefulWidget {
  const ExerciseDetailScreen({
    super.key,
    required this.state,
    required this.exercise,
  });
  final AppState state;
  final Exercise exercise;

  @override
  State<ExerciseDetailScreen> createState() => _ExerciseDetailScreenState();
}

class _ExerciseDetailScreenState extends State<ExerciseDetailScreen> {
  @override
  Widget build(BuildContext context) {
    final exercise = widget.exercise;
    final favorite = widget.state.favoriteExerciseIds.contains(exercise.id);
    final usages = _programUsages(exercise.id);
    final imageProvider = fitTrackImageProvider(exercise.imageUrl);
    return Scaffold(
      appBar: AppBar(
        title: Text(exercise.name),
        actions: [
          IconButton(
            tooltip: favorite ? 'Bỏ yêu thích' : 'Yêu thích',
            onPressed: () {
              widget.state.toggleFavorite(exercise.id);
              setState(() {});
            },
            icon: Icon(favorite ? Icons.favorite : Icons.favorite_border),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(18),
            child: AspectRatio(
              aspectRatio: 4 / 3,
              child: Container(
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [AppColors.navySurface, AppColors.action],
                  ),
                  image: imageProvider == null
                      ? null
                      : DecorationImage(
                          image: imageProvider,
                          fit: BoxFit.contain,
                        ),
                ),
                child: imageProvider == null
                    ? const Icon(
                        Icons.fitness_center,
                        size: 72,
                        color: Colors.white,
                      )
                    : null,
              ),
            ),
          ),
          const SizedBox(height: 18),
          Text(exercise.name, style: Theme.of(context).textTheme.headlineSmall),
          if (exercise.englishName.isNotEmpty)
            Text(
              exercise.englishName,
              style: const TextStyle(color: AppColors.textMuted),
            ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              Chip(label: Text(exercise.muscleGroup)),
              Chip(label: Text(exercise.difficulty)),
              Chip(label: Text(exercise.equipment)),
              Chip(label: Text(exercise.location)),
            ],
          ),
          if (exercise.secondaryMuscles.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(
              'Nhóm cơ phụ: ${exercise.secondaryMuscles.join(', ')}',
              style: const TextStyle(color: AppColors.textMuted),
            ),
          ],
          if (exercise.description.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text(exercise.description),
          ],
          const SizedBox(height: 18),
          Card(
            color: AppColors.paleBlue.withValues(alpha: .35),
            child: ListTile(
              leading: const Icon(Icons.insights_outlined),
              title: const Text('Xem tiến độ bài tập'),
              subtitle: const Text(
                'Theo dõi số buổi, số hiệp hoàn tất và tần suất trong lộ trình.',
              ),
              trailing: const Icon(Icons.chevron_right),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (_) => ExerciseProgressScreen(
                    state: widget.state,
                    exercise: exercise,
                  ),
                ),
              ),
            ),
          ),
          const SizedBox(height: 22),
          Text('Cách thực hiện', style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: 8),
          for (var index = 0; index < exercise.instructions.length; index++)
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: CircleAvatar(child: Text('${index + 1}')),
              title: Text(exercise.instructions[index]),
            ),
          if (exercise.commonMistakes.isNotEmpty) ...[
            const SizedBox(height: 18),
            Text(
              'Lỗi thường gặp',
              style: Theme.of(context).textTheme.titleLarge,
            ),
            const SizedBox(height: 8),
            for (final mistake in exercise.commonMistakes)
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: const Icon(
                  Icons.warning_amber,
                  color: AppColors.warning,
                ),
                title: Text(mistake),
              ),
          ],
          const SizedBox(height: 18),
          Text(
            'Mức tham khảo trong thư viện',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          const SizedBox(height: 8),
          Card(
            color: AppColors.paleBlue.withValues(alpha: .35),
            child: ListTile(
              leading: const Icon(Icons.format_list_numbered),
              title: Text(
                '${exercise.suggestedSets} hiệp × ${exercise.suggestedReps} lần',
              ),
              subtitle: const Text(
                'Chỉ để tham khảo. Khi tập, mục tiêu trong phiên bản chương trình luôn được ưu tiên.',
              ),
            ),
          ),
          const SizedBox(height: 18),
          Text(
            'Đang được dùng trong lộ trình',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          const SizedBox(height: 8),
          if (usages.isEmpty)
            const Text(
              'Chưa có chương trình đã phát hành sử dụng bài này.',
              style: TextStyle(color: AppColors.textMuted),
            )
          else
            Card(
              child: Column(
                children: [
                  for (var index = 0; index < usages.length; index++) ...[
                    ListTile(
                      leading: const Icon(Icons.route_outlined),
                      title: Text(usages[index].programTitle),
                      subtitle: Text(
                        '${usages[index].sessionTitle} • phiên bản ${usages[index].version}',
                      ),
                    ),
                    if (index < usages.length - 1) const Divider(height: 1),
                  ],
                ],
              ),
            ),
          const SizedBox(height: 18),
          Text(
            'Nguồn và phiên bản nội dung',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          const SizedBox(height: 8),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    exercise.sourceProvider == 'free_exercise_db'
                        ? 'Free Exercise DB · ${exercise.license ?? 'chưa rõ giấy phép'}'
                        : 'Nội dung do FitTrack biên soạn',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  if (exercise.sourceUrl?.isNotEmpty == true)
                    Text(
                      exercise.sourceUrl!,
                      style: const TextStyle(color: AppColors.textMuted),
                    ),
                  if (exercise.reviewedBy?.isNotEmpty == true) ...[
                    const SizedBox(height: 6),
                    Text(
                      'Đã duyệt: ${exercise.reviewedBy}'
                      '${exercise.reviewedAt?.isNotEmpty == true ? ' · ${exercise.reviewedAt}' : ''}',
                      style: const TextStyle(
                        color: AppColors.textMuted,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
          for (final source in _sourcesForExercise(exercise.id))
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.source_outlined),
              title: Text(source.title),
              subtitle: Text('${source.publisher} • ${source.url}'),
            ),
          const SizedBox(height: 16),
          const Text(
            'Số hiệp, mục tiêu và lịch chỉ xuất hiện trong chương trình đã phát hành. Người dùng không thêm bài này vào kế hoạch thủ công.',
            style: TextStyle(color: AppColors.textMuted, fontSize: 12),
          ),
        ],
      ),
    );
  }

  List<_ExerciseProgramUsage> _programUsages(String exerciseId) {
    final result = <_ExerciseProgramUsage>[];
    final seen = <String>{};
    for (final version in widget.state.catalogProgramVersions) {
      final program = widget.state.programs
          .where((item) => item.id == version.programId)
          .firstOrNull;
      for (final session in version.allSessions) {
        final prescriptions = <ExercisePrescription>[
          for (final block in session.blocks) ...block.prescriptions,
          for (final variant in session.readinessVariants)
            for (final block in variant.blocks) ...block.prescriptions,
        ];
        if (!prescriptions.any(
          (item) =>
              item.exerciseId == exerciseId ||
              item.alternativeExerciseIds.contains(exerciseId),
        )) {
          continue;
        }
        final key = '${version.id}:${session.id}';
        if (!seen.add(key)) continue;
        result.add(
          _ExerciseProgramUsage(
            programTitle: widget.state.displayProgramTitle(
              version,
              program: program,
            ),
            version: version.version,
            sessionTitle: AppState.displaySessionTitle(session.title),
          ),
        );
      }
    }
    return result;
  }

  List<SourceReference> _sourcesForExercise(String exerciseId) {
    final sourceById = <String, SourceReference>{};
    final usedVersionIds = _programUsages(
      exerciseId,
    ).map((usage) => '${usage.programTitle}:${usage.version}').toSet();
    if (usedVersionIds.isEmpty) return const [];
    for (final version in widget.state.catalogProgramVersions) {
      final program = widget.state.programs
          .where((item) => item.id == version.programId)
          .firstOrNull;
      if (!usedVersionIds.contains(
        '${widget.state.displayProgramTitle(version, program: program)}:${version.version}',
      )) {
        continue;
      }
      for (final source in version.sourceRefs) {
        sourceById[source.id] = source;
      }
    }
    return sourceById.values.toList();
  }
}

class _ExerciseProgramUsage {
  const _ExerciseProgramUsage({
    required this.programTitle,
    required this.version,
    required this.sessionTitle,
  });

  final String programTitle;
  final String version;
  final String sessionTitle;
}
