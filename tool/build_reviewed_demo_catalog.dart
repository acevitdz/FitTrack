import 'dart:convert';
import 'dart:io';

const _defaultInput = 'assets/data/free_exercise_db_staging.json';
const _defaultOutput = 'assets/data/free_exercise_db_reviewed.json';

void main(List<String> arguments) {
  final inputPath = _argument(arguments, 'input') ?? _defaultInput;
  final outputPath = _argument(arguments, 'output') ?? _defaultOutput;
  final decoded = jsonDecode(File(inputPath).readAsStringSync());
  if (decoded is! Map || decoded['exercises'] is! List) {
    throw const FormatException('Input must contain an exercises list.');
  }
  final sourceById = <String, Map<String, dynamic>>{
    for (final raw in decoded['exercises'] as List)
      if (raw is Map) raw['id'] as String: Map<String, dynamic>.from(raw),
  };
  final missing = _entries.keys
      .where((id) => !sourceById.containsKey(id))
      .toList(growable: false);
  if (missing.isNotEmpty) {
    throw StateError('Missing selected IDs: ${missing.join(', ')}');
  }

  final reviewedAt = DateTime.now().toUtc().toIso8601String();
  final reviewed = <Map<String, dynamic>>[];
  for (final item in _entries.entries) {
    final source = sourceById[item.key]!;
    final curation = item.value;
    final profile = _profiles[curation.profile];
    if (profile == null) {
      throw StateError('Unknown profile: ${curation.profile}');
    }
    final equipment = _equipmentLabel(source['equipment'] as String?);
    reviewed.add({
      ...source,
      'name': curation.name,
      'englishName': source['englishName'],
      'muscleGroup': _muscleLabel(source['muscleGroup'] as String? ?? ''),
      'secondaryMuscles': (source['secondaryMuscles'] as List? ?? const [])
          .map((value) => _muscleLabel(value.toString()))
          .toList(),
      'difficulty': _difficultyLabel(source['difficulty'] as String? ?? ''),
      'equipment': equipment,
      'location': equipment == 'Không dụng cụ' ? 'Tại nhà' : 'Phòng tập',
      'description': profile.description,
      'sourceInstructions': source['instructions'],
      'instructions': profile.instructions,
      'commonMistakes': profile.commonMistakes,
      'suggestedSets': 3,
      'suggestedReps': curation.reps ?? profile.reps,
      'isActive': true,
      'sourceUpdatedAt': decoded['importedAt'],
      'reviewedAt': reviewedAt,
      'reviewedBy': 'codex_assisted_fittrack_demo_review',
      'catalogStatus': 'published',
      'demoOnly': true,
      'reviewNotes':
          'AI-assisted Vietnamese demo curation; retain source instructions for audit.',
    });
  }
  reviewed.sort(
    (left, right) =>
        (left['name'] as String).compareTo(right['name'] as String),
  );
  final output = File(outputPath)..parent.createSync(recursive: true);
  output.writeAsStringSync(
    const JsonEncoder.withIndent('  ').convert({
      'schemaVersion': 1,
      'catalogScope': 'fittrack_demo',
      'source': decoded['source'],
      'sourceImportedAt': decoded['importedAt'],
      'reviewedAt': reviewedAt,
      'reviewedBy': 'codex_assisted_fittrack_demo_review',
      'exerciseCount': reviewed.length,
      'exercises': reviewed,
    }),
  );
  stdout.writeln('Wrote ${reviewed.length} reviewed exercises to $outputPath');
}

String? _argument(List<String> arguments, String name) {
  final prefix = '--$name=';
  for (final argument in arguments) {
    if (argument.startsWith(prefix)) return argument.substring(prefix.length);
  }
  return null;
}

String _difficultyLabel(String value) => switch (value) {
  'beginner' => 'Cơ bản',
  'intermediate' => 'Trung bình',
  'expert' => 'Nâng cao',
  _ => 'Cơ bản',
};

String _equipmentLabel(String? value) => switch (value) {
  null || '' || 'bodyweight' || 'body only' => 'Không dụng cụ',
  'dumbbell' => 'Tạ đơn',
  'barbell' => 'Đòn tạ',
  'kettlebells' => 'Tạ ấm',
  'cable' => 'Máy cáp',
  'machine' => 'Máy tập',
  'foam roll' => 'Con lăn',
  'exercise ball' => 'Bóng tập',
  'bands' => 'Dây kháng lực',
  'e-z curl bar' => 'Thanh EZ',
  _ => 'Dụng cụ khác',
};

String _muscleLabel(String value) => switch (value) {
  'abdominals' => 'Bụng',
  'abductors' => 'Cơ dạng hông',
  'adductors' => 'Cơ khép đùi',
  'biceps' => 'Tay trước',
  'calves' => 'Bắp chân',
  'chest' => 'Ngực',
  'forearms' => 'Cẳng tay',
  'glutes' => 'Mông',
  'hamstrings' => 'Đùi sau',
  'lats' => 'Xô',
  'lower back' => 'Lưng dưới',
  'middle back' => 'Lưng giữa',
  'neck' => 'Cổ',
  'quadriceps' => 'Đùi trước',
  'shoulders' => 'Vai',
  'traps' => 'Cầu vai',
  'triceps' => 'Tay sau',
  _ => value,
};

class _Entry {
  const _Entry(this.name, this.profile, {this.reps});
  final String name;
  final String profile;
  final int? reps;
}

class _Profile {
  const _Profile({
    required this.description,
    required this.instructions,
    required this.commonMistakes,
    this.reps = 10,
  });
  final String description;
  final List<String> instructions;
  final List<String> commonMistakes;
  final int reps;
}

const _profiles = <String, _Profile>{
  'crunch': _Profile(
    description: 'Bài gập thân có kiểm soát, tập trung vào cơ bụng.',
    instructions: [
      'Nằm vững, co gối và siết nhẹ bụng.',
      'Cuộn thân trên lên bằng cơ bụng, không kéo cổ.',
      'Hạ chậm về vị trí đầu và tiếp tục thở đều.',
    ],
    commonMistakes: [
      'Dùng tay kéo đầu hoặc cổ.',
      'Lấy đà và hạ người quá nhanh.',
    ],
    reps: 12,
  ),
  'bicycle': _Profile(
    description: 'Bài thân giữa luân phiên, phối hợp gập và xoay thân.',
    instructions: [
      'Nằm ngửa, giữ lưng dưới ổn định và nâng chân.',
      'Luân phiên đưa gối về gần khuỷu tay đối diện.',
      'Đổi bên chậm, giữ bụng siết và không kéo cổ.',
    ],
    commonMistakes: [
      'Đạp chân quá nhanh làm mất kiểm soát.',
      'Kéo cổ để xoay người.',
    ],
    reps: 16,
  ),
  'cableCrunch': _Profile(
    description: 'Bài gập bụng với máy cáp, phù hợp khi đã chỉnh tải an toàn.',
    instructions: [
      'Quỳ hoặc đứng đúng vị trí, giữ tay cầm ổn định.',
      'Siết bụng để gập thân, không kéo bằng cánh tay.',
      'Trở lại chậm và không để chồng tạ va mạnh.',
    ],
    commonMistakes: [
      'Chọn tải quá nặng.',
      'Gập chủ yếu bằng hông hoặc kéo tay.',
    ],
    reps: 12,
  ),
  'legRaise': _Profile(
    description: 'Bài nâng chân cho bụng và khả năng kiểm soát vùng chậu.',
    instructions: [
      'Ổn định vai và thân trước khi nâng chân.',
      'Nâng chân trong biên độ không làm lưng dưới võng.',
      'Hạ chân chậm, dừng trước khi mất kiểm soát.',
    ],
    commonMistakes: [
      'Vung chân lấy đà.',
      'Để lưng dưới võng hoặc vai mất ổn định.',
    ],
    reps: 10,
  ),
  'plank': _Profile(
    description: 'Bài giữ thân tĩnh nhằm tăng khả năng ổn định thân giữa.',
    instructions: [
      'Đặt điểm tựa ngay dưới vai và duỗi thân.',
      'Siết bụng, mông; giữ đầu, lưng và hông thẳng.',
      'Thở đều và kết thúc khi không còn giữ được tư thế.',
    ],
    commonMistakes: [
      'Võng lưng hoặc nâng hông quá cao.',
      'Nín thở và cố giữ khi tư thế đã hỏng.',
    ],
    reps: 30,
  ),
  'twist': _Profile(
    description: 'Bài xoay thân giữa có kiểm soát.',
    instructions: [
      'Ngồi hoặc nằm ở tư thế ổn định, siết bụng.',
      'Xoay thân trong biên độ thoải mái, không giật người.',
      'Trở về giữa rồi đổi bên với nhịp đều.',
    ],
    commonMistakes: [
      'Xoay quá nhanh bằng quán tính.',
      'Cố xoay sâu khi lưng khó chịu.',
    ],
    reps: 16,
  ),
  'squat': _Profile(
    description: 'Mẫu ngồi xuống–đứng lên cho đùi và mông.',
    instructions: [
      'Đặt chân vững, siết thân giữa và hướng gối theo mũi chân.',
      'Đẩy hông ra sau, hạ người trong biên độ kiểm soát.',
      'Đạp đều bàn chân để đứng lên, không khóa gối mạnh.',
    ],
    commonMistakes: [
      'Gối đổ vào trong hoặc nhấc gót.',
      'Cong lưng hay tăng tải trước khi ổn định kỹ thuật.',
    ],
    reps: 10,
  ),
  'legPress': _Profile(
    description: 'Bài đạp chân trên máy cho đùi và mông.',
    instructions: [
      'Chỉnh ghế và đặt bàn chân chắc trên bàn đạp.',
      'Hạ tải có kiểm soát trong biên độ hông không cuộn khỏi ghế.',
      'Đạp lên và dừng trước khi khóa gối hoàn toàn.',
    ],
    commonMistakes: [
      'Khóa gối ở vị trí trên.',
      'Hạ quá sâu làm hông và lưng rời đệm.',
    ],
    reps: 12,
  ),
  'legExtension': _Profile(
    description: 'Bài duỗi gối trên máy, tập trung vào đùi trước.',
    instructions: [
      'Chỉnh trục máy thẳng với khớp gối.',
      'Duỗi chân có kiểm soát, không đá giật.',
      'Hạ tải chậm và giữ hông trên ghế.',
    ],
    commonMistakes: [
      'Dùng quán tính để đá tải.',
      'Chọn tải gây đau hoặc khó kiểm soát gối.',
    ],
    reps: 12,
  ),
  'legCurl': _Profile(
    description: 'Bài gập gối trên máy, tập trung vào đùi sau.',
    instructions: [
      'Chỉnh đệm và trục máy phù hợp với gối.',
      'Gập chân bằng đùi sau, giữ hông ổn định.',
      'Hạ tải chậm đến gần vị trí đầu.',
    ],
    commonMistakes: [
      'Nhấc hông hoặc võng lưng.',
      'Thả tải nhanh ở pha trở về.',
    ],
    reps: 12,
  ),
  'hinge': _Profile(
    description: 'Mẫu gập hông cho đùi sau, mông và chuỗi sau.',
    instructions: [
      'Đứng vững, giữ cột sống trung lập và siết thân giữa.',
      'Đẩy hông ra sau, giữ tải gần người.',
      'Dùng mông và đùi sau đưa hông về vị trí đứng.',
    ],
    commonMistakes: [
      'Cong lưng hoặc kéo tải xa thân.',
      'Hạ quá sâu khi mất cột sống trung lập.',
    ],
    reps: 8,
  ),
  'lunge': _Profile(
    description: 'Bài chân đơn cho đùi, mông và thăng bằng.',
    instructions: [
      'Bước đủ rộng và giữ thân người ổn định.',
      'Hạ hai gối trong biên độ thoải mái, gối trước theo mũi chân.',
      'Đạp chân trước để trở về rồi đổi bên.',
    ],
    commonMistakes: [
      'Bước quá ngắn làm gối chịu áp lực không cần thiết.',
      'Gối đổ vào trong hoặc thân nghiêng mất kiểm soát.',
    ],
    reps: 10,
  ),
  'calf': _Profile(
    description: 'Bài nhón gót cho bắp chân.',
    instructions: [
      'Đặt phần trước bàn chân chắc trên điểm tựa.',
      'Nâng gót có kiểm soát và dừng ngắn ở vị trí cao.',
      'Hạ gót chậm trong biên độ thoải mái.',
    ],
    commonMistakes: [
      'Nảy nhanh bằng quán tính.',
      'Lật cổ chân vào trong hoặc ra ngoài.',
    ],
    reps: 15,
  ),
  'bridge': _Profile(
    description: 'Bài nâng hông tập trung vào cơ mông và đùi sau.',
    instructions: [
      'Nằm ngửa, co gối và đặt chân chắc trên sàn.',
      'Siết mông để nâng hông, giữ sườn và bụng ổn định.',
      'Dừng ngắn rồi hạ hông chậm.',
    ],
    commonMistakes: [
      'Ưỡn lưng thay vì dùng cơ mông.',
      'Đặt chân quá xa hoặc đẩy bằng mũi chân.',
    ],
    reps: 12,
  ),
  'pushup': _Profile(
    description: 'Bài đẩy thân trên bằng trọng lượng cơ thể.',
    instructions: [
      'Đặt tay vững, giữ thân thành một đường thẳng.',
      'Hạ ngực có kiểm soát với khuỷu tay ở góc thoải mái.',
      'Đẩy sàn để trở lại mà không võng lưng.',
    ],
    commonMistakes: ['Võng lưng hoặc rơi hông.', 'Xòe khuỷu tay quá rộng.'],
    reps: 10,
  ),
  'benchPress': _Profile(
    description:
        'Bài đẩy ngực với tạ, yêu cầu ghế và tải được thiết lập an toàn.',
    instructions: [
      'Nằm ổn định, đặt chân chắc và giữ bả vai trên ghế.',
      'Hạ tạ có kiểm soát về vùng giữa ngực.',
      'Đẩy tạ lên theo đường ổn định; dùng người hỗ trợ khi tải nặng.',
    ],
    commonMistakes: [
      'Nảy tạ trên ngực hoặc mất vị trí bả vai.',
      'Tập nặng một mình không có chốt hoặc người hỗ trợ.',
    ],
    reps: 10,
  ),
  'fly': _Profile(
    description: 'Bài khép tay cho ngực với tạ hoặc cáp.',
    instructions: [
      'Ổn định vai và giữ khuỷu hơi cong.',
      'Mở tay trong biên độ vai thoải mái.',
      'Khép tay bằng cơ ngực rồi trở lại chậm.',
    ],
    commonMistakes: [
      'Mở tay quá sâu gây căng vai.',
      'Biến động tác thành bài đẩy bằng cách gập khuỷu quá nhiều.',
    ],
    reps: 12,
  ),
  'row': _Profile(
    description: 'Bài kéo ngang cho lưng giữa và cơ xô.',
    instructions: [
      'Ổn định thân và giữ vai xa tai.',
      'Kéo khuỷu tay về sau, hướng tải về thân.',
      'Hạ tải chậm đến khi tay duỗi có kiểm soát.',
    ],
    commonMistakes: [
      'Giật thân để kéo tải.',
      'Nhún vai hoặc kéo bằng tay trước là chính.',
    ],
    reps: 10,
  ),
  'verticalPull': _Profile(
    description: 'Bài kéo dọc cho cơ xô và tay trước.',
    instructions: [
      'Nắm chắc, giữ ngực mở và vai ổn định.',
      'Kéo khuỷu tay xuống, đưa ngực về gần thanh hoặc tay cầm.',
      'Trở lại chậm, không thả rơi vai.',
    ],
    commonMistakes: [
      'Đung đưa lấy đà.',
      'Kéo sau gáy hoặc rướn cổ không cần thiết.',
    ],
    reps: 8,
  ),
  'backExtension': _Profile(
    description: 'Bài kiểm soát chuỗi sau và lưng dưới ở mức nhẹ.',
    instructions: [
      'Nằm sấp, giữ cổ theo đường cột sống.',
      'Nâng tay hoặc chân trong biên độ nhỏ bằng chuỗi sau.',
      'Dừng ngắn rồi hạ chậm, không cố ưỡn quá cao.',
    ],
    commonMistakes: ['Ưỡn lưng quá mức.', 'Hất đầu hoặc nín thở.'],
    reps: 10,
  ),
  'overheadPress': _Profile(
    description: 'Bài đẩy qua đầu cho vai và tay sau.',
    instructions: [
      'Giữ thân giữa chắc và cổ tay thẳng.',
      'Đẩy tải lên trên trong đường đi không gây đau vai.',
      'Hạ tải chậm về vị trí bắt đầu.',
    ],
    commonMistakes: [
      'Ưỡn lưng để bù.',
      'Dùng tải quá nặng làm mất đường đi ổn định.',
    ],
    reps: 10,
  ),
  'raise': _Profile(
    description: 'Bài nâng tay cô lập cho vai.',
    instructions: [
      'Đứng vững, giữ khuỷu hơi cong.',
      'Nâng tạ đến khoảng ngang vai bằng nhịp kiểm soát.',
      'Hạ chậm và giữ thân không đung đưa.',
    ],
    commonMistakes: ['Vung người lấy đà.', 'Nâng quá cao khi vai khó chịu.'],
    reps: 12,
  ),
  'handstand': _Profile(
    description: 'Bài đẩy vai nâng cao bằng trọng lượng cơ thể.',
    instructions: [
      'Chỉ thực hiện khi đã kiểm soát trồng chuối và có vùng tập an toàn.',
      'Giữ thân chắc, hạ đầu có kiểm soát giữa hai tay.',
      'Đẩy lên mà không để khuỷu xòe mất kiểm soát.',
    ],
    commonMistakes: [
      'Thử khi chưa có nền tảng hoặc không có hỗ trợ.',
      'Rơi nhanh xuống đầu và cổ.',
    ],
    reps: 5,
  ),
  'curl': _Profile(
    description: 'Bài gập khuỷu tập trung vào tay trước.',
    instructions: [
      'Giữ khuỷu gần thân và cổ tay trung lập.',
      'Gập tạ lên bằng tay trước, không đưa vai ra trước.',
      'Hạ tạ chậm đến khi tay gần duỗi.',
    ],
    commonMistakes: [
      'Đung đưa thân để nâng tạ.',
      'Đẩy khuỷu ra trước và gập cổ tay.',
    ],
    reps: 12,
  ),
  'triceps': _Profile(
    description: 'Bài duỗi khuỷu tập trung vào tay sau.',
    instructions: [
      'Ổn định vai và giữ khuỷu ở vị trí phù hợp.',
      'Duỗi khuỷu có kiểm soát đến gần thẳng tay.',
      'Trở lại chậm, không để tải kéo khớp vai.',
    ],
    commonMistakes: [
      'Di chuyển cả cánh tay thay vì khuỷu.',
      'Chọn tải quá nặng và dùng quán tính.',
    ],
    reps: 12,
  ),
  'dip': _Profile(
    description: 'Bài chống xà kép cho tay sau, ngực và vai.',
    instructions: [
      'Giữ vai ổn định và bắt đầu với tay duỗi có kiểm soát.',
      'Hạ người trong biên độ vai thoải mái.',
      'Đẩy lên bằng tay sau, không khóa khuỷu mạnh.',
    ],
    commonMistakes: [
      'Hạ quá sâu gây khó chịu vai.',
      'Nhún vai hoặc đung đưa chân.',
    ],
    reps: 8,
  ),
  'wrist': _Profile(
    description: 'Bài gập hoặc duỗi cổ tay cho cẳng tay.',
    instructions: [
      'Đỡ cẳng tay chắc trên ghế và giữ tải nhẹ.',
      'Di chuyển cổ tay trong biên độ kiểm soát.',
      'Hạ tải chậm, không để tạ lăn khỏi tay.',
    ],
    commonMistakes: [
      'Dùng tải quá nặng cho cổ tay.',
      'Nhấc cả cẳng tay khỏi điểm tựa.',
    ],
    reps: 15,
  ),
  'shrug': _Profile(
    description: 'Bài nâng vai tập trung vào cơ cầu vai.',
    instructions: [
      'Đứng vững, giữ tay và cổ ở vị trí trung lập.',
      'Nâng vai thẳng lên theo hướng tai.',
      'Dừng ngắn rồi hạ vai chậm.',
    ],
    commonMistakes: ['Xoay tròn vai khi mang tải.', 'Rụt cổ và giật tạ.'],
    reps: 12,
  ),
  'neck': _Profile(
    description: 'Bài giữ tĩnh nhẹ cho cơ cổ.',
    instructions: [
      'Giữ đầu và cột sống thẳng, đặt tay tạo lực cản nhẹ.',
      'Ấn đầu vào tay nhưng không để cổ di chuyển.',
      'Giữ ngắn, thở đều rồi đổi hướng.',
    ],
    commonMistakes: [
      'Dùng lực quá mạnh hoặc giật cổ.',
      'Tiếp tục khi có đau, tê hoặc chóng mặt.',
    ],
    reps: 10,
  ),
  'hipMachine': _Profile(
    description: 'Bài máy cho cơ khép hoặc cơ dạng quanh hông.',
    instructions: [
      'Chỉnh ghế và biên độ máy trước khi tập.',
      'Giữ thân ổn định, di chuyển chân chậm.',
      'Trở lại có kiểm soát, không để chồng tạ va mạnh.',
    ],
    commonMistakes: [
      'Chọn tải quá nặng và giật chân.',
      'Nghiêng thân để bù chuyển động.',
    ],
    reps: 15,
  ),
  'mountain': _Profile(
    description: 'Bài conditioning toàn thân ở tư thế chống tay.',
    instructions: [
      'Giữ tay dưới vai và thân người ổn định.',
      'Luân phiên đưa gối về trước với nhịp kiểm soát.',
      'Giữ hông không nảy quá cao và tiếp tục thở.',
    ],
    commonMistakes: [
      'Chạy quá nhanh làm võng lưng.',
      'Dồn vai vượt xa tay và mất kiểm soát.',
    ],
    reps: 30,
  ),
  'cardio': _Profile(
    description: 'Bài cardio giúp tăng sức bền tim phổi.',
    instructions: [
      'Khởi động nhẹ và chọn cường độ có thể kiểm soát.',
      'Duy trì tư thế ổn định và nhịp thở đều.',
      'Giảm tốc từ từ trước khi kết thúc.',
    ],
    commonMistakes: [
      'Tăng cường độ quá nhanh.',
      'Bỏ qua điều chỉnh máy hoặc dấu hiệu khó chịu bất thường.',
    ],
    reps: 10,
  ),
  'rope': _Profile(
    description: 'Bài nhảy dây cho nhịp chân và sức bền.',
    instructions: [
      'Chọn dây phù hợp và đứng trên bề mặt an toàn.',
      'Xoay dây bằng cổ tay, bật nhẹ bằng phần trước bàn chân.',
      'Giữ nhịp thấp trước khi tăng tốc.',
    ],
    commonMistakes: [
      'Nhảy quá cao hoặc tiếp đất nặng.',
      'Xoay cả cánh tay và tăng tốc khi chưa ổn định.',
    ],
    reps: 30,
  ),
  'swing': _Profile(
    description: 'Bài tạ ấm theo mẫu gập hông, phát lực từ mông và đùi sau.',
    instructions: [
      'Đặt tạ trước người, gập hông và giữ lưng trung lập.',
      'Đẩy hông mạnh để tạ vung lên; tay chỉ dẫn hướng.',
      'Đón tạ bằng cách gập hông, không ngồi xổm sâu.',
    ],
    commonMistakes: [
      'Nâng tạ chủ yếu bằng vai và tay.',
      'Cong lưng hoặc biến động tác thành squat.',
    ],
    reps: 12,
  ),
  'turkish': _Profile(
    description: 'Chuỗi đứng lên với tạ ấm dành cho người có kinh nghiệm.',
    instructions: [
      'Học chuỗi không tải trước và giữ mắt theo tạ.',
      'Di chuyển từng bước, luôn giữ tay mang tạ ổn định.',
      'Đảo ngược đúng thứ tự để trở về sàn.',
    ],
    commonMistakes: [
      'Bỏ qua bước hoặc xoay vai mất kiểm soát.',
      'Dùng tải khi chưa nhớ chắc chuỗi động tác.',
    ],
    reps: 5,
  ),
  'muscleUp': _Profile(
    description: 'Bài kéo–chuyển tiếp–đẩy trên xà dành cho người tập lâu.',
    instructions: [
      'Chỉ tập khi đã vững pull-up và dip, kiểm tra xà chắc chắn.',
      'Kéo cao, chuyển thân qua xà có kiểm soát.',
      'Đẩy lên rồi hạ xuống chậm, không thả rơi vai.',
    ],
    commonMistakes: [
      'Thử chuyển tiếp khi chưa đủ sức kéo.',
      'Vung quá mạnh và mất kiểm soát vai.',
    ],
    reps: 5,
  ),
  'snatch': _Profile(
    description: 'Động tác cử tạ Olympic nâng cao đưa đòn tạ qua đầu.',
    instructions: [
      'Chỉ thực hiện sau khi được hướng dẫn kỹ thuật và chuẩn bị vùng thả tạ.',
      'Giữ đòn gần người, phát lực bằng chân và hông.',
      'Đón tạ ổn định qua đầu rồi đứng lên có kiểm soát.',
    ],
    commonMistakes: [
      'Dùng tay kéo sớm hoặc để đòn xa người.',
      'Tập nặng khi chưa kiểm soát vị trí qua đầu.',
    ],
    reps: 5,
  ),
  'cleanJerk': _Profile(
    description: 'Chuỗi cử tạ Olympic nâng cao gồm clean và jerk.',
    instructions: [
      'Chỉ tập với huấn luyện phù hợp và vùng thả tạ an toàn.',
      'Kéo đòn gần người, đón ở vai với thân ổn định.',
      'Dùng chân đưa đòn qua đầu, khóa vị trí rồi thu chân kiểm soát.',
    ],
    commonMistakes: [
      'Kéo bằng tay quá sớm hoặc đón tạ mất ổn định.',
      'Tăng tải trước khi thuần thục từng phần động tác.',
    ],
    reps: 5,
  ),
  'stretch': _Profile(
    description: 'Bài mobility hoặc giãn cơ trong biên độ thoải mái.',
    instructions: [
      'Vào tư thế chậm và giữ các điểm tựa ổn định.',
      'Di chuyển đến mức căng nhẹ, không đau sắc.',
      'Thở đều, giữ ngắn rồi thoát tư thế từ từ.',
    ],
    commonMistakes: [
      'Nảy hoặc ép sâu quá nhanh.',
      'Nín thở hay tiếp tục khi có đau sắc.',
    ],
    reps: 20,
  ),
};

const _entries = <String, _Entry>{
  'fedb_3_4_Sit-Up': _Entry('Gập bụng ba phần tư', 'crunch'),
  'fedb_Air_Bike': _Entry('Đạp xe trên không', 'bicycle'),
  'fedb_Alternate_Heel_Touchers': _Entry('Chạm gót luân phiên', 'twist'),
  'fedb_Cable_Crunch': _Entry('Gập bụng với cáp', 'cableCrunch'),
  'fedb_Crunches': _Entry('Gập bụng cơ bản', 'crunch'),
  'fedb_Decline_Crunch': _Entry('Gập bụng ghế dốc', 'crunch'),
  'fedb_Hanging_Leg_Raise': _Entry('Nâng chân treo xà', 'legRaise'),
  'fedb_Jackknife_Sit-Up': _Entry('Gập bụng chữ V', 'legRaise'),
  'fedb_Plank': _Entry('Plank', 'plank', reps: 30),
  'fedb_Reverse_Crunch': _Entry('Gập bụng ngược', 'crunch'),
  'fedb_Russian_Twist': _Entry('Xoay bụng kiểu Nga', 'twist'),
  'fedb_Bodyweight_Squat': _Entry('Squat không tạ', 'squat'),
  'fedb_Barbell_Squat': _Entry('Squat với đòn tạ', 'squat', reps: 8),
  'fedb_Front_Barbell_Squat': _Entry(
    'Front squat với đòn tạ',
    'squat',
    reps: 8,
  ),
  'fedb_Goblet_Squat': _Entry('Goblet squat', 'squat'),
  'fedb_Leg_Press': _Entry('Đạp chân trên máy', 'legPress'),
  'fedb_Leg_Extensions': _Entry('Duỗi chân trên máy', 'legExtension'),
  'fedb_Lying_Leg_Curls': _Entry('Nằm gập chân trên máy', 'legCurl'),
  'fedb_Romanian_Deadlift': _Entry('Romanian deadlift', 'hinge', reps: 8),
  'fedb_Stiff-Legged_Barbell_Deadlift': _Entry(
    'Deadlift chân gần thẳng',
    'hinge',
    reps: 8,
  ),
  'fedb_Bodyweight_Walking_Lunge': _Entry('Chùng chân bước tới', 'lunge'),
  'fedb_Dumbbell_Lunges': _Entry('Chùng chân với tạ đơn', 'lunge'),
  'fedb_Standing_Calf_Raises': _Entry('Đứng nhón bắp chân trên máy', 'calf'),
  'fedb_Seated_Calf_Raise': _Entry('Ngồi nhón bắp chân', 'calf'),
  'fedb_Butt_Lift_Bridge': _Entry('Nâng hông cầu mông', 'bridge'),
  'fedb_Barbell_Glute_Bridge': _Entry(
    'Nâng hông với đòn tạ',
    'bridge',
    reps: 10,
  ),
  'fedb_Pushups': _Entry('Chống đẩy', 'pushup'),
  'fedb_Dumbbell_Bench_Press': _Entry('Đẩy ngực với tạ đơn', 'benchPress'),
  'fedb_Barbell_Bench_Press_-_Medium_Grip': _Entry(
    'Đẩy ngực đòn tạ tay vừa',
    'benchPress',
    reps: 8,
  ),
  'fedb_Incline_Dumbbell_Press': _Entry(
    'Đẩy ngực dốc với tạ đơn',
    'benchPress',
  ),
  'fedb_Dumbbell_Flyes': _Entry('Dang ngực với tạ đơn', 'fly'),
  'fedb_Cable_Crossover': _Entry('Ép ngực với cáp', 'fly'),
  'fedb_Bent_Over_Barbell_Row': _Entry('Kéo đòn tạ cúi người', 'row'),
  'fedb_One-Arm_Dumbbell_Row': _Entry('Kéo tạ đơn một tay', 'row'),
  'fedb_Pullups': _Entry('Hít xà tay sấp', 'verticalPull'),
  'fedb_Chin-Up': _Entry('Hít xà tay ngửa', 'verticalPull'),
  'fedb_Wide-Grip_Lat_Pulldown': _Entry('Kéo xô tay rộng', 'verticalPull'),
  'fedb_Seated_Cable_Rows': _Entry('Ngồi kéo cáp', 'row'),
  'fedb_T-Bar_Row_with_Handle': _Entry('Kéo T-bar có tay cầm', 'row'),
  'fedb_Superman': _Entry('Superman', 'backExtension'),
  'fedb_Arnold_Dumbbell_Press': _Entry('Đẩy vai Arnold', 'overheadPress'),
  'fedb_Front_Dumbbell_Raise': _Entry('Nâng tạ đơn phía trước', 'raise'),
  'fedb_Side_Lateral_Raise': _Entry('Nâng tạ đơn sang ngang', 'raise'),
  'fedb_Seated_Dumbbell_Press': _Entry('Ngồi đẩy vai tạ đơn', 'overheadPress'),
  'fedb_Standing_Military_Press': _Entry(
    'Đứng đẩy vai quân đội',
    'overheadPress',
    reps: 8,
  ),
  'fedb_Handstand_Push-Ups': _Entry(
    'Chống đẩy trồng chuối',
    'handstand',
    reps: 5,
  ),
  'fedb_Alternate_Hammer_Curl': _Entry('Cuốn búa luân phiên', 'curl'),
  'fedb_Barbell_Curl': _Entry('Cuốn tay trước với đòn tạ', 'curl'),
  'fedb_Concentration_Curls': _Entry('Cuốn tay trước tập trung', 'curl'),
  'fedb_Preacher_Curl': _Entry('Cuốn tay trước ghế preacher', 'curl'),
  'fedb_Incline_Dumbbell_Curl': _Entry('Cuốn tạ đơn ghế dốc', 'curl'),
  'fedb_Triceps_Pushdown': _Entry('Kéo cáp tay sau', 'triceps'),
  'fedb_Dips_-_Triceps_Version': _Entry('Dips thiên tay sau', 'dip'),
  'fedb_Close-Grip_Barbell_Bench_Press': _Entry(
    'Đẩy ngực đòn tạ tay hẹp',
    'benchPress',
  ),
  'fedb_Lying_Triceps_Press': _Entry('Nằm duỗi tay sau với đòn tạ', 'triceps'),
  'fedb_Tricep_Dumbbell_Kickback': _Entry('Duỗi tay sau với tạ đơn', 'triceps'),
  'fedb_Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench': _Entry(
    'Duỗi cổ tay úp với tạ đơn',
    'wrist',
  ),
  'fedb_Palms-Up_Barbell_Wrist_Curl_Over_A_Bench': _Entry(
    'Gập cổ tay ngửa với đòn tạ',
    'wrist',
  ),
  'fedb_Dumbbell_Shrug': _Entry('Nhún vai với tạ đơn', 'shrug'),
  'fedb_Barbell_Shrug': _Entry('Nhún vai với đòn tạ', 'shrug'),
  'fedb_Isometric_Neck_Exercise_-_Front_And_Back': _Entry(
    'Giữ tĩnh cổ trước và sau',
    'neck',
  ),
  'fedb_Isometric_Neck_Exercise_-_Sides': _Entry('Giữ tĩnh cổ hai bên', 'neck'),
  'fedb_Thigh_Abductor': _Entry('Dạng hông trên máy', 'hipMachine'),
  'fedb_Thigh_Adductor': _Entry('Khép đùi trên máy', 'hipMachine'),
  'fedb_Mountain_Climbers': _Entry('Leo núi tại chỗ', 'mountain', reps: 30),
  'fedb_Bicycling': _Entry('Đạp xe ngoài trời', 'cardio'),
  'fedb_Bicycling_Stationary': _Entry('Đạp xe tại chỗ', 'cardio'),
  'fedb_Elliptical_Trainer': _Entry('Tập máy elliptical', 'cardio'),
  'fedb_Running_Treadmill': _Entry('Chạy bộ trên máy', 'cardio'),
  'fedb_Rowing_Stationary': _Entry('Chèo máy tại chỗ', 'cardio'),
  'fedb_Stairmaster': _Entry('Leo cầu thang trên máy', 'cardio'),
  'fedb_Trail_Running_Walking': _Entry('Đi bộ hoặc chạy đường mòn', 'cardio'),
  'fedb_Rope_Jumping': _Entry('Nhảy dây', 'rope', reps: 30),
  'fedb_One-Arm_Kettlebell_Swings': _Entry('Vung tạ ấm một tay', 'swing'),
  'fedb_Kettlebell_Turkish_Get-Up_Squat_style': _Entry(
    'Turkish get-up kiểu squat',
    'turkish',
    reps: 5,
  ),
  'fedb_Muscle_Up': _Entry('Muscle-up', 'muscleUp', reps: 5),
  'fedb_Snatch': _Entry('Cử giật', 'snatch', reps: 5),
  'fedb_Clean_and_Jerk': _Entry('Cử đẩy', 'cleanJerk', reps: 5),
  'fedb_Worlds_Greatest_Stretch': _Entry(
    'Chuỗi giãn cơ toàn thân',
    'stretch',
    reps: 20,
  ),
  'fedb_Adductor_Groin': _Entry('Giãn cơ khép và háng', 'stretch', reps: 20),
  'fedb_Childs_Pose': _Entry('Tư thế em bé', 'stretch', reps: 30),
};
