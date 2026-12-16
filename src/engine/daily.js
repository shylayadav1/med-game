(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('../data/conditions.js'));
  } else {
    root.ClueClinic = root.ClueClinic || {};
    Object.assign(root.ClueClinic, factory(root.ClueClinic));
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (deps) {
  'use strict';

  var DEFAULT_CONDITIONS = (deps && Array.isArray(deps.CONDITIONS)) ? deps.CONDITIONS : [];
  var EPOCH_DATE = '2026-01-01';
  var MS_PER_DAY = 86400000;
  var DAILY_SEEDS = {
    easy: 20260101,
    medium: 20260202,
    hard: 20260303
  };

  function normalizeDifficulty(difficulty) {
    if (deps && typeof deps.normalizeDifficulty === 'function') {
      return deps.normalizeDifficulty(difficulty);
    }
    if (typeof difficulty === 'string') {
      var d = difficulty.trim().toLowerCase();
      if (d === 'medium' || d === 'hard' || d === 'easy') {
        return d;
      }
    }
    return 'easy';
  }

  function getConditionsForDifficulty(difficulty) {
    var diff = normalizeDifficulty(difficulty);
    if (deps && typeof deps.getConditionsForDifficulty === 'function') {
      return deps.getConditionsForDifficulty(diff);
    }
    if (deps && deps.CONDITIONS_BY_DIFFICULTY && Array.isArray(deps.CONDITIONS_BY_DIFFICULTY[diff])) {
      return deps.CONDITIONS_BY_DIFFICULTY[diff];
    }
    return DEFAULT_CONDITIONS;
  }

  function getAllConditions() {
    if (deps && Array.isArray(deps.ALL_CONDITIONS)) {
      return deps.ALL_CONDITIONS;
    }
    return DEFAULT_CONDITIONS;
  }

  function resolveDifficultyAndList(conditionsOrDifficulty, maybeDifficulty) {
    var diff;
    if (maybeDifficulty !== undefined) {
      diff = normalizeDifficulty(maybeDifficulty);
    } else if (Array.isArray(conditionsOrDifficulty)) {
      diff = normalizeDifficulty(
        conditionsOrDifficulty[0] && conditionsOrDifficulty[0].difficulty
      );
    } else {
      diff = normalizeDifficulty(conditionsOrDifficulty);
    }

    var list = Array.isArray(conditionsOrDifficulty)
      ? conditionsOrDifficulty
      : getConditionsForDifficulty(diff);

    return {
      diff: diff,
      list: list
    };
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatLocalDate(date) {
    var d = (date instanceof Date && !isNaN(date.getTime())) ? date : new Date();
    var year = d.getFullYear();
    var month = pad2(d.getMonth() + 1);
    var day = pad2(d.getDate());
    return year + '-' + month + '-' + day;
  }

  function parseDateKey(dateKey) {
    if (typeof dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
      return null;
    }
    var parts = dateKey.split('-');
    var y = Number(parts[0]);
    var m = Number(parts[1]);
    var day = Number(parts[2]);

    var ms = Date.UTC(y, m - 1, day);
    var d = new Date(ms);

    if (
      d.getUTCFullYear() !== y ||
      d.getUTCMonth() !== m - 1 ||
      d.getUTCDate() !== day
    ) {
      return null;
    }

    return Math.floor(ms / MS_PER_DAY);
  }

  function getDayIndex(dateKey, epoch) {
    if (epoch === undefined) {
      epoch = EPOCH_DATE;
    }
    var targetDay = parseDateKey(dateKey);
    var epochDay = parseDateKey(epoch);
    if (targetDay === null || epochDay === null) {
      return null;
    }
    return targetDay - epochDay;
  }

  function createMulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getDailyScheduleOrder(conditionsOrDifficulty, maybeDifficulty) {
    var resolved = resolveDifficultyAndList(conditionsOrDifficulty, maybeDifficulty);
    var diff = resolved.diff;
    var list = resolved.list;
    if (list.length === 0) {
      return [];
    }

    var ids = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && typeof list[i].id === 'string') {
        ids.push(list[i].id);
      }
    }

    var seed = DAILY_SEEDS[diff] || DAILY_SEEDS.easy;
    var rand = createMulberry32(seed);
    for (var j = ids.length - 1; j > 0; j--) {
      var k = Math.floor(rand() * (j + 1));
      var tmp = ids[j];
      ids[j] = ids[k];
      ids[k] = tmp;
    }

    return ids;
  }

  function getCaseById(id, conditionsOrDifficulty) {
    if (typeof id !== 'string' || !id) {
      return null;
    }
    var list;
    if (Array.isArray(conditionsOrDifficulty)) {
      list = conditionsOrDifficulty;
    } else if (typeof conditionsOrDifficulty === 'string' && conditionsOrDifficulty.trim()) {
      list = getConditionsForDifficulty(conditionsOrDifficulty);
    } else {
      list = getAllConditions();
    }
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function getDailyCase(dateKey, conditionsOrDifficulty, maybeDifficulty) {
    var resolved = resolveDifficultyAndList(conditionsOrDifficulty, maybeDifficulty);
    var diff = resolved.diff;
    var list = resolved.list;
    var resolvedDateKey = (parseDateKey(dateKey) !== null) ? dateKey : formatLocalDate();
    var dayIndex = getDayIndex(resolvedDateKey);
    var caseNumber = Math.max(1, dayIndex + 1);

    if (list.length === 0) {
      return {
        caseNumber: caseNumber,
        dateKey: resolvedDateKey,
        difficulty: diff,
        condition: null
      };
    }

    var order = getDailyScheduleOrder(list, diff);
    var len = order.length;
    if (len === 0) {
      return {
        caseNumber: caseNumber,
        dateKey: resolvedDateKey,
        difficulty: diff,
        condition: null
      };
    }
    var scheduleIndex = ((dayIndex % len) + len) % len;
    var condition = getCaseById(order[scheduleIndex], list);

    return {
      caseNumber: caseNumber,
      dateKey: resolvedDateKey,
      difficulty: diff,
      condition: condition
    };
  }

  return {
    EPOCH_DATE: EPOCH_DATE,
    DAILY_SEEDS: DAILY_SEEDS,
    formatLocalDate: formatLocalDate,
    parseDateKey: parseDateKey,
    getDayIndex: getDayIndex,
    getDailyScheduleOrder: getDailyScheduleOrder,
    getDailyCase: getDailyCase,
    getCaseById: getCaseById
  };
});
