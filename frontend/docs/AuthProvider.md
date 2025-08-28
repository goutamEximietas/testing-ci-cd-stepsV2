# Authentication Provider

## Overview
This document describes the OAuth2 and JWT authentication integration in the frontend.

## Files
- `AuthProvider.tsx`: React context provider managing authentication state and token renewal.

## Usage
- Wrap application components with `<AuthProvider>`.
- Use `useAuth()` hook to access authentication state and actions.

## Features
- Login via OAuth2 authorization code exchange.
- Token storage in memory.
- Silent token refresh every 15 minutes.
- Logout clears authentication state.

## Testing
- Covered by unit tests in `AuthProvider.test.tsx`.

## Notes
- Refresh tokens are handled by HttpOnly cookies for security.