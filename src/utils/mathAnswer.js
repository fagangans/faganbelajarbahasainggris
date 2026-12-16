function parseMathAnswer(value) {
  const text = String(value ?? '').trim().replaceAll('−', '-').replaceAll(',', '.');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(text)) return NaN;
  const [numerator, denominator = '1'] = text.split('/');
  return Number(numerator) / Number(denominator);
}

export function checkMathAnswer(value, expected) {
  const numeric = parseMathAnswer(value);
  if (!Number.isFinite(numeric)) return null;
  return Math.abs(numeric - expected) <= 0.0000005 + Number.EPSILON * Math.abs(expected);
}
