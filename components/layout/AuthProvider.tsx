"use client";

import { type ReactNode } from "react";
import {
  AuthContext,
  useAuthState,
  signIn,
  signUp,
  signInWithGoogle,
  signInWithApple,
  logOut,
} from "@/lib/hooks/useAuth";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const { user, loading } = useAuthState();

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signInWithApple,
    signOut: logOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
