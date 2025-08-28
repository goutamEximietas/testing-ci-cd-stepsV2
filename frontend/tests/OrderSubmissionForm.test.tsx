import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OrderSubmissionForm from '../orderSubmission/OrderSubmissionForm';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('OrderSubmissionForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form fields', () => {
    render(<OrderSubmissionForm />);
    expect(screen.getByLabelText(/Item:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Quantity:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Delivery Address:/i)).toBeInTheDocument();
  });

  test('validates required fields', async () => {
    render(<OrderSubmissionForm />);
    fireEvent.click(screen.getByText(/Submit Order/i));
    await waitFor(() => {
      expect(screen.getByRole('alert', { name: /Item is required/i })).toBeInTheDocument();
      expect(screen.getByRole('alert', { name: /Quantity is required/i })).toBeInTheDocument();
      expect(screen.getByRole('alert', { name: /Delivery address is required/i })).toBeInTheDocument();
    });
  });

  test('submits form successfully', async () => {
    mockedAxios.post.mockResolvedValueOnce({});
    render(<OrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Delivery Address:/i), { target: { value: '123 Test St' } });
    fireEvent.click(screen.getByText(/Submit Order/i));
    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith('/api/v1/orders', {
        item: 'Test Item',
        quantity: 2,
        deliveryAddress: '123 Test St',
      });
    });
  });

  test('handles submission error', async () => {
    mockedAxios.post.mockRejectedValueOnce({ response: { data: { message: 'Error occurred' } } });
    render(<OrderSubmissionForm />);
    fireEvent.change(screen.getByLabelText(/Item:/i), { target: { value: 'Test Item' } });
    fireEvent.change(screen.getByLabelText(/Quantity:/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/Delivery Address:/i), { target: { value: '123 Test St' } });
    fireEvent.click(screen.getByText(/Submit Order/i));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });
});
