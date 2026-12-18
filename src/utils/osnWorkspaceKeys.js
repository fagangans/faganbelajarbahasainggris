export function scratchpadKey(account, level, session, item) {
  return JSON.stringify([account, level.id, session.startedAt, item.id]);
}

export function bookmarkKey(account) {
  return `garuda-osn-bookmarks:${account}`;
}
