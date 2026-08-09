import 'package:flutter/material.dart';

import '../../models/exercise.dart';
import '../../services/workout_insights.dart';
import '../../state/app_state.dart';
import '../../theme/app_colors.dart';
import '../../widgets/common_widgets.dart';

enum _ProgressWindow { sevenDays, thirtyDays, ninetyDays }

extension on _ProgressWindow {
  String get label => switch (this) {
    _ProgressWindow.sevenDays => '7 ngày',
    _ProgressWindow.thirtyDays => '30 ngày',
    _ProgressWindow.ninetyDays => '90 ngày',
  };

  int get days => switch (this) {
    _ProgressWindow.sevenDays => 7,
    _ProgressWindow.thirtyDays => 30,
    _ProgressWindow.ninetyDays => 90,
  };
}

/// Progress for one exercise in the curated program.
///
/// This intentionally reports only verified sessions and completed sets. It
/// does not collect external load, actual reps, or volume, matching FitTrack's
/// guided-confirmation product contract.
class ExerciseProgressScreen extends StatefulWidget {
  const ExerciseProgressScreen({
    super.key,
    required this.state,
    required this.exercise,
  });

  final AppState state;
  final Exercise exercise;

  @override
  State<ExerciseProgressScreen> createState() => _ExerciseProgressScreenState();
}

class _ExerciseProgressScreenState extends State<ExerciseProgressScreen> {
  var _window = _ProgressWindow.thirtyDays;

  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();
    final windowStart = now.subtract(Duration(days: _window.days));
    final stats = computeExerciseProgress(
      exerciseId: widget.exercise.id,
      completions: widget.state.completedTargetWorkouts,
      windowStart: windowStart,
      now: now,
    );

    return Scaffold(
      appBar: AppBar(title: const Text('Tiến độ bài tập')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 32),
        children: [
          Text(
            widget.exercise.name,
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 4),
          Text(
            widget.exercise.muscleGroup,
            style: const TextStyle(color: AppColors.textMuted),
          ),
          const SizedBox(height: 12),
          const Text(
            'Chỉ tính các hiệp đã xác nhận trong lộ trình tự động; không dùng tạ hoặc volume.',
            style: TextStyle(color: AppColors.textMuted, fontSize: 12),
          ),
          const SizedBox(height: 14),
          Wrap(
            spacing: 8,
            children: [
              for (final window in _ProgressWindow.values)
                ChoiceChip(
                  label: Text(window.label),
                  selected: _window == window,
                  onSelected: (_) => setState(() => _window = window),
                ),
            ],
          ),
          const SizedBox(height: 18),
          Row(
            children: [
              Expanded(
                child: MetricCard(
                  label: 'Số buổi',
                  value: '${stats.totalSessions}',
                  icon: Icons.event_repeat_outlined,
                  color: AppColors.primary,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: MetricCard(
                  label: 'Hiệp hoàn tất',
                  value: '${stats.totalCompletedSets}',
                  icon: Icons.check_circle_outline,
                  color: AppColors.success,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          MetricCard(
            label: 'Tần suất trung bình',
            value: '${stats.sessionsPerWeek.toStringAsFixed(1)} buổi/tuần',
            icon: Icons.repeat,
            color: AppColors.accent,
          ),
          const SizedBox(height: 22),
          Text(
            'Lịch sử gần đây',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          const SizedBox(height: 8),
          if (stats.recentSessions.isEmpty)
            const EmptyState(
              icon: Icons.show_chart,
              title: 'Chưa có dữ liệu',
              message:
                  'Hoàn thành bài tập trong lộ trình để xem số buổi và số hiệp.',
            )
          else
            for (final session in stats.recentSessions)
              Card(
                child: ListTile(
                  leading: const CircleAvatar(
                    backgroundColor: AppColors.paleBlue,
                    child: Icon(Icons.fitness_center),
                  ),
                  title: Text(_formatDate(session.date)),
                  subtitle: Text(
                    '${session.completedSets} hiệp hoàn tất · ${session.completionId}',
                  ),
                ),
              ),
        ],
      ),
    );
  }

  String _formatDate(DateTime value) =>
      '${value.day.toString().padLeft(2, '0')}/'
      '${value.month.toString().padLeft(2, '0')}/${value.year}';
}
