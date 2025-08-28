import { saveOrderOffline, getOfflineOrders, clearOfflineOrders, syncOfflineOrders } from '../offlineMode/OfflineSync';

// Mock fetch
global.fetch = jest.fn(() => Promise.resolve({ ok: true })) as jest.Mock;

describe('OfflineSync', () => {
  beforeEach(async () => {
    await clearOfflineOrders();
    (fetch as jest.Mock).mockClear();
  });

  test('save and get offline orders', async () => {
    const order = { item: 'Test', quantity: 1 };
    await saveOrderOffline(order);
    const orders = await getOfflineOrders();
    expect(orders.length).toBeGreaterThan(0);
    expect(orders[0].item).toBe('Test');
  });

  test('sync offline orders success', async () => {
    const order = { item: 'Test', quantity: 1 };
    await saveOrderOffline(order);
    const result = await syncOfflineOrders();
    expect(result).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  test('sync offline orders failure', async () => {
    (fetch as jest.Mock).mockImplementationOnce(() => Promise.resolve({ ok: false }));
    const order = { item: 'Test', quantity: 1 };
    await saveOrderOffline(order);
    const result = await syncOfflineOrders();
    expect(result).toBe(false);
  });
});
