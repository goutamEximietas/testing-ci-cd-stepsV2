# Inventory Display Component

## Overview
This document describes the Inventory Display UI component implementation.

## Files
- `InventoryDisplay.tsx`: React component showing inventory availability with rate limiting.

## Usage
- Use `<InventoryDisplay itemId={string} />` to display inventory info.

## API Integration
- Fetches inventory data from `/api/v1/inventory/{itemId}`.

## Testing
- Covered by unit tests in `InventoryDisplay.test.tsx`.

## Notes
- Rate limits API calls to one per 5 seconds to avoid overload.