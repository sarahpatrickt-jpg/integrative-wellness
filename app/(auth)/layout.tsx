import type { ReactNode } from "react";
import AuthProvider from "@/components/layout/AuthProvider";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </AuthProvider>
  );
}
