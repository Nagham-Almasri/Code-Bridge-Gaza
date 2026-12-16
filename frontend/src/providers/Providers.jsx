
"use client";

import { SessionProvider } from "next-auth/react";
import TanStackProvider from "@/providers/TanStackProvider";
import { SignupProvider } from "@/app/(auth)/signup/_context/SignupContext";
import { ToastContainer } from "react-toastify";
import LoadingProvider from "@/providers/LoadingProvider";

export default function Providers({ children }) {
  return (
    <LoadingProvider>
      <SessionProvider>
        <TanStackProvider>
          <SignupProvider>
            {children}
            <ToastContainer />
          </SignupProvider>
        </TanStackProvider>
      </SessionProvider>
    </LoadingProvider>
  );
}
