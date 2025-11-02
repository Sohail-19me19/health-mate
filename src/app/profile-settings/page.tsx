"use client";

import React, { useState } from "react";
import { Tabs } from "antd";
import { ChangeImage, ChangeInfo, ChangePassword } from "./(components)";

const EditProfile = () => {
  const [activeTab, setActiveTab] = useState<"image" | "info" | "password">(
    "image"
  );

  const handleChange = (key: string) => {
    setActiveTab(key as "image" | "info" | "password");
  };

  return (
    <div>
      <Tabs
        activeKey={activeTab}
        onChange={handleChange}
        items={[
          {
            label: "Change Image",
            key: "image",
            children: <ChangeImage />,
          },
          {
            label: "Change Info",
            key: "info",
            children: <ChangeInfo />,
          },
          {
            label: "Change Password",
            key: "password",
            children: <ChangePassword />,
          },
        ]}
      />
    </div>
  );
};

export default EditProfile;
