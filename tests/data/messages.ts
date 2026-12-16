/** Verbatim UI messages (English, RN-02), observed at step 1 (O-09) and confirmed at HITL #1. */
export const messages = {
  /** MSG-01 wrong e-mail or password, unknown e-mail (AC-4, AC-6). */
  invalidCredentials: 'Invalid email or password',
} as const;

/**
 * Message criteria without a standard sentence (test-data.md MSG-02 → MSG-04, Q10, Q12, Q20); case-insensitive.
 * A different sentence that still states the error is read by a person (M2) before it counts as a bug.
 */
export const messageCriteria = {
  /** MSG-02 (AC-2): field error with one of these words, or a general message naming the field plus one of them. */
  required: /required|mandatory/i,
  /** MSG-03 (AC-3): general message. `\b`: "Invalid email" (MSG-01) must not count as "valid email". */
  formatGeneral: /format|\bvalid email/i,
  /** MSG-03 (AC-3): error bound to the e-mail field. */
  formatField: /invalid|valid|format/i,
  /** MSG-04 (AC-5): lock message. */
  locked: /locked/i,
} as const;

/** Punctuation outside ASCII accepted in an English sentence (RN-02, review L3): ’ ‘ “ ” – — … */
const EXTRA_PUNCTUATION = new Set(['’', '‘', '“', '”', '–', '—', '…']);

/**
 * RN-02 script check: letters only from the basic Latin alphabet a–z, A–Z; other characters printable ASCII or the
 * punctuation above. Whether the text is an English sentence is read by a person (M2) unless it is a known MSG-xx.
 */
export function isLatinScript(text: string): boolean {
  return [...text].every((ch) => {
    if (/\p{L}/u.test(ch)) return /[A-Za-z]/.test(ch);
    return /[\x20-\x7E\s]/.test(ch) || EXTRA_PUNCTUATION.has(ch);
  });
}
