import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

interface OrderFormData {
  item: string;
  quantity: number;
  deliveryAddress: string;
}

const OrderSubmissionForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OrderFormData>();

  const onSubmit = async (data: OrderFormData) => {
    try {
      await axios.post('/api/v1/orders', data);
      alert('Order submitted successfully');
      reset();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        alert(`Submission failed: ${error.response?.data?.message || error.message}`);
      } else {
        alert('Submission failed: Unknown error');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="item">Item:</label>
        <input
          id="item"
          {...register('item', { required: 'Item is required' })}
          disabled={isSubmitting}
        />
        {errors.item && <span role="alert">{errors.item.message}</span>}
      </div>

      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          id="quantity"
          type="number"
          {...register('quantity', {
            required: 'Quantity is required',
            min: { value: 1, message: 'Quantity must be at least 1' },
          })}
          disabled={isSubmitting}
        />
        {errors.quantity && <span role="alert">{errors.quantity.message}</span>}
      </div>

      <div>
        <label htmlFor="deliveryAddress">Delivery Address:</label>
        <input
          id="deliveryAddress"
          {...register('deliveryAddress', { required: 'Delivery address is required' })}
          disabled={isSubmitting}
        />
        {errors.deliveryAddress && <span role="alert">{errors.deliveryAddress.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Order'}
      </button>
    </form>
  );
};

export default OrderSubmissionForm;
