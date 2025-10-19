import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from "../types/types";

const USERS_DB = "recetas-users-db";
const USERS_STORE = "users";
const USERS_DB_VERSION = 1;

function openUsersDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB no disponible"));
    const req = indexedDB.open(USERS_DB, USERS_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(USERS_STORE)) {
        db.createObjectStore(USERS_STORE, { keyPath: "email" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txComplete(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = tx.onerror = () => reject(tx.error);
  });
}

async function loadAllUsersFromDB(): Promise<User[]> {
  try {
    const db = await openUsersDB();
    const tx = db.transaction(USERS_STORE, "readonly");
    const store = tx.objectStore(USERS_STORE);
    const req = store.getAll();
    const result: User[] = await new Promise((res, rej) => {
      req.onsuccess = () => res(req.result as User[]);
      req.onerror = () => rej(req.error);
    });
    db.close();
    return result || [];
  } catch {
    return [];
  }
}

async function addUserToDB(user: User) {
  try {
    const db = await openUsersDB();
    const tx = db.transaction(USERS_STORE, "readwrite");
    const store = tx.objectStore(USERS_STORE);
    store.put(user);
    await txComplete(tx);
    db.close();
  } catch {
    // silent
  }
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AUTH_KEY = 'misrecetas_auth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]); 

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved && mounted) setUser(JSON.parse(saved));
      const fromDB = await loadAllUsersFromDB();
      if (mounted) {
        if (fromDB.length === 0) {
          const demo = { email: 'demo@demo.com', password: 'demo123' } as User;
          setUsers([demo]);
          await addUserToDB(demo);
        } else {
          setUsers(fromDB);
        }
      }
    })();
    return () => { mounted = false; };
  }, []);

  const login = (email: string, password: string) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(found));
      setUser(found);
      return true;
    }
    return false;
  };

  const register = (email: string, password: string) => {
    if (users.find((u) => u.email === email)) return false;
    const newUser: User = { email, password };
    setUsers((prev) => {
      const next = [...prev, newUser];
      addUserToDB(newUser).catch(() => {});
      return next;
    });
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
