import 'dart:io';

const _sourcePath = 'docs/32_lo_trinh_tap_luyen_firebase_v2.md';
const _outputPath = 'lib/data/generated/training_route_spec.g.dart';

void main() {
  final source = File(_sourcePath);
  if (!source.existsSync()) {
    throw StateError('Missing $_sourcePath');
  }

  final selected = <String>[];
  for (final rawLine in source.readAsLinesSync()) {
    final line = rawLine.trimRight();
    if (line.startsWith('## 7. ')) break;
    if (RegExp(r'^### \d{2}\. ').hasMatch(line) ||
        line.startsWith('**Thời lượng:**') ||
        RegExp(r'^\| [ABCD] \|').hasMatch(line)) {
      selected.add(line);
    }
  }

  final routeCount = selected
      .where((line) => RegExp(r'^### \d{2}\. ').hasMatch(line))
      .length;
  if (routeCount != 32) {
    throw StateError('Expected 32 routes, found $routeCount');
  }

  final output = File(_outputPath)..parent.createSync(recursive: true);
  output.writeAsStringSync(
    '// GENERATED CODE - DO NOT EDIT BY HAND.\n'
    '// Source: $_sourcePath\n\n'
    "const trainingRouteMarkdownSpec = r'''\n"
    '${selected.join('\n')}\n'
    "''';\n",
  );
  stdout.writeln('Generated $_outputPath from $routeCount routes.');
}
