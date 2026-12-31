/** Max books consulted as specialists for library-wide questions. */
export const MAX_LIBRARY_SPECIALIST_BOOKS = 6;

/**
 * Open library questions ask this many of the closest books first; the rest of the
 * selection is only read when these come back thin.
 */
export const FIRST_WAVE_SPECIALIST_BOOKS = 3;

/** Max books consulted as specialists within a series. */
export const MAX_SERIES_SPECIALIST_BOOKS = 6;

/** Seed passages when ranking which books to consult. */
export const MAX_SPECIALIST_SEED_PASSAGES = 40;

/**
 * With "read every book" on, an open question is read in at most this many books (the
 * closest first); a larger library gets the closest ones and the answer says so.
 */
export const MAX_READ_ALL_BOOKS = 40;

/** Librarians working at the same time when many books are read (Bedrock throttles bursts). */
export const SPECIALIST_CONCURRENCY = 6;

/**
 * Most librarian (specialist) Claude calls one question may cost, second reads of empty
 * answers included. The orchestrator's call comes on top.
 */
export const MAX_SPECIALIST_CALLS_PER_REQUEST = 8;
