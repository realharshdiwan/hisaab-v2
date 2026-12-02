import type { LedgerState } from '../types/ledger.ts';

export function createInitialLedgerState(): LedgerState {
  return {
    rooms: [],
    activeRoomId: '',
    viewerByRoom: {},
  };
}
