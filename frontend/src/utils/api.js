const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Execute code via the backend API
 */
export async function runCode(language, code, stdin = '', version = null) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 35000);

  try {
    const response = await fetch(`${API_BASE}/api/run-code`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language, code, stdin, version }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      if (response.status === 429) {
        return {
          success: false,
          output: '',
          error: 'Rate limit exceeded. Please wait a moment before running code again.',
          executionTime: '0s'
        };
      }
      return {
        success: false,
        output: '',
        error: errorData?.error || `Server error (${response.status})`,
        executionTime: errorData?.executionTime || '0s'
      };
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeout);

    if (error.name === 'AbortError') {
      return {
        success: false,
        output: '',
        error: 'Request timed out. Your code may have an infinite loop or the server is unreachable.',
        executionTime: '35s'
      };
    }

    return {
      success: false,
      output: '',
      error: `Network error: ${error.message}. Make sure the backend server is running.`,
      executionTime: '0s'
    };
  }
}

/**
 * Check backend health
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE}/`, { method: 'GET' });
    return response.ok;
  } catch {
    return false;
  }
}
