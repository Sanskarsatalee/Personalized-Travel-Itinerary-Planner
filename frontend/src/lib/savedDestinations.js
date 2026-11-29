/**
 * Per-user saved destinations in localStorage.
 * The legacy shared key is never deleted and is copied at most once.
 */

export const LEGACY_SAVED_KEY = 'ptip_saved_destinations';
export const MIGRATION_OWNER_KEY = 'ptip_saved_destinations_migrated_owner';

export function savedDestinationsKey(userId) {
  return `${LEGACY_SAVED_KEY}_${userId}`;
}

function canUse(storage) {
  return Boolean(
    storage &&
      typeof storage.getItem === 'function' &&
      typeof storage.setItem === 'function'
  );
}

function readItem(storage, key) {
  try {
    return { ok: true, value: storage.getItem(key) };
  } catch {
    return { ok: false, value: null };
  }
}

function writeItem(storage, key, value) {
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeItem(storage, key) {
  try {
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(key);
    }
    return true;
  } catch {
    return false;
  }
}

export function parseSavedIds(raw) {
  if (typeof raw !== 'string' || raw.length === 0) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id) => typeof id === 'string');
  } catch {
    return [];
  }
}

/**
 * Load the authenticated user's saved destination IDs.
 * The first authenticated user inherits the legacy list when no owner is recorded
 * and that user does not already have a per-user list. Later users do not.
 * The migration owner is written only after that decision, and any copy, succeed.
 */
export function loadSavedIdsForUser(userId, storage) {
  if (!userId || !canUse(storage)) return [];

  const key = savedDestinationsKey(userId);
  const own = readItem(storage, key);
  const ownerRead = readItem(storage, MIGRATION_OWNER_KEY);

  if (!own.ok) return [];
  if (!ownerRead.ok) return parseSavedIds(own.value);

  const hasOwnList = own.value !== null;
  const owner = ownerRead.value;

  if (hasOwnList) {
    if (owner === null) {
      writeItem(storage, MIGRATION_OWNER_KEY, userId);
    }
    return parseSavedIds(own.value);
  }

  if (owner !== null) return [];

  const legacy = readItem(storage, LEGACY_SAVED_KEY);
  if (!legacy.ok) return [];

  const legacyIds = parseSavedIds(legacy.value);
  if (!writeItem(storage, key, JSON.stringify(legacyIds))) return [];

  if (!writeItem(storage, MIGRATION_OWNER_KEY, userId)) {
    removeItem(storage, key);
    return [];
  }

  return legacyIds;
}

export function persistSavedIdsForUser(userId, ids, storage) {
  if (!userId || !canUse(storage) || !Array.isArray(ids)) return false;
  return writeItem(storage, savedDestinationsKey(userId), JSON.stringify(ids));
}

export function browserStorage() {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}
