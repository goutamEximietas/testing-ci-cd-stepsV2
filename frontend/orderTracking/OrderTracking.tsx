import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Order {
  id: string;
  status: string;
  items: { item: string; quantity: number }[];
  deliveryAddress: string;
  createdAt: string;
}

interface OrderTrackingProps {
  orderId: string;
  token: string; // JWT token for authentication
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ orderId, token }) => {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`/api/v1/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrder(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message || err.message);
        } else {
          setError('Unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, token]);

  if (loading) return <div>Loading order details...</div>;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!order) return <div>No order found.</div>;

  return (
    <div>
      <h2>Order ID: {order.id}</h2>
      <p>Status: {order.status}</p>
      <p>Delivery Address: {order.deliveryAddress}</p>
      <p>Created At: {new Date(order.createdAt).toLocaleString()}</p>
      <h3>Items:</h3>
      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {item.item} - Quantity: {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderTracking;
