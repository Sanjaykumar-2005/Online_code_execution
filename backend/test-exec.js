const { execFile } = require('child_process');

const proc = execFile('python', ['-c', 'print("Hello Test")'], {
  windowsHide: true,
  // shell: true // uncomment to test hang
}, (err, stdout, stderr) => {
  console.log("Error:", err);
  console.log("Stdout:", stdout);
  console.log("Stderr:", stderr);
});
