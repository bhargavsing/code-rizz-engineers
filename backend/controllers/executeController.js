const JUDGE0_EXECUTE_URL = 'https://ce.judge0.com/submissions?base64_encoded=false&wait=true';
const MAX_CODE_LENGTH = 50000;
const MAX_INPUT_LENGTH = 10000;

const languageConfig = {
  python: 71,
  javascript: 63,
  cpp: 54,
  java: 62,
};

const wrapFunctionSolution = (code, language) => {
  const wrappers = {
    python: `${code}

if __name__ == "__main__":
    import json
    import sys
    result = solve(sys.stdin.read().strip())
    print(json.dumps(result, separators=(",", ":")) if isinstance(result, (dict, list, bool)) else result)
`,
    javascript: `${code}

const fs = require('fs');
const result = solve(fs.readFileSync(0, 'utf8').trim());
console.log(typeof result === 'object' ? JSON.stringify(result) : String(result));
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

${code}

int main() {
    ostringstream buffer;
    buffer << cin.rdbuf();
    cout << solve(buffer.str());
    return 0;
}
`,
    java: `import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class Main {
${code}

    public static void main(String[] args) throws Exception {
        String input = new String(System.in.readAllBytes(), StandardCharsets.UTF_8).trim();
        System.out.print(solve(input));
    }
}
`,
  };

  return wrappers[language] || code;
};

const normalizeOutput = (value = '') => value
  .trim()
  .replace(/\r\n/g, '\n')
  .replace(/[ \t]+$/gm, '');

export const executeCode = async (req, res) => {
  res.set('Cache-Control', 'no-store');

  const { code, language, stdin = '', expectedOutput, functionOnly = false } = req.body;
  const config = languageConfig[language];

  if (!config) {
    return res.status(400).json({ success: false, error: 'Unsupported language' });
  }

  if (!code?.trim()) {
    return res.status(400).json({ success: false, error: 'Write some code before running it' });
  }

  if (
    code.length > MAX_CODE_LENGTH
    || stdin.length > MAX_INPUT_LENGTH
    || String(expectedOutput || '').length > MAX_INPUT_LENGTH
  ) {
    return res.status(413).json({ success: false, error: 'Code or input is too large to run' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(process.env.JUDGE0_EXECUTE_URL || JUDGE0_EXECUTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        source_code: functionOnly ? wrapFunctionSolution(code, language) : code,
        language_id: config,
        stdin,
        cpu_time_limit: 5,
        wall_time_limit: 10,
        memory_limit: 256000,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Compiler service returned an invalid response');
    }

    const result = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: result.message || 'Compiler service rejected the request',
      });
    }

    const executionError = result.compile_output || result.stderr || result.message || '';
    const stdout = result.stdout || '';
    const succeeded = result.status?.id === 3;
    const checked = typeof expectedOutput === 'string' && expectedOutput.trim().length > 0;
    const accepted = succeeded
      && checked
      && normalizeOutput(stdout) === normalizeOutput(expectedOutput);

    return res.status(200).json({
      success: succeeded,
      accepted,
      checked,
      stdout,
      stderr: executionError,
      output: stdout || executionError || 'Program finished with no output.',
      expectedOutput: checked ? expectedOutput : null,
      status: result.status?.description || 'Unknown',
      time: result.time || null,
      memory: result.memory || null,
    });
  } catch (error) {
    const message = error.name === 'AbortError'
      ? 'Execution timed out. Check for infinite loops and try again.'
      : 'The free compiler service is temporarily unavailable. Please try again shortly.';

    return res.status(503).json({ success: false, error: message });
  } finally {
    clearTimeout(timeout);
  }
};
