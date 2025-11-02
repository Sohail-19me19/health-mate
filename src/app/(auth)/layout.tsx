import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  title: "Register",
  description: "create account for free and sign in",
};

export default function SignInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
