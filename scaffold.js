const fs = require('fs');
const path = require('path');

const srcDir = '/Users/naitikkanha/Workspace/KuroKana/kuro-kana/src';

// Create directories
const directories = [
  'app/(marketing)',
  'app/(app)',
  'app/(app)/dashboard',
  'app/(app)/lessons',
  'app/(app)/lessons/hiragana',
  'app/(app)/lessons/katakana',
  'app/(app)/lessons/kanji',
  'app/(app)/lessons/vocabulary',
  'app/(app)/lessons/grammar',
  'app/(app)/practice',
  'app/(app)/progress',
  'app/(app)/achievements',
  'app/(app)/leaderboard',
  'app/(app)/profile',
  'app/(app)/settings',
  'app/(auth)/login',
  'app/(auth)/signup',
  'components/layout',
  'components/ui/cards',
  'components/ui/progress'
];

directories.forEach(dir => {
  fs.mkdirSync(path.join(srcDir, dir), { recursive: true });
});

// Move page.tsx to (marketing)
if (fs.existsSync(path.join(srcDir, 'app/page.tsx'))) {
  fs.renameSync(path.join(srcDir, 'app/page.tsx'), path.join(srcDir, 'app/(marketing)/page.tsx'));
}

// Generate basic page templates
const pages = [
  { path: 'app/(app)/dashboard/page.tsx', name: 'Dashboard' },
  { path: 'app/(app)/lessons/page.tsx', name: 'Lessons' },
  { path: 'app/(app)/lessons/hiragana/page.tsx', name: 'HiraganaLesson' },
  { path: 'app/(app)/lessons/katakana/page.tsx', name: 'KatakanaLesson' },
  { path: 'app/(app)/lessons/kanji/page.tsx', name: 'KanjiLesson' },
  { path: 'app/(app)/lessons/vocabulary/page.tsx', name: 'VocabularyLesson' },
  { path: 'app/(app)/lessons/grammar/page.tsx', name: 'GrammarLesson' },
  { path: 'app/(app)/practice/page.tsx', name: 'Practice' },
  { path: 'app/(app)/progress/page.tsx', name: 'Progress' },
  { path: 'app/(app)/achievements/page.tsx', name: 'Achievements' },
  { path: 'app/(app)/leaderboard/page.tsx', name: 'Leaderboard' },
  { path: 'app/(app)/profile/page.tsx', name: 'Profile' },
  { path: 'app/(app)/settings/page.tsx', name: 'Settings' },
  { path: 'app/(auth)/login/page.tsx', name: 'Login' },
  { path: 'app/(auth)/signup/page.tsx', name: 'SignUp' },
];

pages.forEach(p => {
  const content = `export default function ${p.name}Page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4 text-slate-100">${p.name.replace(/([A-Z])/g, ' $1').trim()}</h1>
      <p className="text-slate-400">This is the ${p.name} page.</p>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(srcDir, p.path), content);
});

console.log('Scaffolding complete.');
