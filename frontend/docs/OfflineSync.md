# Offline Synchronization

## Overview
This document describes the offline data entry and synchronization logic.

## Files
- `OfflineSync.ts`: IndexedDB utility functions and sync logic.

## Usage
- Save orders offline when network is unavailable.
- Sync orders with backend when online.

## Features
- Uses IndexedDB for local storage.
- Sync retries and error handling.

## Testing
- Covered by unit tests in `OfflineSync.test.ts`.

## Notes
- Sync stops on first failure to avoid data inconsistency.