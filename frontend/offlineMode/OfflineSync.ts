import { openDB } from 'idb';

const DB_NAME = 'taskManagementDB';
const STORE_NAME = 'offlineOrders';

export async function getDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
}

export async function saveOrderOffline(order: any) {
  const db = await getDB();
  await db.add(STORE_NAME, order);
}

export async function getOfflineOrders() {
  const db = await getDB();
  return db.getAll(STORE_NAME);
}

export async function clearOfflineOrders() {
  const db = await getDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  await tx.objectStore(STORE_NAME).clear();
  await tx.done;
}

export async function syncOfflineOrders() {
  const orders = await getOfflineOrders();
  for (const order of orders) {
    try {
      const response = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (!response.ok) {
        throw new Error(`Failed to sync order with id ${order.id}`);
      }
    } catch (error) {
      console.error('Sync error:', error);
      return false; // Stop sync on first failure
    }
  }
  await clearOfflineOrders();
  return true;
}
