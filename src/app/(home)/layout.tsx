import type { Metadata } from "next";

import "../globals.css";

import Layout from "@/layout";
import { auth } from "@/libs";

export const metadata: Metadata = {
  title: "Health-Mate",
  description: "full stack app",
};

export default async function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return <Layout user={session?.user}>{children}</Layout>;
}
