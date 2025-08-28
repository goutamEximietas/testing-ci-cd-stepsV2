import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderTracking from '../orderTracking/OrderTracking';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('OrderTracking', () => {
  const orderId = '123';
  const token = 'fake-jwt-token';

  test('fetches and displays order data', async () => {
    const orderData = {
      id: orderId,
      status: 'Processing',
      items: [{ item: 'Item1', quantity: 1 }],
      deliveryAddress: '123 Test St',
      createdAt: '2024-01-01T00:00:00Z',
    };
    mockedAxios.get.mockResolvedValueOnce({ data: orderData });

    render(<OrderTracking orderId={orderId} token={token} />);

    expect(screen.getByText(/Loading order details/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(new RegExp(orderId))).toBeInTheDocument();
      expect(screen.getByText(/Processing/i)).toBeInTheDocument();
      expect(screen.getByText(/123 Test St/i)).toBeInTheDocument();
    });
  });

  test('handles error state', async () => {
    mockedAxios.get.mockRejectedValueOnce({ response: { data: { message: 'Not found' } } });

    render(<OrderTracking orderId={orderId} token={token} />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Not found/i);
    });
  });
});
