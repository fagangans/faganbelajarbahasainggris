export function scratchpadKey(account, level, session, item, retry = false) {
  return JSON.stringify([account, level.id, session.startedAt, item.id, ...(retry ? [2] : [])]);
}

export function bookmarkKey(account) {
  return `garuda-osn-bookmarks:${account}`;
}
