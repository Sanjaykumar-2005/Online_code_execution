const express = require('express');
const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');
const axios = require('axios');
const router = express.Router();

// ── Timeout & Limits ────────────────────────────────────────
const EXEC_TIMEOUT = 10000; // 10 seconds
const MAX_OUTPUT = 1024 * 64; // 64 KB

// ── Language Configurations ─────────────────────────────────
const LANGUAGES = {
  python: {
    name: 'Python', version: '3.x', extension: 'py',
    run: (filePath) => ({ cmd: process.platform === 'win32' ? 'python' : 'python3', args: [filePath] }),
    glotId: 'python'
  },
  javascript: {
    name: 'JavaScript', version: 'Node.js', extension: 'js',
    run: (filePath) => ({ cmd: 'node', args: [filePath] }),
    glotId: 'javascript'
  },
  typescript: {
    name: 'TypeScript', version: '5.x', extension: 'ts',
    run: (filePath) => {
      // Use npx ts-node with full path on windows
      if (process.platform === 'win32') {
        return { cmd: 'npx.cmd', args: ['ts-node', '--transpile-only', '--skip-project', filePath] };
      }
      return { cmd: 'npx', args: ['ts-node', '--transpile-only', '--skip-project', filePath] };
    },
    glotId: 'typescript'
  },
  java: {
    name: 'Java', version: '21', extension: 'java',
    isJava: true,
    glotId: 'java'
  },
  c: {
    name: 'C', version: 'GCC', extension: 'c',
    compileThenRun: true,
    compilerCmd: 'gcc',
    compileArgs: (filePath, outputPath) => [filePath, '-o', outputPath, '-std=c11', '-lm'],
    glotId: 'c'
  },
  'c++': {
    name: 'C++', version: 'GCC', extension: 'cpp',
    compileThenRun: true,
    compilerCmd: 'g++',
    compileArgs: (filePath, outputPath) => [filePath, '-o', outputPath, '-std=c++17'],
    glotId: 'cpp'
  },
  cpp: { alias: 'c++' },
  rust: {
    name: 'Rust', version: '1.x', extension: 'rs',
    compileThenRun: true,
    compilerCmd: 'rustc',
    compileArgs: (filePath, outputPath) => [filePath, '-o', outputPath],
    glotId: 'rust'
  },
  go: {
    name: 'Go', version: '1.x', extension: 'go',
    run: (filePath) => ({ cmd: 'go', args: ['run', filePath] }),
    glotId: 'go'
  },
  ruby: {
    name: 'Ruby', version: '3.x', extension: 'rb',
    run: (filePath) => ({ cmd: 'ruby', args: [filePath] }),
    glotId: 'ruby'
  },
  php: {
    name: 'PHP', version: '8.x', extension: 'php',
    run: (filePath) => ({ cmd: 'php', args: [filePath] }),
    glotId: 'php'
  }
};

// ── Resolve aliases ─────────────────────────────────────────
function getLangConfig(langKey) {
  const key = langKey.toLowerCase();
  let config = LANGUAGES[key];
  if (!config) return null;
  if (config.alias) config = LANGUAGES[config.alias];
  return config ? { ...config, id: key } : null;
}

// ── Check command availability ──────────────────────────────
const commandCache = {};
function commandExists(cmd) {
  // Normalize cmd name for caching
  const cacheKey = cmd.replace(/\.cmd$/, '');
  if (cacheKey in commandCache) return commandCache[cacheKey];
  try {
    const { execSync } = require('child_process');
    const check = process.platform === 'win32' ? `where ${cacheKey}` : `which ${cacheKey}`;
    execSync(check, { stdio: 'ignore' });
    commandCache[cacheKey] = true;
    return true;
  } catch {
    commandCache[cacheKey] = false;
    return false;
  }
}

// ── Execute a command using execFile (more reliable on Windows) ──
function execCommand(cmd, args, stdin, cwd) {
  return new Promise((resolve) => {
    const options = {
      cwd: cwd || undefined,
      timeout: EXEC_TIMEOUT,
      maxBuffer: MAX_OUTPUT,
      windowsHide: true,
      shell: false
    };

    const child = execFile(cmd, args, options, (error, stdout, stderr) => {
      if (error) {
        // ENOENT = command not found
        if (error.code === 'ENOENT') {
          return resolve({ stdout: '', stderr: '', code: -1, notFound: true });
        }
        // Timeout
        if (error.killed || error.signal === 'SIGTERM') {
          return resolve({
            stdout: stdout || '',
            stderr: 'Execution timed out (10s limit). Check for infinite loops.',
            code: 1,
            killed: true
          });
        }
        // Other runtime error (non-zero exit code)
        return resolve({
          stdout: stdout || '',
          stderr: stderr || error.message,
          code: error.code || 1,
          killed: false
        });
      }

      resolve({ stdout: stdout || '', stderr: stderr || '', code: 0, killed: false });
    });

    // Write stdin if provided
    if (child.stdin) {
      if (stdin) {
        child.stdin.write(stdin);
      }
      child.stdin.end();
    }
  });
}

// ── Execute code locally ────────────────────────────────────
async function executeLocally(langConfig, code, stdin) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codeforge-'));

  try {
    // ── Java (compile + run) ────────────────────────────────
    if (langConfig.isJava) {
      if (!commandExists('javac')) return null;

      // Extract class name
      const match = code.match(/public\s+class\s+(\w+)/);
      const className = match ? match[1] : 'Main';
      const javaFile = path.join(tmpDir, `${className}.java`);
      fs.writeFileSync(javaFile, code);

      // Compile
      const compileResult = await execCommand('javac', [javaFile], null, tmpDir);
      if (compileResult.notFound) return null;
      if (compileResult.code !== 0) {
        return { success: false, output: '', error: compileResult.stderr || 'Compilation failed' };
      }

      // Run
      const runResult = await execCommand('java', ['-cp', tmpDir, className], stdin, tmpDir);
      return {
        success: runResult.code === 0,
        output: runResult.stdout,
        error: runResult.stderr
      };
    }

    // ── Compiled languages (C, C++, Rust) ───────────────────
    if (langConfig.compileThenRun) {
      if (!commandExists(langConfig.compilerCmd)) return null;

      const filePath = path.join(tmpDir, `main.${langConfig.extension}`);
      const outputPath = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
      fs.writeFileSync(filePath, code);

      // Compile
      const compileResult = await execCommand(
        langConfig.compilerCmd,
        langConfig.compileArgs(filePath, outputPath),
        null,
        tmpDir
      );
      if (compileResult.notFound) return null;
      if (compileResult.code !== 0) {
        return { success: false, output: '', error: compileResult.stderr || 'Compilation failed' };
      }

      // Run
      const runResult = await execCommand(outputPath, [], stdin, tmpDir);
      return {
        success: runResult.code === 0,
        output: runResult.stdout,
        error: runResult.stderr
      };
    }

    // ── Interpreted languages (Python, JS, TS, Go, Ruby, PHP)
    const filePath = path.join(tmpDir, `main.${langConfig.extension}`);
    fs.writeFileSync(filePath, code);

    const runConfig = langConfig.run(filePath);
    if (!commandExists(runConfig.cmd)) return null;

    const result = await execCommand(runConfig.cmd, runConfig.args, stdin, tmpDir);
    if (result.notFound) return null;

    return {
      success: result.code === 0,
      output: result.stdout,
      error: result.stderr
    };

  } finally {
    // Cleanup temp files (with delay to avoid Windows file locks)
    setTimeout(() => {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* ignore */ }
    }, 500);
  }
}

// ── Execute via Glot.io API (fallback) ──────────────────────
async function executeViaGlot(langConfig, code, stdin) {
  try {
    const response = await axios.post(
      `https://glot.io/api/run/${langConfig.glotId}/latest`,
      {
        stdin: stdin || '',
        files: [{ name: `main.${langConfig.extension}`, content: code }]
      },
      {
        timeout: 15000,
        headers: { 'Content-Type': 'application/json' }
      }
    );

    const result = response.data;
    return {
      success: !result.stderr || result.stderr.trim() === '',
      output: result.stdout || '',
      error: result.stderr || ''
    };
  } catch {
    return null;
  }
}

// ── Main endpoint ───────────────────────────────────────────
router.post('/run-code', async (req, res) => {
  const startTime = Date.now();

  try {
    const { language, code, stdin = '' } = req.body;

    if (!language || !code) {
      return res.status(400).json({
        success: false, error: 'Missing required fields: language and code', output: ''
      });
    }

    const langConfig = getLangConfig(language);
    if (!langConfig) {
      return res.status(400).json({
        success: false, error: `Unsupported language: ${language}`, output: ''
      });
    }

    // Strategy 1: Try local execution
    let result = await executeLocally(langConfig, code, stdin);

    // Strategy 2: Try Glot.io API if local failed (null means not available)
    if (result === null) {
      result = await executeViaGlot(langConfig, code, stdin);
    }

    // All engines failed
    if (result === null) {
      const executionTime = ((Date.now() - startTime) / 1000).toFixed(3);
      return res.status(503).json({
        success: false,
        error: `Cannot execute ${langConfig.name}: runtime not installed locally and API fallback unavailable.\n\nInstall ${langConfig.name}:\n${getInstallHint(langConfig)}`,
        output: '',
        executionTime: `${executionTime}s`
      });
    }

    const executionTime = ((Date.now() - startTime) / 1000).toFixed(3);
    return res.json({
      success: result.success,
      output: result.output || '',
      error: result.error || '',
      executionTime: `${executionTime}s`,
      language: langConfig.name,
      version: langConfig.version
    });

  } catch (error) {
    const executionTime = ((Date.now() - startTime) / 1000).toFixed(3);
    console.error('Execution error:', error.message);
    return res.status(500).json({
      success: false,
      error: `Execution failed: ${error.message}`,
      output: '',
      executionTime: `${executionTime}s`
    });
  }
});

// ── Install hints ───────────────────────────────────────────
function getInstallHint(config) {
  const hints = {
    'Python': '• python.org/downloads',
    'JavaScript': '• nodejs.org',
    'TypeScript': '• Run: npm install -g typescript ts-node',
    'Java': '• adoptium.net (Install JDK)',
    'C': '• Windows: Install MinGW (gcc)\n• Mac: xcode-select --install',
    'C++': '• Windows: Install MinGW (g++)\n• Mac: xcode-select --install',
    'Rust': '• rustup.rs',
    'Go': '• go.dev/dl',
    'Ruby': '• rubyinstaller.org',
    'PHP': '• php.net/downloads'
  };
  return hints[config.name] || '• See official docs';
}

// ── Languages endpoint ──────────────────────────────────────
router.get('/languages', (req, res) => {
  const languages = Object.entries(LANGUAGES)
    .filter(([_, c]) => !c.alias)
    .map(([key, c]) => ({ id: key, name: c.name, version: c.version, extension: c.extension }));
  res.json({ languages });
});

module.exports = router;
