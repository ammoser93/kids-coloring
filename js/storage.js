// Offline IndexedDB storage for Kid Art Gallery & per-page auto-save + Multi-Kid Profiles

const DB_NAME = 'sparkle-color-db';
const DB_VERSION = 1;
const STORE_GALLERY = 'gallery';
const STORE_DRAFTS = 'drafts';

const PROFILES_KEY = 'sparkle-color-profiles-v1';
const ACTIVE_PROFILE_KEY = 'sparkle-color-active-profile-v1';

export const PROFILE_AVATARS = ['🦄', '👑', '🦋', '🐉', '🧜‍♀️', '🐱', '🌈', '🚀', '🌸', '⭐'];

const DEFAULT_PROFILES = [
  { id: 'kid-1', name: 'Unicorn', avatar: '🦄', color: '#ff85c0' },
  { id: 'kid-2', name: 'Princess', avatar: '👑', color: '#c79bff' }
];

// --- Multi-Kid Profiles (localStorage) ---
export function getProfiles() {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to defaults
  }
  localStorage.setItem(PROFILES_KEY, JSON.stringify(DEFAULT_PROFILES));
  return [...DEFAULT_PROFILES];
}

export function saveProfiles(profiles) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function getActiveProfileId() {
  const profiles = getProfiles();
  const saved = localStorage.getItem(ACTIVE_PROFILE_KEY);
  if (saved && profiles.some((p) => p.id === saved)) return saved;
  return profiles[0].id;
}

export function setActiveProfileId(id) {
  localStorage.setItem(ACTIVE_PROFILE_KEY, id);
}

export function getActiveProfile() {
  const profiles = getProfiles();
  const id = getActiveProfileId();
  return profiles.find((p) => p.id === id) || profiles[0];
}

export function addOrUpdateProfile({ id, name, avatar }) {
  const profiles = getProfiles();
  const cleanName = (name || '').trim().slice(0, 18) || 'Artist';
  const cleanAvatar = avatar || '🦄';
  const accentColors = ['#ff85c0', '#c79bff', '#7cc8ff', '#7bed9f', '#ffd43b', '#ffa6d6'];

  if (id) {
    const idx = profiles.findIndex((p) => p.id === id);
    if (idx >= 0) {
      profiles[idx] = { ...profiles[idx], name: cleanName, avatar: cleanAvatar };
      saveProfiles(profiles);
      return profiles[idx];
    }
  }

  const created = {
    id: `kid-${Date.now()}`,
    name: cleanName,
    avatar: cleanAvatar,
    color: accentColors[profiles.length % accentColors.length]
  };
  profiles.push(created);
  saveProfiles(profiles);
  setActiveProfileId(created.id);
  return created;
}

export function deleteProfile(id) {
  const profiles = getProfiles();
  if (profiles.length <= 1) return false;

  const remaining = profiles.filter((p) => p.id !== id);
  if (remaining.length === profiles.length) return false;

  saveProfiles(remaining);
  if (getActiveProfileId() === id) {
    setActiveProfileId(remaining[0].id);
  }
  return true;
}

// --- IndexedDB for Drafts & Gallery Artworks ---
let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      resolve(null);
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_GALLERY)) {
        const store = db.createObjectStore(STORE_GALLERY, { keyPath: 'id' });
        store.createIndex('byProfile', 'profileId', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_DRAFTS)) {
        db.createObjectStore(STORE_DRAFTS, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).catch(() => null);
  return dbPromise;
}

// Per-page auto-save draft (keyed by profileId + pageId)
export async function saveDraft(profileId, pageId, paintDataUrl) {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_DRAFTS, 'readwrite');
    tx.objectStore(STORE_DRAFTS).put({
      key: `${profileId}::${pageId}`,
      profileId,
      pageId,
      dataUrl: paintDataUrl,
      updatedAt: Date.now()
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function loadDraft(profileId, pageId) {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_DRAFTS, 'readonly');
    const req = tx.objectStore(STORE_DRAFTS).get(`${profileId}::${pageId}`);
    req.onsuccess = () => resolve(req.result ? req.result.dataUrl : null);
    req.onerror = () => resolve(null);
  });
}

export async function deleteDraft(profileId, pageId) {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_DRAFTS, 'readwrite');
    tx.objectStore(STORE_DRAFTS).delete(`${profileId}::${pageId}`);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

// Saved Gallery Artworks
export async function saveArtwork({ profileId, pageTitle, pageEmoji, dataUrl }) {
  const db = await openDB();
  if (!db) return null;
  const item = {
    id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    profileId,
    title: pageTitle || 'My Painting',
    emoji: pageEmoji || '🎨',
    dataUrl,
    createdAt: Date.now()
  };

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_GALLERY, 'readwrite');
    tx.objectStore(STORE_GALLERY).put(item);
    tx.oncomplete = () => resolve(item);
    tx.onerror = () => resolve(null);
  });
}

export async function listArtworks(profileId) {
  const db = await openDB();
  if (!db) return [];
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_GALLERY, 'readonly');
    const idx = tx.objectStore(STORE_GALLERY).index('byProfile');
    const req = idx.getAll(profileId);
    req.onsuccess = () => {
      const items = req.result || [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => resolve([]);
  });
}

export async function deleteArtwork(id) {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_GALLERY, 'readwrite');
    tx.objectStore(STORE_GALLERY).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}
