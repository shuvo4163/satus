import { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "admin" | "moderator";

interface User {
  userId: string;
  role: UserRole;
}

const USERS = {
  admin: {
    userId: "MDBD51724",
    password: "shuvo@282##",
    role: "admin" as UserRole,
  },
  moderator: {
    userId: "DOB",
    password: "dob2.0",
    role: "moderator" as UserRole,
  },
};

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  userRole: UserRole | null;
  login: (userId: string, password: string) => boolean;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const authStatus = sessionStorage.getItem("msbd_authenticated");
    const storedUser = sessionStorage.getItem("msbd_user");
    if (authStatus === "true" && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userId: string, password: string): boolean => {
    const userEntry = Object.values(USERS).find(
      (u) => u.userId === userId && u.password === password
    );

    if (userEntry) {
      const userData: User = {
        userId: userEntry.userId,
        role: userEntry.role,
      };
      setIsAuthenticated(true);
      setUser(userData);
      sessionStorage.setItem("msbd_authenticated", "true");
      sessionStorage.setItem("msbd_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    sessionStorage.removeItem("msbd_authenticated");
    sessionStorage.removeItem("msbd_user");
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    
    if (user.role === "admin") return true;
    
    const moderatorPermissions = ["add", "edit"];
    return moderatorPermissions.includes(permission);
  };

  return (
    <AuthContext.Provider 
      value={{ 
        isAuthenticated, 
        user, 
        userRole: user?.role || null, 
        login, 
        logout,
        hasPermission 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
