import { GM_getValue, GM_setValue } from '$';

const STATS_STORAGE_NAME = 'geometa_metaStats';

export type MetaStatEntry = {
  metaName: string;
  country: string;
  correct: number;
  incorrect: number;
  lastSeen: number;
};

export type MetaStats = Record<string, MetaStatEntry>;

function readStats(): MetaStats {
  try {
    return GM_getValue(STATS_STORAGE_NAME, {});
  } catch (e) {
    console.warn('GM_getValue is not available. Meta stats functionality might be limited.', e);
    return {};
  }
}

function writeStats(stats: MetaStats): void {
  try {
    GM_setValue(STATS_STORAGE_NAME, stats);
  } catch (e) {
    console.warn('GM_setValue is not available. Meta stats functionality might be limited.', e);
  }
}

export function getMetaStats(): MetaStats {
  return readStats();
}

export function getStatsForMeta(metaId: string): MetaStatEntry | undefined {
  return readStats()[metaId];
}

export function recordMetaOutcome(
  metaId: string,
  metaName: string,
  country: string,
  correct: boolean
): MetaStatEntry {
  const stats = readStats();
  const existing = stats[metaId] ?? { metaName, country, correct: 0, incorrect: 0, lastSeen: 0 };

  const updated: MetaStatEntry = {
    metaName,
    country,
    correct: existing.correct + (correct ? 1 : 0),
    incorrect: existing.incorrect + (correct ? 0 : 1),
    lastSeen: Date.now()
  };

  stats[metaId] = updated;
  writeStats(stats);
  return updated;
}

export function resetAllStats(): void {
  writeStats({});
}

export function accuracyFor(entry: MetaStatEntry | undefined): number | null {
  if (!entry) return null;
  const total = entry.correct + entry.incorrect;
  if (total === 0) return null;
  return entry.correct / total;
}
