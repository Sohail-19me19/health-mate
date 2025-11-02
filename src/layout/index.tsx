"use client";
import { Layout as AntdLayout } from "antd";
import React from "react";
import NavBar from "./navbar";
import Footer from "./footer";
import { Session } from "next-auth";
import { useSession } from "next-auth/react";

const { Content } = AntdLayout;
const Layout = ({
  children,
  user,
}: {
  children: React.ReactNode;
  user?: Session["user"];
}) => {
  const { data } = useSession();
  return (
    <AntdLayout className="h-full">
      <NavBar user={data?.user || user} />
      <Content className="overflow-y-auto">
        {children}
        <Footer />
      </Content>
    </AntdLayout>
  );
};

export default Layout;
