import 'dart:async';

import 'package:flutter/material.dart';

import '../../models/exercise.dart';
import '../../state/app_state.dart';
import '../../theme/app_colors.dart';
import '../../widgets/common_widgets.dart';
import 'exercise_detail_screen.dart';
import 'exercise_filter_sheet.dart';

enum _ExerciseSort { name, favoritesFirst }

class ExerciseLibraryScreen extends StatefulWidget {
  const ExerciseLibraryScreen({super.key, required this.state});
  final AppState state;

  @override
  State<ExerciseLibraryScreen> createState() => _ExerciseLibraryScreenState();
}

class _ExerciseLibraryScreenState extends State<ExerciseLibraryScreen> {
  final _search = TextEditingController();
  Timer? _debounce;
  String _query = '';
  String _muscle = 'Tất cả';
  ExerciseFilterValue _filters = const ExerciseFilterValue();
  _ExerciseSort _sort = _ExerciseSort.name;

  @override
  void dispose() {
    _debounce?.cancel();
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final libraryExercises = widget.state.templateExercises
        .where((item) => item.isLibraryVisible)
        .toList(growable: false);
    final muscles = {
      'Tất cả',
      ...libraryExercises.map((item) => item.muscleGroup),
    }.toList();
    final normalized = _query.trim().toLowerCase();
    final exercises =
        libraryExercises.where((item) {
          final matchesQuery =
              normalized.isEmpty ||
              [
                item.name,
                item.englishName,
                item.muscleGroup,
                ...item.secondaryMuscles,
                item.equipment,
                item.location,
                item.description,
                ...item.instructions,
              ].any((value) => value.toLowerCase().contains(normalized));
          return matchesQuery &&
              (_muscle == 'Tất cả' || item.muscleGroup == _muscle) &&
              (_filters.difficulties.isEmpty ||
                  _filters.difficulties.contains(item.difficulty)) &&
              (_filters.equipment.isEmpty ||
                  _filters.equipment.contains(item.equipment)) &&
              (!_filters.favoritesOnly ||
                  widget.state.favoriteExerciseIds.contains(item.id));
        }).toList()..sort((left, right) {
          if (_sort == _ExerciseSort.favoritesFirst) {
            final leftFavorite = widget.state.favoriteExerciseIds.contains(
              left.id,
            );
            final rightFavorite = widget.state.favoriteExerciseIds.contains(
              right.id,
            );
            final favoriteOrder = rightFavorite.toString().compareTo(
              leftFavorite.toString(),
            );
            if (favoriteOrder != 0) return favoriteOrder;
          }
          return left.name.toLowerCase().compareTo(right.name.toLowerCase());
        });
    final activeFilterCount = _filters.count + (_muscle == 'Tất cả' ? 0 : 1);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Thư viện bài tập'),
        actions: [
          PopupMenuButton<_ExerciseSort>(
            initialValue: _sort,
            tooltip: 'Sắp xếp',
            icon: const Icon(Icons.sort),
            onSelected: (value) => setState(() => _sort = value),
            itemBuilder: (_) => const [
              PopupMenuItem(value: _ExerciseSort.name, child: Text('Tên A–Z')),
              PopupMenuItem(
                value: _ExerciseSort.favoritesFirst,
                child: Text('Yêu thích trước'),
              ),
            ],
          ),
          Badge(
            isLabelVisible: activeFilterCount > 0,
            label: Text('$activeFilterCount'),
            child: IconButton(
              tooltip: 'Bộ lọc',
              onPressed: _openFilters,
              icon: const Icon(Icons.tune),
            ),
          ),
          const SizedBox(width: 8),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 10),
            child: TextField(
              controller: _search,
              decoration: const InputDecoration(
                prefixIcon: Icon(Icons.search),
                hintText: 'Tìm kiếm bài tập...',
              ),
              onChanged: (value) {
                _debounce?.cancel();
                _debounce = Timer(const Duration(milliseconds: 250), () {
                  if (mounted) setState(() => _query = value);
                });
              },
            ),
          ),
          SizedBox(
            height: 46,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              children: [
                for (final muscle in muscles)
                  Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(
                      label: Text(muscle),
                      selected: _muscle == muscle,
                      onSelected: (_) => setState(() => _muscle = muscle),
                    ),
                  ),
              ],
            ),
          ),
          Padding(
            padding: EdgeInsets.fromLTRB(16, 8, 16, 4),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    '${exercises.length}/${libraryExercises.length} bài • Thư viện chỉ để xem',
                    style: const TextStyle(
                      color: AppColors.textMuted,
                      fontSize: 12,
                    ),
                  ),
                ),
                if (activeFilterCount > 0 || normalized.isNotEmpty)
                  TextButton(
                    onPressed: _clearFilters,
                    child: const Text('Xóa lọc'),
                  ),
              ],
            ),
          ),
          Expanded(
            child:
                libraryExercises.isEmpty &&
                    widget.state.exerciseCatalogError != null
                ? EmptyState(
                    icon: Icons.cloud_off_outlined,
                    title: 'Chưa tải được danh mục Firebase',
                    message: widget.state.exerciseCatalogError!,
                    action: FilledButton.icon(
                      onPressed: widget.state.exerciseCatalogLoading
                          ? null
                          : () async {
                              await widget.state.refreshExerciseCatalog();
                              if (mounted) setState(() {});
                            },
                      icon: widget.state.exerciseCatalogLoading
                          ? const SizedBox.square(
                              dimension: 18,
                              child: CircularProgressIndicator(strokeWidth: 2),
                            )
                          : const Icon(Icons.refresh),
                      label: Text(
                        widget.state.exerciseCatalogLoading
                            ? 'Đang tải'
                            : 'Thử lại',
                      ),
                    ),
                  )
                : exercises.isEmpty
                ? const EmptyState(
                    icon: Icons.search_off,
                    title: 'Không tìm thấy bài tập',
                    message: 'Hãy thử từ khóa hoặc nhóm cơ khác.',
                  )
                : LayoutBuilder(
                    builder: (context, constraints) {
                      final columns = constraints.maxWidth >= 400
                          ? 3
                          : constraints.maxWidth >= 520
                          ? 2
                          : 1;
                      return GridView.builder(
                        padding: const EdgeInsets.fromLTRB(12, 8, 12, 32),
                        gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                          crossAxisCount: columns,
                          mainAxisExtent: 268,
                          crossAxisSpacing: 10,
                          mainAxisSpacing: 10,
                        ),
                        itemCount: exercises.length,
                        itemBuilder: (_, index) => _ExerciseCard(
                          state: widget.state,
                          exercise: exercises[index],
                          onChanged: () => setState(() {}),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }

  Future<void> _openFilters() async {
    final result = await showExerciseFilterSheet(
      context,
      initial: _filters,
      availableEquipment: widget.state.templateExercises
          .where((exercise) => exercise.isLibraryVisible)
          .map((exercise) => exercise.equipment)
          .toSet(),
    );
    if (result != null && mounted) setState(() => _filters = result);
  }

  void _clearFilters() {
    _debounce?.cancel();
    _search.clear();
    setState(() {
      _query = '';
      _muscle = 'Tất cả';
      _filters = const ExerciseFilterValue();
    });
  }
}

class _ExerciseCard extends StatelessWidget {
  const _ExerciseCard({
    required this.state,
    required this.exercise,
    required this.onChanged,
  });
  final AppState state;
  final Exercise exercise;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    final favorite = state.favoriteExerciseIds.contains(exercise.id);
    return Card(
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: () => Navigator.push(
          context,
          MaterialPageRoute(
            builder: (_) =>
                ExerciseDetailScreen(state: state, exercise: exercise),
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              child: Stack(
                fit: StackFit.expand,
                children: [
                  DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [AppColors.navySurface, AppColors.action],
                      ),
                      image: fitTrackImageProvider(exercise.imageUrl) == null
                          ? null
                          : DecorationImage(
                              image: fitTrackImageProvider(exercise.imageUrl)!,
                              fit: BoxFit.cover,
                            ),
                    ),
                    child: exercise.imageUrl == null
                        ? const Icon(
                            Icons.fitness_center,
                            size: 54,
                            color: Colors.white,
                          )
                        : null,
                  ),
                  Positioned(
                    right: 6,
                    top: 6,
                    child: IconButton.filledTonal(
                      tooltip: favorite ? 'Bỏ yêu thích' : 'Yêu thích',
                      onPressed: () {
                        state.toggleFavorite(exercise.id);
                        onChanged();
                      },
                      icon: Icon(
                        favorite ? Icons.favorite : Icons.favorite_border,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    exercise.name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                  const SizedBox(height: 5),
                  Text(
                    '${exercise.muscleGroup} • ${exercise.difficulty} • ${exercise.equipment}',
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
