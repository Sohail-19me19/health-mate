import type { Metadata } from "next";
import "../globals.css";
import { auth } from "@/libs";
import NavBar from "@/layout/navbar";
import { Content } from "antd/es/layout/layout";

export const metadata: Metadata = {
  title: "Ecommerce App",
  description: "full stack app",
};

export default async function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <div className="h-screen overflow-auto bg-[#fafafa]">
      <NavBar user={session?.user} />
      <Content className="px-20">{children};</Content>
    </div>
  );
}
