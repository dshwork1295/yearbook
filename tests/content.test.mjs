import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { pages, students, activities } from '../src/data/yearbook.ts';

test('The published book has twenty ordered pages, hard covers, and eight complete fictional profiles', () => {
  assert.equal(pages.length, 20);
  assert.deepEqual(
    pages.map((p) => p.id),
    Array.from({ length: 20 }, (_, i) => i + 1),
  );
  assert.equal(pages[0].kind, 'cover');
  assert.equal(pages.at(-1)?.kind, 'back');
  assert.equal(students.length, 8);
  assert.equal(new Set(students.map((s) => s.name)).size, 8);
  for (const student of students)
    assert.ok(Object.values(student).every((value) => value.trim().length > 0));
  assert.equal(pages.filter((p) => p.kind === 'profiles').length, 4);
});
test('Every referenced illustration and local multimedia asset exists', () => {
  const names = [
    'cover',
    ...Array.from({ length: 11 }, (_, i) => `portrait-${i}`),
    ...activities.map((a) => a.asset),
    ...pages.flatMap((p) => (p.asset ? [p.asset] : [])),
  ];
  for (const name of names) {
    const path = `public/yearbook/illustrations/${name}.svg`;
    assert.ok(existsSync(path), path);
    assert.match(readFileSync(path, 'utf8'), /<svg/);
  }
  for (const path of [
    'videos/memory.mp4',
    'videos/graduation.mp4',
    'videos/captions.vtt',
    'audio/classroom.mp3',
    'animations/star.json',
  ])
    assert.ok(existsSync(`public/yearbook/${path}`), path);
});
test('Interactive sections and their PDF fallbacks remain represented', () => {
  assert.equal(pages.filter((p) => p.kind === 'video').length, 2);
  assert.equal(pages.filter((p) => p.kind === 'questions').length, 2);
  assert.equal(activities.length, 6);
});
