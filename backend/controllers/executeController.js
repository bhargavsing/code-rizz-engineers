const JUDGE0_EXECUTE_URL = 'https://ce.judge0.com/submissions?base64_encoded=false&wait=true';
const MAX_CODE_LENGTH = 50000;
const MAX_INPUT_LENGTH = 10000;

const languageConfig = {
  python: 71,
  javascript: 63,
  cpp: 54,
  java: 62,
};

export const executeCode = async (req, res) => {
  res.set('Cache-Control', 'no-store');

  const { code, language, stdin = '' } = req.body;
  const config = languageConfig[language];

  if (!config) {
    return res.status(400).json({ success: false, error: 'Unsupported language' });
  }

  if (!code?.trim()) {
    return res.status(400).json({ success: false, error: 'Write some code before running it' });
  }

  if (code.length > MAX_CODE_LENGTH || stdin.length > MAX_INPUT_LENGTH) {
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
        source_code: code,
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

    return res.status(200).json({
      success: succeeded,
      stdout,
      stderr: executionError,
      output: stdout || executionError || 'Program finished with no output.',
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
