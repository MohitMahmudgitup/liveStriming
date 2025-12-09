import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { AuthContext } from "../Context/AuthContext";
import { auth, db } from "../Firebase/Firebase.config";

type AdminUser = {
  uid: string;
  email: string;
  role: string;
  status: string;
  fullName: string;
};

type AuthContextType = {
  user: User | null;
  adminData: AdminUser | null;
  loading: boolean;
};

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [adminData, setAdminData] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          const userRef = doc(db, "adminUsers", currentUser.uid);
          const snap = await getDoc(userRef);

          if (snap.exists()) {
            setAdminData({
              uid: snap.id,
              email: snap.data().email,
              role: snap.data().role,
              status: snap.data().status,
              fullName:snap.data().fullName
            });
          } else {
            console.warn("⚠️ Admin user not found in Firestore!");
            setAdminData(null);
          }
        } catch (err) {
          console.error("Error fetching admin data:", err);
        }
      } else {
        setAdminData(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // console.log(adminData)
  const contextValue: AuthContextType = {
    user,
    adminData,
    loading,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
