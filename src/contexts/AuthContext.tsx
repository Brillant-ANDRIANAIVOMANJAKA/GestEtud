import React, { useEffect, createContext, useContext, useReducer, ReactNode } from 'react';
import { AuthState, User } from '../types';
interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null
};
type AuthAction = {
  type: 'LOGIN_REQUEST';
} | {
  type: 'LOGIN_SUCCESS';
  payload: {
    user: User;
    token: string;
  };
} | {
  type: 'LOGIN_FAILURE';
  payload: string;
} | {
  type: 'LOGOUT';
};
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_REQUEST':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
        isAuthenticated: false
      };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{
  children: ReactNode;
}> = ({
  children
}) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const checkAuth = async () => {
      try {
      
        const token = sessionStorage.getItem('token');
        const userStr = sessionStorage.getItem('user');
        if (token && userStr) {
          const user = JSON.parse(userStr);
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user,
              token
            }
          });
        }
      } catch (error) {
        console.error('Auth restoration error:', error);
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
      }
    };
    checkAuth();
  }, []);
  const login = async (username: string, password: string) => {
    dispatch({
      type: 'LOGIN_REQUEST'
    });
    try {
    
      await new Promise(resolve => setTimeout(resolve, 1000));
    
      const mockUser: User = {
        id: 'user1',
        username,
        fullName: username === 'admin' ? 'Administrator' : 'Faculty User',
        email: `${username}@university.edu`,
        role: username === 'admin' ? 'admin' : 'faculty',
        facultyId: username !== 'admin' ? 'faculty1' : undefined,
        avatar: `https://ui-avatars.com/api/?name=${username}&background=random`
      };
      const token = 'mock-jwt-token';
    
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('user', JSON.stringify(mockUser));
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: mockUser,
          token
        }
      });
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: 'Identifiants incorrects. Veuillez réessayer.'
      });
    }
  };
  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    dispatch({
      type: 'LOGOUT'
    });
  };
  return <AuthContext.Provider value={{
    ...state,
    login,
    logout
  }}>
      {children}
    </AuthContext.Provider>;
};
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};