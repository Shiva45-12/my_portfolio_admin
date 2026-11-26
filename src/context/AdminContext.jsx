import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isVerifyingAuth, setIsVerifyingAuth] = useState(true);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token =
      localStorage.getItem('shiva_admin_token') ||
      sessionStorage.getItem('shiva_admin_token');
    return Boolean(token);
  });

  const [adminUser, setAdminUser] = useState(() => {
    const saved =
      localStorage.getItem('shiva_admin_user') ||
      sessionStorage.getItem('shiva_admin_user');
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Shiva Vishwakarma',
          role: 'Admin',
          email: 'shiva45@gmail.com',
          avatar: '/avatar.png',
        };
  });

  // Verify and refresh profile from backend on app load
  useEffect(() => {
    const token =
      localStorage.getItem('shiva_admin_token') ||
      sessionStorage.getItem('shiva_admin_token');

    if (token) {
      authService
        .getProfile()
        .then((res) => {
          if (res?.data) {
            setAdminUser(res.data);
            setIsAuthenticated(true);
            if (localStorage.getItem('shiva_admin_auth') === 'true') {
              localStorage.setItem('shiva_admin_user', JSON.stringify(res.data));
            } else {
              sessionStorage.setItem('shiva_admin_user', JSON.stringify(res.data));
            }
          }
        })
        .catch((err) => {
          console.warn('[Auth] Session check error or offline:', err.message);
          // If 401, token is invalid
          if (err.message.includes('401') || err.message.includes('authorized')) {
            logout();
          }
        })
        .finally(() => {
          setIsVerifyingAuth(false);
        });
    } else {
      setIsVerifyingAuth(false);
    }
  }, []);

  // Dynamically derive current page from URL path for complete backwards compatibility
  const getPageFromPath = (pathname) => {
    if (pathname === '/' || pathname === '/dashboard') return 'dashboard';
    const clean = pathname.replace(/^\//, '').replace(/-/g, '_');
    return clean || 'dashboard';
  };
  const currentPage = getPageFromPath(location.pathname);

  // Navigate properly on calling setCurrentPage
  const setCurrentPage = (page) => {
    if (!page || page === 'dashboard' || page === '/') {
      navigate('/');
      return;
    }
    const cleanPath = page.startsWith('/') ? page : `/${page.replace(/_/g, '-')}`;
    navigate(cleanPath);
  };

  /**
   * Real API Admin Login
   */
  const login = async (email, password, rememberMe = true) => {
    const response = await authService.login(email, password);
    const user = response.data;
    const token = user?.token;

    setAdminUser(user);
    setIsAuthenticated(true);

    if (rememberMe) {
      localStorage.setItem('shiva_admin_auth', 'true');
      localStorage.setItem('shiva_admin_token', token);
      localStorage.setItem('shiva_admin_user', JSON.stringify(user));
    } else {
      sessionStorage.setItem('shiva_admin_auth', 'true');
      sessionStorage.setItem('shiva_admin_token', token);
      sessionStorage.setItem('shiva_admin_user', JSON.stringify(user));
    }

    navigate('/', { replace: true });
    return user;
  };

  /**
   * Real API Update Profile
   */
  const updateAdminUser = async (newDetails) => {
    const response = await authService.updateProfile(newDetails);
    const updated = response.data;

    setAdminUser((prev) => {
      const merged = { ...prev, ...updated };
      if (localStorage.getItem('shiva_admin_auth') === 'true') {
        localStorage.setItem('shiva_admin_user', JSON.stringify(merged));
      } else {
        sessionStorage.setItem('shiva_admin_user', JSON.stringify(merged));
      }
      return merged;
    });

    return updated;
  };

  /**
   * Real API Change Password
   */
  const changeAdminPassword = async (currentPassword, newPassword) => {
    return await authService.changePassword(currentPassword, newPassword);
  };

  /**
   * Real API Upload Avatar
   */
  const uploadAdminAvatar = async (avatarFileOrBase64) => {
    const response = await authService.uploadAvatar(avatarFileOrBase64);
    const newAvatar = response.data?.avatar;

    if (newAvatar) {
      setAdminUser((prev) => {
        const merged = { ...prev, avatar: newAvatar };
        if (localStorage.getItem('shiva_admin_auth') === 'true') {
          localStorage.setItem('shiva_admin_user', JSON.stringify(merged));
        } else {
          sessionStorage.setItem('shiva_admin_user', JSON.stringify(merged));
        }
        return merged;
      });
    }

    return response;
  };

  /**
   * Admin Logout
   */
  const logout = () => {
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('shiva_admin_auth');
    localStorage.removeItem('shiva_admin_token');
    localStorage.removeItem('shiva_admin_user');
    sessionStorage.removeItem('shiva_admin_auth');
    sessionStorage.removeItem('shiva_admin_token');
    sessionStorage.removeItem('shiva_admin_user');
    navigate('/login', { replace: true });
  };

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <AdminContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
        isAuthenticated,
        isVerifyingAuth,
        adminUser,
        login,
        logout,
        updateAdminUser,
        changeAdminPassword,
        uploadAdminAvatar,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
