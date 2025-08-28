import React from 'react';
import { renderHook, act } from '@testing-library/react-hooks';
import axios from 'axios';
import { AuthProvider, useAuth } from '../authentication/AuthProvider';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('AuthProvider', () => {
  test('login sets token', async () => {
    mockedAxios.post.mockResolvedValueOnce({ data: { access_token: 'token123' } });

    const wrapper: React.FC = ({ children }) => <AuthProvider>{children}</AuthProvider>;
    const { result } = renderHook(() => useAuth(), { wrapper });

    await act(async () => {
      await result.current.login('code123');
    });

    expect(result.current.token).toBe('token123');
    expect(result.current.isAuthenticated).toBe(true);
  });

  test('logout clears token', () => {
    const wrapper: React.FC = ({ children }) => <AuthProvider>{children}</AuthProvider>;
    const { result } = renderHook(() => useAuth(), { wrapper });

    act(() => {
      result.current.logout();
    });

    expect(result.current.token).toBe(null);
    expect(result.current.isAuthenticated).toBe(false);
  });
});
