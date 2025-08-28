import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import InventoryDisplay from '../inventoryDisplay/InventoryDisplay';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('InventoryDisplay', () => {
  const itemId = 'item123';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('fetches and displays inventory data', async () => {
    const inventoryData = { itemId, availableQuantity: 10 };
    mockedAxios.get.mockResolvedValueOnce({ data: inventoryData });

    render(<InventoryDisplay itemId={itemId} />);

    expect(screen.getByText(/Loading inventory/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(new RegExp(itemId))).toBeInTheDocument();
      expect(screen.getByText(/Available Quantity: 10/i)).toBeInTheDocument();
    });
  });

  test('handles error state', async () => {
    mockedAxios.get.mockRejectedValueOnce({ response: { data: { message: 'Error occurred' } } });

    render(<InventoryDisplay itemId={itemId} />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Error occurred/i);
    });
  });

  test('rate limits requests', async () => {
    const inventoryData = { itemId, availableQuantity: 10 };
    mockedAxios.get.mockResolvedValue({ data: inventoryData });

    render(<InventoryDisplay itemId={itemId} />);

    // Initial fetch
    await waitFor(() => {
      expect(screen.getByText(/Available Quantity: 10/i)).toBeInTheDocument();
    });

    // Trigger refresh immediately, should be rate limited and not call axios.get again
    fireEvent.click(screen.getByText(/Refresh/i));

    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
  });
});
