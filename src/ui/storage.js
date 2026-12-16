(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ClueClinic = root.ClueClinic || {};
    Object.assign(root.ClueClinic, factory());
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STORAGE_KEYS = {
    ROUNDS: 'clueclinic_daily_rounds_v1',
    STATS: 'clueclinic_stats_v1',
    ROUNDS_V2: 'clueclinic_daily_rounds_v2',
    STATS_V2: 'clueclinic_stats_v2',
    DIFFICULTY: 'clueclinic_difficulty_v1'
  };

  var memoryStore = Object.create(null);

  function normalizeDifficulty(difficulty) {
    if (typeof difficulty === 'string') {
      var d = difficulty.trim().toLowerCase();
      if (d === 'medium' || d === 'hard' || d === 'easy') {
        return d;
      }
    }
    return 'easy';
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  function shallowCopyRoundWithDifficulty(round, diff) {
    var copy = {};
    var keys = Object.keys(round);
    for (var i = 0; i < keys.length; i++) {
      copy[keys[i]] = round[keys[i]];
    }
    copy.difficulty = diff;
    return copy;
  }

  function safeGetItem(key) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage !== null) {
        var val = localStorage.getItem(key);
        return val === undefined ? null : val;
      }
    } catch (_err) {
      // Restricted context fallback
    }
    return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
  }

  function safeSetItem(key, value) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage !== null) {
        localStorage.setItem(key, value);
        return;
      }
    } catch (_err) {
      // Restricted context fallback
    }
    memoryStore[key] = value;
  }

  function safeParseJson(raw, fallback) {
    if (typeof raw !== 'string' || !raw) {
      return fallback;
    }
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function getDefaultStats() {
    return {
      played: 0,
      won: 0,
      currentStreak: 0,
      maxStreak: 0,
      distribution: [0, 0, 0, 0, 0, 0],
      lastCompletedDate: null
    };
  }

  function normalizeStats(candidate) {
    var defaults = getDefaultStats();
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      return defaults;
    }

    var dist = defaults.distribution.slice();
    if (Array.isArray(candidate.distribution)) {
      for (var i = 0; i < 6; i++) {
        var n = Number(candidate.distribution[i]);
        dist[i] = Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
      }
    }

    var played = Number(candidate.played);
    var won = Number(candidate.won);
    var currentStreak = Number(candidate.currentStreak);
    var maxStreak = Number(candidate.maxStreak);

    return {
      played: Number.isFinite(played) && played >= 0 ? Math.floor(played) : 0,
      won: Number.isFinite(won) && won >= 0 ? Math.floor(won) : 0,
      currentStreak: Number.isFinite(currentStreak) && currentStreak >= 0 ? Math.floor(currentStreak) : 0,
      maxStreak: Number.isFinite(maxStreak) && maxStreak >= 0 ? Math.floor(maxStreak) : 0,
      distribution: dist,
      lastCompletedDate: typeof candidate.lastCompletedDate === 'string' && candidate.lastCompletedDate
        ? candidate.lastCompletedDate
        : null
    };
  }

  function loadDailyRoundsV2Map() {
    var raw = safeGetItem(STORAGE_KEYS.ROUNDS_V2);
    return safeParseJson(raw, {});
  }

  function loadLegacyDailyRoundsMap() {
    var raw = safeGetItem(STORAGE_KEYS.ROUNDS);
    return safeParseJson(raw, {});
  }

  function loadDailyRound(dateKey, difficulty) {
    if (typeof dateKey !== 'string' || !dateKey) {
      return null;
    }
    var diff = normalizeDifficulty(difficulty);
    var v2Map = loadDailyRoundsV2Map();
    var tierRounds = v2Map[diff];
    if (isPlainObject(tierRounds)) {
      var round = tierRounds[dateKey];
      if (isPlainObject(round) && round.mode === 'daily' && typeof round.targetId === 'string') {
        return shallowCopyRoundWithDifficulty(round, diff);
      }
    }

    if (diff === 'easy') {
      var legacyMap = loadLegacyDailyRoundsMap();
      var legacyRound = legacyMap[dateKey];
      if (isPlainObject(legacyRound) && legacyRound.mode === 'daily' && typeof legacyRound.targetId === 'string') {
        return shallowCopyRoundWithDifficulty(legacyRound, 'easy');
      }
    }

    return null;
  }

  function saveDailyRound(dateKey, state, difficulty) {
    if (typeof dateKey !== 'string' || !dateKey) {
      return false;
    }
    if (!isPlainObject(state) || state.mode !== 'daily') {
      return false;
    }
    var diff = normalizeDifficulty(difficulty || (state && state.difficulty));
    var v2Map = loadDailyRoundsV2Map();
    if (!isPlainObject(v2Map[diff])) {
      v2Map[diff] = {};
    }
    v2Map[diff][dateKey] = shallowCopyRoundWithDifficulty(state, diff);
    try {
      safeSetItem(STORAGE_KEYS.ROUNDS_V2, JSON.stringify(v2Map));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function loadStatsV2Map() {
    var raw = safeGetItem(STORAGE_KEYS.STATS_V2);
    return safeParseJson(raw, {});
  }

  function loadStats(difficulty) {
    var diff = normalizeDifficulty(difficulty);
    var v2Map = loadStatsV2Map();
    if (isPlainObject(v2Map[diff])) {
      return normalizeStats(v2Map[diff]);
    }
    if (diff === 'easy') {
      var raw = safeGetItem(STORAGE_KEYS.STATS);
      var parsed = safeParseJson(raw, null);
      return normalizeStats(parsed);
    }
    return getDefaultStats();
  }

  function saveStats(stats, difficulty) {
    var diff = normalizeDifficulty(difficulty);
    var normalized = normalizeStats(stats);
    var v2Map = loadStatsV2Map();
    v2Map[diff] = normalized;
    try {
      safeSetItem(STORAGE_KEYS.STATS_V2, JSON.stringify(v2Map));
      return normalized;
    } catch (_err) {
      return normalized;
    }
  }

  function loadAllStats() {
    return {
      easy: loadStats('easy'),
      medium: loadStats('medium'),
      hard: loadStats('hard')
    };
  }

  function loadDifficultyPreference() {
    var raw = safeGetItem(STORAGE_KEYS.DIFFICULTY);
    return normalizeDifficulty(raw);
  }

  function saveDifficultyPreference(difficulty) {
    var diff = normalizeDifficulty(difficulty);
    try {
      safeSetItem(STORAGE_KEYS.DIFFICULTY, diff);
    } catch (_err) {
      // Ignore storage write failures
    }
    return diff;
  }

  return {
    STORAGE_KEYS: STORAGE_KEYS,
    getDefaultStats: getDefaultStats,
    loadDailyRound: loadDailyRound,
    saveDailyRound: saveDailyRound,
    loadStats: loadStats,
    saveStats: saveStats,
    loadAllStats: loadAllStats,
    loadDifficultyPreference: loadDifficultyPreference,
    saveDifficultyPreference: saveDifficultyPreference
  };
});
