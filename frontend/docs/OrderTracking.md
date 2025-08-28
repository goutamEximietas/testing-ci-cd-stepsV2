# Order Tracking Component

## Overview
This document describes the Order Tracking UI component implementation.

## Files
- `OrderTracking.tsx`: React component fetching order details with authentication.

## Usage
- Use `<OrderTracking orderId={string} token={string} />` to display order status.

## API Integration
- Fetches order data from `/api/v1/orders/{orderId}` with JWT token in Authorization header.

## Testing
- Covered by unit tests in `OrderTracking.test.tsx`.

## Notes
- Handles loading, error, and empty states gracefully.