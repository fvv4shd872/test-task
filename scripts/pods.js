const { execSync } = require('child_process');
const { resolve } = require('path');

if (process.platform !== 'darwin') {
  process.exit(0);
}

const root = resolve(__dirname, '..');
const ios = resolve(root, 'ios');
const run = (command, cwd) => execSync(command, { stdio: 'inherit', cwd });

try {
  run('bundle install', root);
  run('bundle exec pod install', ios);
} catch (bundleError) {
  try {
    run('pod install', ios);
  } catch (podError) {
    console.warn(
      '\n[postinstall] CocoaPods step was skipped. Run it manually before building iOS:\n  cd ios && bundle exec pod install\n',
    );
  }
}
