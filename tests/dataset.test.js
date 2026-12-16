'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  BODY_SYSTEMS,
  CAUSE_TYPES,
  SYMPTOM_TAGS,
  DIFFICULTY_LEVELS,
  DIFFICULTIES,
  CONDITIONS,
  EASY_CONDITIONS,
  MEDIUM_CONDITIONS,
  HARD_CONDITIONS,
  ALL_CONDITIONS,
  CONDITIONS_BY_DIFFICULTY,
  normalizeDifficulty,
  getConditionsForDifficulty,
  getDifficultyMeta,
  validateDataset,
  validateDifficultyBanks
} = require('../src/data/conditions.js');

test('validateDataset passes on the curated CONDITIONS dataset', () => {
  const result = validateDataset(CONDITIONS);
  assert.equal(result.valid, true, `Expected valid dataset, got errors: ${result.errors.join('; ')}`);
  assert.deepEqual(result.errors, []);
});

test('dataset includes at least 36 conditions across all 7 BODY_SYSTEMS and 6 CAUSE_TYPES', () => {
  assert.ok(CONDITIONS.length >= 36, `Expected >= 36 conditions, got ${CONDITIONS.length}`);

  assert.equal(BODY_SYSTEMS.length, 7);
  assert.equal(CAUSE_TYPES.length, 6);
  assert.ok(SYMPTOM_TAGS.length >= 20);

  const usedSystems = new Set(CONDITIONS.map((c) => c.bodySystem));
  for (const sys of BODY_SYSTEMS) {
    assert.ok(usedSystems.has(sys), `Missing condition coverage for bodySystem: ${sys}`);
  }

  const usedCauses = new Set(CONDITIONS.map((c) => c.causeType));
  for (const cause of CAUSE_TYPES) {
    assert.ok(usedCauses.has(cause), `Missing condition coverage for causeType: ${cause}`);
  }
});

test('every condition complies with SYMPTOM_TAGS vocabulary, 5 clues, aliases, and no self-spoiling text', () => {
  const tagSet = new Set(SYMPTOM_TAGS);
  const ids = new Set();
  const names = new Set();

  for (const cond of CONDITIONS) {
    assert.match(cond.id, /^[a-z0-9-]+$/);
    assert.equal(ids.has(cond.id), false, `Duplicate id: ${cond.id}`);
    ids.add(cond.id);

    const normName = cond.name.trim().toLowerCase();
    assert.equal(names.has(normName), false, `Duplicate name: ${cond.name}`);
    names.add(normName);

    assert.ok(cond.aliases.length >= 2, `${cond.id} needs >= 2 aliases`);
    assert.ok(cond.symptomTags.length >= 2 && cond.symptomTags.length <= 5, `${cond.id} needs 2..5 symptomTags`);
    assert.equal(new Set(cond.symptomTags).size, cond.symptomTags.length, `${cond.id} has duplicate symptomTags`);
    for (const tag of cond.symptomTags) {
      assert.ok(tagSet.has(tag), `${cond.id} has unknown symptomTag: ${tag}`);
    }

    assert.equal(cond.clues.length, 5, `${cond.id} must have exactly 5 clues`);
    const baseName = cond.name.split('(')[0].trim().toLowerCase();
    const fieldsToCheck = [cond.patientContext, ...cond.clues];
    for (const text of fieldsToCheck) {
      const lower = text.toLowerCase();
      assert.equal(lower.includes(normName), false, `${cond.id} self-spoils full name in: ${text}`);
      assert.equal(lower.includes(baseName), false, `${cond.id} self-spoils base name "${baseName}" in: ${text}`);
    }
  }
});

test('medical accuracy spot-checks across all 7 body systems and non-specialist framing', () => {
  const byId = new Map(CONDITIONS.map((c) => [c.id, c]));

  const spotChecks = [
    // Respiratory
    { id: 'common-cold', bodySystem: 'Respiratory', causeType: 'Viral', contagious: true, requiredTags: ['Runny Nose', 'Sneezing'] },
    { id: 'strep-throat', bodySystem: 'Respiratory', causeType: 'Bacterial', contagious: true, requiredTags: ['Sore Throat', 'Fever'] },
    { id: 'asthma', bodySystem: 'Respiratory', causeType: 'Allergy / Immune', contagious: false, requiredTags: ['Wheezing', 'Shortness of Breath'] },
    // Digestive
    { id: 'stomach-flu', bodySystem: 'Digestive', causeType: 'Viral', contagious: true, requiredTags: ['Vomiting', 'Diarrhea'] },
    { id: 'food-poisoning', bodySystem: 'Digestive', causeType: 'Bacterial', contagious: false, requiredTags: ['Nausea', 'Vomiting'] },
    { id: 'appendicitis', bodySystem: 'Digestive', causeType: 'Internal / Body Process', contagious: false, requiredTags: ['Tummy Pain', 'Fever'] },
    { id: 'lactose-intolerance', bodySystem: 'Digestive', causeType: 'Internal / Body Process', contagious: false, requiredTags: ['Tummy Pain', 'Diarrhea'] },
    { id: 'celiac-disease', bodySystem: 'Digestive', causeType: 'Allergy / Immune', contagious: false, requiredTags: ['Tummy Pain'] },
    // Skin & Eyes
    { id: 'chickenpox', bodySystem: 'Skin & Eyes', causeType: 'Viral', contagious: true, requiredTags: ['Skin Rash', 'Itchy Skin'] },
    { id: 'poison-ivy-rash', bodySystem: 'Skin & Eyes', causeType: 'Allergy / Immune', contagious: false, requiredTags: ['Skin Rash', 'Itchy Skin'] },
    { id: 'sunburn', bodySystem: 'Skin & Eyes', causeType: 'Physical / Environmental', contagious: false, requiredTags: ['Skin Rash'] },
    // Ears, Nose & Mouth
    { id: 'ear-infection', bodySystem: 'Ears, Nose & Mouth', causeType: 'Bacterial', contagious: false, requiredTags: ['Ear Pain', 'Fever'] },
    { id: 'nosebleed', bodySystem: 'Ears, Nose & Mouth', causeType: 'Physical / Environmental', contagious: false, requiredTags: ['Nosebleed'] },
    // Brain & Nerves
    { id: 'migraine', bodySystem: 'Brain & Nerves', causeType: 'Internal / Body Process', contagious: false, requiredTags: ['Headache', 'Light Sensitivity'] },
    { id: 'concussion', bodySystem: 'Brain & Nerves', causeType: 'Physical / Environmental', contagious: false, requiredTags: ['Headache', 'Dizziness'] },
    // Immune & Blood
    { id: 'hay-fever', bodySystem: 'Immune & Blood', causeType: 'Allergy / Immune', contagious: false, requiredTags: ['Sneezing', 'Itchy Eyes'] },
    { id: 'iron-deficiency-anemia', bodySystem: 'Immune & Blood', causeType: 'Nutrition / Lifestyle', contagious: false, requiredTags: ['Tiredness', 'Dizziness'] },
    { id: 'type-1-diabetes', bodySystem: 'Immune & Blood', causeType: 'Allergy / Immune', contagious: false, requiredTags: ['Thirst', 'Tiredness'] },
    { id: 'mono', bodySystem: 'Immune & Blood', causeType: 'Viral', contagious: true, requiredTags: ['Tiredness', 'Sore Throat'] },
    // Bones & Muscles
    { id: 'sprained-ankle', bodySystem: 'Bones & Muscles', causeType: 'Physical / Environmental', contagious: false, requiredTags: ['Joint Pain', 'Swelling'] },
    { id: 'growing-pains', bodySystem: 'Bones & Muscles', causeType: 'Internal / Body Process', contagious: false, requiredTags: ['Muscle Ache'] },
    { id: 'vitamin-d-deficiency', bodySystem: 'Bones & Muscles', causeType: 'Nutrition / Lifestyle', contagious: false, requiredTags: ['Muscle Ache', 'Tiredness'] }
  ];

  for (const check of spotChecks) {
    const cond = byId.get(check.id);
    assert.ok(cond, `Missing spot-check condition: ${check.id}`);
    assert.equal(cond.bodySystem, check.bodySystem, `${check.id} bodySystem mismatch`);
    assert.equal(cond.causeType, check.causeType, `${check.id} causeType mismatch`);
    assert.equal(cond.contagious, check.contagious, `${check.id} contagious mismatch`);
    for (const tag of check.requiredTags) {
      assert.ok(cond.symptomTags.includes(tag), `${check.id} missing expected symptom tag "${tag}"`);
    }
  }

  // Ensure unexplained clinical jargon barriers are not present in player-facing text
  const forbiddenJargon = ['dyspnea', 'lymphadenopathy', 'erythema', 'hyperglycemia'];
  for (const cond of CONDITIONS) {
    const allText = [
      cond.patientContext,
      ...cond.clues,
      cond.explanation,
      cond.takeawayFact,
      cond.careNote
    ].join(' ').toLowerCase();
    for (const term of forbiddenJargon) {
      assert.equal(allText.includes(term), false, `${cond.id} uses unexplained jargon "${term}"`);
    }
  }
});

test('validateDataset rejects malformed or self-spoiling datasets', () => {
  const tooShort = validateDataset(CONDITIONS.slice(0, 5));
  assert.equal(tooShort.valid, false);
  assert.ok(tooShort.errors.some((e) => e.includes('36')));

  const cloned = CONDITIONS.map((c) => ({ ...c, clues: c.clues.slice() }));
  cloned[0].clues[2] = 'This is definitely a Common Cold case.';
  const spoiled = validateDataset(cloned);
  assert.equal(spoiled.valid, false);
  assert.ok(spoiled.errors.some((e) => e.includes('self-spoils')));
});

test('difficulty metadata, bank sizes, and helpers follow strict Easy (36) < Medium < Hard invariants', () => {
  assert.deepEqual(DIFFICULTIES, ['easy', 'medium', 'hard']);
  assert.equal(DIFFICULTY_LEVELS.length, 3);
  assert.equal(getDifficultyMeta('easy').audience, 'Younger Students');
  assert.equal(getDifficultyMeta('medium').audience, 'High School & College');
  assert.equal(getDifficultyMeta('hard').audience, 'Medical Students');
  assert.equal(getDifficultyMeta('unknown').id, 'easy');

  assert.equal(normalizeDifficulty('MEDIUM'), 'medium');
  assert.equal(normalizeDifficulty(' hard '), 'hard');
  assert.equal(normalizeDifficulty('invalid'), 'easy');
  assert.equal(normalizeDifficulty(null), 'easy');

  assert.equal(EASY_CONDITIONS.length, 36);
  assert.equal(EASY_CONDITIONS, CONDITIONS);
  assert.ok(MEDIUM_CONDITIONS.length > 36, `Expected Medium > 36, got ${MEDIUM_CONDITIONS.length}`);
  assert.equal(MEDIUM_CONDITIONS.length, 54);
  assert.ok(HARD_CONDITIONS.length > MEDIUM_CONDITIONS.length, `Expected Hard > Medium (${HARD_CONDITIONS.length} vs ${MEDIUM_CONDITIONS.length})`);
  assert.equal(HARD_CONDITIONS.length, 72);
  assert.equal(ALL_CONDITIONS.length, EASY_CONDITIONS.length + MEDIUM_CONDITIONS.length + HARD_CONDITIONS.length);

  assert.equal(CONDITIONS_BY_DIFFICULTY.easy, EASY_CONDITIONS);
  assert.equal(CONDITIONS_BY_DIFFICULTY.medium, MEDIUM_CONDITIONS);
  assert.equal(CONDITIONS_BY_DIFFICULTY.hard, HARD_CONDITIONS);
  assert.equal(getConditionsForDifficulty('medium'), MEDIUM_CONDITIONS);
  assert.equal(getConditionsForDifficulty('hard'), HARD_CONDITIONS);
  assert.equal(getConditionsForDifficulty('bogus'), EASY_CONDITIONS);
});

test('validateDifficultyBanks passes and all 3 tiers have complete, disjoint, valid puzzles covering every system and cause', () => {
  const bankCheck = validateDifficultyBanks();
  assert.equal(bankCheck.valid, true, `Expected valid difficulty banks, got: ${bankCheck.errors.join('; ')}`);
  assert.deepEqual(bankCheck.errors, []);

  const crossIds = new Set();
  const crossNames = new Set();

  for (const tier of ['easy', 'medium', 'hard']) {
    const bank = getConditionsForDifficulty(tier);
    const res = validateDataset(bank, { minLength: bank.length, expectedDifficulty: tier });
    assert.equal(res.valid, true, `[${tier}] validateDataset errors: ${res.errors.join('; ')}`);

    const systems = new Set(bank.map((c) => c.bodySystem));
    for (const sys of BODY_SYSTEMS) {
      assert.ok(systems.has(sys), `[${tier}] missing bodySystem: ${sys}`);
    }

    const causes = new Set(bank.map((c) => c.causeType));
    for (const cause of CAUSE_TYPES) {
      assert.ok(causes.has(cause), `[${tier}] missing causeType: ${cause}`);
    }

    for (const cond of bank) {
      assert.equal(cond.difficulty, tier);
      assert.equal(crossIds.has(cond.id), false, `Duplicate ID across tiers: ${cond.id}`);
      crossIds.add(cond.id);

      const normName = cond.name.trim().toLowerCase();
      assert.equal(crossNames.has(normName), false, `Duplicate name across tiers: ${cond.name}`);
      crossNames.add(normName);
    }
  }

  // validateDataset rejects mismatched expectedDifficulty
  const wrongTier = validateDataset(MEDIUM_CONDITIONS, { minLength: 36, expectedDifficulty: 'hard' });
  assert.equal(wrongTier.valid, false);
});

test('terminology and clue complexity progress appropriately from Easy to Medium to Hard', () => {
  const combineText = (bank) => bank.map((c) => [
    c.patientContext,
    ...c.clues,
    c.explanation,
    c.takeawayFact,
    c.careNote
  ].join(' ')).join(' ').toLowerCase();

  const easyText = combineText(EASY_CONDITIONS);
  const mediumText = combineText(MEDIUM_CONDITIONS);
  const hardText = combineText(HARD_CONDITIONS);

  // Easy must never contain unexplained clinical jargon
  for (const term of ['dyspnea', 'lymphadenopathy', 'erythema', 'hyperglycemia']) {
    assert.equal(easyText.includes(term), false, `Easy bank should not include jargon "${term}"`);
  }

  // Medium bridges Easy and Hard with high-school/college biology & clinical concepts
  const mediumBioTerms = ['alveoli', 'autoimmune', 'antibodies', 'spirometry', 'endoscopy'];
  const mediumHits = mediumBioTerms.filter((t) => mediumText.includes(t));
  assert.ok(mediumHits.length >= 4, `Expected Medium bank to use biology/clinical terms, found: ${mediumHits.join(', ')}`);

  // Hard uses authentic medical-school / board-style clinical terminology & Board Pearls
  const hardClinicalTerms = ['dyspnea', 'lymphadenopathy', 'erythema', 'hemoptysis', 'paresthesia', 'board pearl'];
  const hardHits = hardClinicalTerms.filter((t) => hardText.includes(t));
  assert.ok(hardHits.length >= 5, `Expected Hard bank to include board-style clinical terms, found: ${hardHits.join(', ')}`);

  // Progressive average clue + narrative character length across tiers (Easy < Medium <= Hard)
  const avgNarrativeLen = (bank) => bank.reduce((sum, c) => (
    sum + c.patientContext.length + c.clues.join(' ').length
  ), 0) / bank.length;

  assert.ok(
    avgNarrativeLen(EASY_CONDITIONS) < avgNarrativeLen(MEDIUM_CONDITIONS),
    'Expected Medium clue/vignette depth to exceed Easy'
  );
  assert.ok(
    avgNarrativeLen(MEDIUM_CONDITIONS) <= avgNarrativeLen(HARD_CONDITIONS),
    'Expected Hard clue/vignette depth to meet or exceed Medium'
  );
});

test('validateDataset rejects parenthetical alias leaks and Medium/Hard banks do not self-spoil parentheticals or aliases', () => {
  const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // 1. validateDataset rejects parenthetical alias leaks when expectedDifficulty is medium/hard or checkParenthetical: true
  const medWithParen = MEDIUM_CONDITIONS.find((c) => /\(([^)]+)\)/.test(c.name));
  assert.ok(medWithParen, 'Expected at least one Medium condition with a parenthetical name');
  const medParenText = medWithParen.name.match(/\(([^)]+)\)/)[1].trim();
  const medSpoiled = MEDIUM_CONDITIONS.map((c) => (
    c.id === medWithParen.id ? { ...c, clues: [c.clues[0], `Suspect ${medParenText} here.`, ...c.clues.slice(2)] } : c
  ));
  const medRes = validateDataset(medSpoiled, { minLength: MEDIUM_CONDITIONS.length, expectedDifficulty: 'medium' });
  assert.equal(medRes.valid, false);
  assert.ok(medRes.errors.some((e) => e.includes('parenthetical alias')));

  const hardWithParen = HARD_CONDITIONS.find((c) => /\(([^)]+)\)/.test(c.name));
  assert.ok(hardWithParen, 'Expected at least one Hard condition with a parenthetical name');
  const hardParenText = hardWithParen.name.match(/\(([^)]+)\)/)[1].trim();
  const hardSpoiled = HARD_CONDITIONS.map((c) => (
    c.id === hardWithParen.id ? { ...c, patientContext: `Patient evaluated for ${hardParenText}.` } : c
  ));
  const hardRes = validateDataset(hardSpoiled, { minLength: HARD_CONDITIONS.length, expectedDifficulty: 'hard' });
  assert.equal(hardRes.valid, false);
  assert.ok(hardRes.errors.some((e) => e.includes('parenthetical alias')));

  const optRes = validateDataset([medSpoiled.find((c) => c.id === medWithParen.id)], { minLength: 1, checkParenthetical: true });
  assert.equal(optRes.valid, false);
  assert.ok(optRes.errors.some((e) => e.includes('parenthetical alias')));

  // 2. Zero conditions in MEDIUM_CONDITIONS or HARD_CONDITIONS leak parentheticals or aliases in patientContext/clues[0..4]
  for (const [tier, bank] of [['medium', MEDIUM_CONDITIONS], ['hard', HARD_CONDITIONS]]) {
    for (const cond of bank) {
      const fields = [cond.patientContext, ...cond.clues];
      const parenMatch = cond.name.match(/\(([^)]+)\)/);
      const parenLower = parenMatch && parenMatch[1] ? parenMatch[1].trim().toLowerCase() : '';

      for (const fieldText of fields) {
        const lower = fieldText.toLowerCase();
        if (parenLower) {
          assert.equal(
            lower.includes(parenLower),
            false,
            `[${tier}] ${cond.id} leaks parenthetical "${parenLower}" in: ${fieldText}`
          );
        }

        for (const alias of cond.aliases) {
          const trimmed = alias.trim();
          const lowerAlias = trimmed.toLowerCase();
          if (trimmed.length >= 4) {
            assert.equal(
              lower.includes(lowerAlias),
              false,
              `[${tier}] ${cond.id} leaks alias "${trimmed}" in: ${fieldText}`
            );
          } else {
            const acronymRe = new RegExp(`\\b${escapeRegExp(trimmed)}\\b`, 'i');
            assert.equal(
              acronymRe.test(fieldText),
              false,
              `[${tier}] ${cond.id} leaks short alias/acronym "${trimmed}" in: ${fieldText}`
            );
          }
        }
      }
    }
  }
});
