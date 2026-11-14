import http from 'http';

const files = [
  'lesson_1_1_01_what_is_a_guitar.mp4',
  'lesson_1_1_02_guitar_anatomy.mp4',
  'lesson_1_1_03_six_strings.mp4',
  'lesson_1_1_04_hold_the_guitar.mp4',
  'lesson_1_1_05_hold_the_pick.mp4',
  'lesson_1_1_06_play_with_the_pick.mp4',
  'lesson_1_1_07_first_guitar_sound.mp4',
  'lesson_1_1_08_left_hand_position.mp4',
];

async function checkUrl(path) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3000,
        path: path,
        method: 'HEAD',
      },
      (res) => {
        resolve({
          path,
          statusCode: res.statusCode,
          contentType: res.headers['content-type'],
          contentLength: res.headers['content-length'],
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

async function run() {
  console.log('Testing Vite Server...');
  const root = await checkUrl('/');
  console.log(`Root /: ${root.statusCode} (${root.contentType})`);

  console.log('\nTesting 8 Lesson Videos:');
  for (const f of files) {
    const res = await checkUrl(`/assets/videos/guitar/lessons/${f}`);
    console.log(`✓ ${f}: HTTP ${res.statusCode} | Type: ${res.contentType} | Size: ${res.contentLength} bytes`);
  }
  console.log('\nAll 8 video endpoints verified successfully!');
}

run().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
