import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { PullRequest } from '@/types/github';

interface CachedPR {
  id: string;
  data: PullRequest;
  cachedAt: number;
  expiresAt: number;
}

interface PRCacheDB extends DBSchema {
  pullRequests: {
    key: string;
    value: CachedPR;
    indexes: { 'by-expiry': number };
  };
}

const DB_NAME = 'github-pr-cache';
const DB_VERSION = 1;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

let dbInstance: IDBPDatabase<PRCacheDB> | null = null;

const getDB = async () => {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<PRCacheDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      const store = db.createObjectStore('pullRequests', { keyPath: 'id' });
      store.createIndex('by-expiry', 'expiresAt');
    },
  });

  return dbInstance;
};

// In-memory cache
const memoryCache = new Map<string, CachedPR>();

export const cachePR = async ({ pr }: { pr: PullRequest }) => {
  const now = Date.now();
  const cachedPR: CachedPR = {
    id: pr.id,
    data: pr,
    cachedAt: now,
    expiresAt: now + CACHE_TTL,
  };

  // Update memory cache
  memoryCache.set(pr.id, cachedPR);

  // Update IndexedDB
  try {
    const db = await getDB();
    await db.put('pullRequests', cachedPR);
  } catch (error) {
    console.error('Failed to cache PR in IndexedDB:', error);
  }
};

export const cachePRs = async ({ prs }: { prs: PullRequest[] }) => {
  await Promise.all(prs.map((pr) => cachePR({ pr })));
};

export const getCachedPR = async ({ id }: { id: string }): Promise<PullRequest | null> => {
  const now = Date.now();

  // Check memory cache first
  const memoryCached = memoryCache.get(id);
  if (memoryCached && memoryCached.expiresAt > now) {
    return memoryCached.data;
  }

  // Check IndexedDB
  try {
    const db = await getDB();
    const cached = await db.get('pullRequests', id);

    if (cached && cached.expiresAt > now) {
      // Update memory cache
      memoryCache.set(id, cached);
      return cached.data;
    }

    // Remove expired cache
    if (cached) {
      await db.delete('pullRequests', id);
      memoryCache.delete(id);
    }
  } catch (error) {
    console.error('Failed to get cached PR from IndexedDB:', error);
  }

  return null;
};

export const getCachedPRs = async ({ ids }: { ids: string[] }): Promise<PullRequest[]> => {
  const prs = await Promise.all(ids.map((id) => getCachedPR({ id })));
  return prs.filter((pr): pr is PullRequest => pr !== null);
};

export const clearExpiredCache = async () => {
  const now = Date.now();

  // Clear memory cache
  for (const [id, cached] of memoryCache.entries()) {
    if (cached.expiresAt <= now) {
      memoryCache.delete(id);
    }
  }

  // Clear IndexedDB
  try {
    const db = await getDB();
    const tx = db.transaction('pullRequests', 'readwrite');
    const index = tx.store.index('by-expiry');
    const expired = await index.getAll(IDBKeyRange.upperBound(now));

    await Promise.all(expired.map((item) => tx.store.delete(item.id)));
    await tx.done;
  } catch (error) {
    console.error('Failed to clear expired cache from IndexedDB:', error);
  }
};

export const clearAllCache = async () => {
  // Clear memory cache
  memoryCache.clear();

  // Clear IndexedDB
  try {
    const db = await getDB();
    await db.clear('pullRequests');
  } catch (error) {
    console.error('Failed to clear all cache from IndexedDB:', error);
  }
};

