"use client";

import { signOutAction } from "@/libs";
import {
  LogoutOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Dropdown, Typography } from "antd";
import { Session } from "next-auth";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BiUserCircle } from "react-icons/bi";

const ProfielDropdown = ({ user }: { user: Session["user"] }) => {
  const { Title, Text } = Typography;

  const items = [
    {
      key: "user",
      disabled: true,
      label: (
        <div className="flex items-center gap-3 p-2">
          {user?.image ? (
            <Image
              src={user?.image || user.image}
              alt="profile-pic"
              width={20}
              height={20}
              className="rounded-full"
            />
          ) : (
            <Avatar icon={<UserOutlined />} size={20} />
          )}
          <div>
            <Title level={5} className="m-0 text-sm">
              {user?.name}
            </Title>
            <Text type="secondary" className="text-xs">
              {user?.email}
            </Text>
          </div>
        </div>
      ),
    },
    { type: "divider" as const },
    {
      key: "settings",
      label: (
        <Link
          href="/profile-settings"
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#111111] py-2 text-white transition hover:bg-[#252525]"
        >
          <SettingOutlined /> Settings
        </Link>
      ),
    },
    {
      key: "logout",
      label: (
        <button
          onClick={() => signOutAction()}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-red-500 px-3 py-2 text-white transition hover:bg-red-400"
        >
          <LogoutOutlined /> Logout
        </button>
      ),
    },
  ];

  return (
    <Dropdown
      menu={{ items }}
      placement="bottomRight"
      trigger={["click"]}
      arrow
    >
      <Button
        type="text"
        rootClassName="border-none p-0 shadow-none flex items-center"
        className="hover:bg-transparent focus:bg-transparent active:bg-transparent"
      >
        {!user?.image ? (
          <BiUserCircle className="text-2xl" />
        ) : (
          <Image
            src={user.image}
            alt="profile-pic"
            width={40}
            height={40}
            className="rounded-full"
          />
        )}
      </Button>
    </Dropdown>
  );
};

export default ProfielDropdown;
