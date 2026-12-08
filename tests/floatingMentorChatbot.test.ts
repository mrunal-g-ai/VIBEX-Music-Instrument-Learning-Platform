import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CharacterMentorService } from '../src/services/characterMentorService';

test('CharacterMentorService maps Piano/Guitar to Vibe and Violin/Bansuri to Echo', () => {
  const svc = CharacterMentorService.getInstance();

  const pianoMentor = svc.getMentorForInstrument('keyboard');
  const guitarMentor = svc.getMentorForInstrument('guitar');
  const violinMentor = svc.getMentorForInstrument('violin');
  const bansuriMentor = svc.getMentorForInstrument('bansuri');

  assert.equal(pianoMentor.name, 'Vibe');
  assert.equal(guitarMentor.name, 'Vibe');
  assert.equal(violinMentor.name, 'Echo');
  assert.equal(bansuriMentor.name, 'Echo');

  assert.match(pianoMentor.assets.portrait, /vibe-portrait\.png$/);
  assert.match(violinMentor.assets.portrait, /echo-portrait\.png$/);
});

test('FloatingMentorChatbot is mounted in App.tsx and wired to vibexApiClient.sendMentorChat', () => {
  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
  assert.match(appSrc, /<FloatingMentorChatbot\s+currentTab=\{currentTab\}\s*\/>/);

  const botSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/common/FloatingMentorChatbot.tsx'),
    'utf8'
  );
  assert.match(botSrc, /floating-mentor-fab/);
  assert.match(botSrc, /floating-mentor-chat-window/);
  assert.match(botSrc, /floating-mentor-retry-btn/);
  assert.match(botSrc, /vibexApiClient\.sendMentorChat/);
  assert.doesNotMatch(botSrc, /GEMINI_API_KEY/);
});
