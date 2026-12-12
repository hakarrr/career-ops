// tests/classify-tier-pleno.test.mjs — "Pleno" is the Portuguese and Spanish
// rung between Júnior and Sênior, and the one marker classify-tier.mjs still
// read as a title with no level word in it (#8990 review).
//
// The reading matters because `mid` is what a Pleno posting is, and because the
// guards around it have to agree: scan.mjs drops a posting whose tier is in
// `skip_tiers` without a log line, and the programme bridge has to treat Pleno
// the way it treats every other marker.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyTier } from '../classify-tier.mjs';

test('Pleno is the mid rung of the ladder', () => {
  assert.equal(classifyTier('Desenvolvedor Pleno'), 'mid');
  assert.equal(classifyTier('Analista Pleno'), 'mid');
  assert.equal(classifyTier('Pleno Backend Software Engineer'), 'mid');
  // The accented rungs on either side keep their own reading.
  assert.equal(classifyTier('Desenvolvedor Júnior'), 'entry');
  assert.equal(classifyTier('Desenvolvedor Sênior'), 'senior');
});

test('the programme bridge carries Pleno like every other level marker', () => {
  assert.equal(classifyTier('Pleno Program Director'), 'senior');
  assert.equal(classifyTier('Pleno, Office of the Program Director'), 'mid');
});
