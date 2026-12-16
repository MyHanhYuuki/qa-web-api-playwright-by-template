/**
 * BUG-xx → ticket id of the bug tracker, used by tests/utils/evidence.ts, tests/utils/known-bug.ts and tests/repro/.
 * One line per bug (check-docs check 6); `[id_bug_n]` until bug-reporter / HITL #3 gives the ticket id.
 */
export const BUG_TICKETS: Record<string, string> = {
  'BUG-01': '[id_bug_1]',
  'BUG-02': '[id_bug_2]',
  'BUG-03': '[id_bug_3]',
  'BUG-04': '[id_bug_4]',
};
