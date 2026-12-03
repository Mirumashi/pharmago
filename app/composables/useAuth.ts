import { ref } from 'vue';
import type { User, UserRole } from '../../shared/types';

export const useAuth = () => {
  const currentUser = useState<User | null>('pharmago_current_user', () => null);
  const cartCount = useState<number>('pharmago_cart_count', () => 0);
  const activeTrackingOrderId = useState<string | null>(
    'pharmago_tracking_order_id',
    () => 'ord-1730105000000'
  );

  const initAuth = () => {
    if (import.meta.client && !currentUser.value) {
      const saved = localStorage.getItem('pharmago_user');
      if (saved) {
        try {
          currentUser.value = JSON.parse(saved);
        } catch (e) {
          currentUser.value = null;
        }
      }
    }
  };

  const login = async (user: User) => {
    currentUser.value = user;
    if (import.meta.client) {
      localStorage.setItem('pharmago_user', JSON.stringify(user));
    }

    switch (user.role) {
      case 'CUSTOMER':
        await navigateTo('/customer');
        break;
      case 'PHARMACIST':
        await navigateTo('/inventory');
        break;
      case 'RIDER':
        await navigateTo('/rider/jobs');
        break;
      case 'SUPER_ADMIN':
        await navigateTo('/admin/users');
        break;
      default:
        await navigateTo('/login');
    }
  };

  const logout = async () => {
    currentUser.value = null;
    if (import.meta.client) {
      localStorage.removeItem('pharmago_user');
    }
    await navigateTo('/login');
  };

  return {
    currentUser,
    cartCount,
    activeTrackingOrderId,
    initAuth,
    login,
    logout,
  };
};
