// localStorage that never throws (storage can be missing, full or blocked).

/** Keys used on the live site. Renaming one wipes what is already saved on the user's devices. */
export const STORAGE_KEYS = {
  why: "p59_why",
  checklistItem: (i) => "p59_chk" + i,
};

export function lsGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

/** @returns {boolean} whether the value was saved */
export function lsSet(key, value) {
  try { localStorage.setItem(key, value); return true; } catch { return false; }
}
