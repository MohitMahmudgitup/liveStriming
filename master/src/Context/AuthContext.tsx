import { createContext, useContext } from "react";

type AdminUser = {
  uid: string;
  email: string;
  role: string;
  status: string;
  fullName:string;
};

export type AuthContextType = {
  user: any;
  adminData: AdminUser | null;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  adminData: null,
  loading: true,
});

export const useAuth = () => useContext(AuthContext);
