declare global {
  interface Window {
    geometaReportedRounds?: Map<string, boolean>;
  }
}

function roundKey(mapId: string, panoId: string, roundNumber: number): string {
  return `${mapId}_${panoId}_${roundNumber}`;
}

export function getReportedOutcome(
  mapId: string,
  panoId: string,
  roundNumber: number
): boolean | undefined {
  return window.geometaReportedRounds?.get(roundKey(mapId, panoId, roundNumber));
}

export function markRoundReported(
  mapId: string,
  panoId: string,
  roundNumber: number,
  correct: boolean
): void {
  if (!window.geometaReportedRounds) {
    window.geometaReportedRounds = new Map();
  }
  window.geometaReportedRounds.set(roundKey(mapId, panoId, roundNumber), correct);
}
