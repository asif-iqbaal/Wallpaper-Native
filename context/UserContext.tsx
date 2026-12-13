import React, {
  createContext,
  useState
} from "react";

import type { ReactNode } from "react";

interface User {
  name: string;
  email: string;
}

interface UserContextType {
  user: User | null;
  login: (userDetails: User) => void;
  logout: () => void;
}

interface Props {
  children: ReactNode;
}

export const UserContext =
  createContext<UserContextType | null>(null);

export function UserProvider({ children }: Props) {

  const [user, setUser] = useState<User | null>(null);

  const login = (details: User) => {
    setUser(details);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{ user, login, logout }}
    >
      {children}
    </UserContext.Provider>
  );
}
