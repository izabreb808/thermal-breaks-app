export const parseInputData = <T>(input: string): T => {
  try {
    return JSON.parse(input) as T;
  } catch {
    return parseJsObjectLiteral(input);
  }
};

const parseJsObjectLiteral = <T>(input: string): T => {
  const trimmed = input.trim();

  if (!trimmed.startsWith('[') && !trimmed.startsWith('{')) {
    throw new Error(
      'Invalid input. Paste an array of segment objects in JSON or JavaScript object literal format.'
    );
  }

  const withQuotedStrings = trimmed.replace(
    /'([^'\\]*(?:\\.[^'\\]*)*)'/g,
    (_, inner) => JSON.stringify(inner.replace(/\\'/g, "'"))
  );

  const withQuotedKeys = withQuotedStrings.replace(
    /([{,]\s*)([A-Za-z_$][\w$]*)\s*:/g,
    '$1"$2":'
  );

  const normalized = withQuotedKeys.replace(/,\s*([}\]])/g, '$1');

  try {
    return JSON.parse(normalized) as T;
  } catch {
    throw new Error(
      'Invalid input. Paste an array of segment objects in JSON or JavaScript object literal format.'
    );
  }
};
