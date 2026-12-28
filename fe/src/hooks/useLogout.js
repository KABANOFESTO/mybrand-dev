import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../lib/api';

export function useLogout() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = useCallback(async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {
      // Always leave the protected dashboard, even if the API is unreachable.
    } finally {
      navigate('/login', { replace: true });
      setLoggingOut(false);
    }
  }, [loggingOut, navigate]);

  return { logout, loggingOut };
}
