import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';

interface Inventory {
  itemId: string;
  availableQuantity: number;
}

interface InventoryDisplayProps {
  itemId: string;
}

const InventoryDisplay: React.FC<InventoryDisplayProps> = ({ itemId }) => {
  const [inventory, setInventory] = useState<Inventory | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Rate limiting: allow one request per 5 seconds
  const [lastRequestTime, setLastRequestTime] = useState<number>(0);

  const fetchInventory = useCallback(async () => {
    const now = Date.now();
    if (now - lastRequestTime < 5000) {
      // Skip request if within rate limit window
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/v1/inventory/${itemId}`);
      setInventory(response.data);
      setLastRequestTime(now);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError('Unknown error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, [itemId, lastRequestTime]);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  if (loading) return <div>Loading inventory...</div>;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!inventory) return <div>No inventory data available.</div>;

  return (
    <div>
      <h3>Inventory for Item ID: {inventory.itemId}</h3>
      <p>Available Quantity: {inventory.availableQuantity}</p>
      <button onClick={fetchInventory} disabled={loading}>
        Refresh
      </button>
    </div>
  );
};

export default InventoryDisplay;
