"use client";

import { SessionProvider } from "next-auth/react";
import TanStackProvider from "@/providers/TanStackProvider";
import { SignupProvider } from "@/app/signup/_context/SignupContext";
import { ToastContainer } from "react-toastify";

export default function Providers({ children }) {
  return (
    <SessionProvider>
      <TanStackProvider>
        <SignupProvider>
          {children}
          <ToastContainer />
        </SignupProvider>
      </TanStackProvider>
    </SessionProvider>
  );
}