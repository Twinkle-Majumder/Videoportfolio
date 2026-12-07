import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseVideoSource,
  formatTimecode,
  filterProjects,
  clampComparisonPercent,
  isExternalUrl,
} from './media';
import { PROJECTS } from '../data/portfolioData';

test('parseVideoSource detects YouTube watch, short, and embed URLs', () => {
  const watch = parseVideoSource('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(watch.type, 'youtube');
  if (watch.type === 'youtube') {
    assert.equal(watch.id, 'dQw4w9WgXcQ');
    assert.ok(watch.embedUrl.includes('youtube.com/embed/dQw4w9WgXcQ'));
  }

  const shortUrl = parseVideoSource('https://youtu.be/abcDEF12345?t=12');
  assert.equal(shortUrl.type, 'youtube');
  if (shortUrl.type === 'youtube') {
    assert.equal(shortUrl.id, 'abcDEF12345');
  }

  const shorts = parseVideoSource('https://www.youtube.com/shorts/xyz98765432');
  assert.equal(shorts.type, 'youtube');
});

test('parseVideoSource detects Vimeo URLs and direct MP4/WebM links', () => {
  const vimeo = parseVideoSource('https://vimeo.com/76979871');
  assert.equal(vimeo.type, 'vimeo');
  if (vimeo.type === 'vimeo') {
    assert.equal(vimeo.id, '76979871');
    assert.ok(vimeo.embedUrl.includes('player.vimeo.com/video/76979871'));
  }

  const mp4 = parseVideoSource('https://cdn.example.com/reels/cut-2026.mp4?token=1');
  assert.equal(mp4.type, 'mp4');
  if (mp4.type === 'mp4') {
    assert.equal(mp4.src, 'https://cdn.example.com/reels/cut-2026.mp4?token=1');
  }

  const igReel16x9 = parseVideoSource(
    'https://www.instagram.com/reel/DgolKGdC1_V/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA=='
  );
  assert.equal(igReel16x9.type, 'instagram');
  if (igReel16x9.type === 'instagram') {
    assert.equal(igReel16x9.id, 'DgolKGdC1_V');
    assert.equal(igReel16x9.embedUrl, 'https://www.instagram.com/reel/DgolKGdC1_V/embed/');
  }

  const igReel9x16 = parseVideoSource(
    'https://www.instagram.com/reel/DgoleZXCfo9/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
  );
  assert.equal(igReel9x16.type, 'instagram');
  if (igReel9x16.type === 'instagram') {
    assert.equal(igReel9x16.id, 'DgoleZXCfo9');
  }

  const igMotion = parseVideoSource(
    'https://www.instagram.com/reel/DgolpObiz2_/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA=='
  );
  assert.equal(igMotion.type, 'instagram');
  if (igMotion.type === 'instagram') {
    assert.equal(igMotion.id, 'DgolpObiz2_');
  }

  const empty = parseVideoSource('');
  assert.equal(empty.type, 'preview');
});

test('formatTimecode formats 24fps SMPTE timecodes cleanly', () => {
  assert.equal(formatTimecode(0, 24), '00:00:00:00');
  assert.equal(formatTimecode(24, 24), '00:00:01:00');
  assert.equal(formatTimecode(24 * 84 + 8, 24), '00:01:24:08');
  assert.equal(formatTimecode(24 * 3661 + 15, 24), '01:01:01:15');
  assert.equal(formatTimecode(-10, 24), '00:00:00:00');
});

test('filterProjects returns all 6 works on ALL and covers video + graphic design categories', () => {
  assert.equal(filterProjects(PROJECTS, 'ALL').length, 6);

  const videoEdits = filterProjects(PROJECTS, 'VIDEO EDITS');
  assert.equal(videoEdits.length, 2);
  assert.ok(videoEdits.every((p) => p.category === 'VIDEO EDITS' && p.mediaType === 'video'));

  const motion = filterProjects(PROJECTS, 'MOTION GRAPHICS');
  assert.equal(motion.length, 1);
  assert.equal(motion[0].mediaType, 'video');

  const posters = filterProjects(PROJECTS, 'POSTERS & BANNERS');
  assert.equal(posters.length, 2);
  assert.ok(posters.every((p) => p.category === 'POSTERS & BANNERS' && p.mediaType === 'design'));

  const logos = filterProjects(PROJECTS, 'LOGOS & BRANDING');
  assert.equal(logos.length, 1);
  assert.equal(logos[0].mediaType, 'design');
});

test('clampComparisonPercent clamps invalid and out-of-range values safely', () => {
  assert.equal(clampComparisonPercent(-20), 0);
  assert.equal(clampComparisonPercent(140), 100);
  assert.equal(clampComparisonPercent(49.6), 50);
  assert.equal(clampComparisonPercent(Number.NaN), 50);
});

test('isExternalUrl distinguishes external http(s) URLs from anchors and unsafe schemes', () => {
  assert.equal(isExternalUrl('https://art.thecuriodyssey.com'), true);
  assert.equal(isExternalUrl('http://example.com/ai'), true);
  assert.equal(isExternalUrl('#world-art'), false);
  assert.equal(isExternalUrl('javascript:alert(1)'), false);
  assert.equal(isExternalUrl(''), false);
});
