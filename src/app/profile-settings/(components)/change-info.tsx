"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { InfoInput, UserInfoShema, useUpdateInfo } from "@/api/user-profile";
import { useSession } from "next-auth/react";
import { useForm, Controller } from "react-hook-form";
import { Card, Form, Input, Button, Typography, Spin, App } from "antd";
import React from "react";

const ChangeInfo = () => {
  const { data: session, update } = useSession();
  const { mutateAsync: updateInfo, isPending } = useUpdateInfo();
  const { Title } = Typography;
  const { message } = App.useApp();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InfoInput>({
    resolver: zodResolver(UserInfoShema),
    defaultValues: {
      name: session?.user?.name || "",
      email: session?.user?.email || "",
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (
        session?.user.name === data.name &&
        session.user.email === data.email
      ) {
        message.error("You are already using that info details.");
        return;
      }
      const updatedInfo = await updateInfo(data);
      await update({
        user: {
          ...session?.user,
          name: updatedInfo.name,
          email: updatedInfo.email,
        },
      });
      reset(data);
      message.success("Your info has been updated!");
    } catch (error: any) {
      message.error(error.message || "Something went wrong");
    }
  });

  return (
    <Card className="mx-auto max-w-xl border-none py-4 shadow">
      <Title className="text-center font-serif text-3xl font-extrabold tracking-tight">
        Change Info
      </Title>

      <Form
        layout="vertical"
        onFinish={onSubmit}
        style={{ rowGap: 0, maxWidth: "400px", margin: "0 auto " }}
      >
        <Form.Item
          label={
            <span className="text-lg font-bold text-[#555555]">Name :</span>
          }
          validateStatus={errors.name ? "error" : ""}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Enter your name"
                defaultValue={session?.user?.name || ""}
                className="rounded-full border-none bg-[#f0f0f0] px-5 py-3 ring-0"
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="text-lg font-bold text-[#555555]">Email :</span>
          }
          validateStatus={errors.email ? "error" : ""}
          help={errors.email?.message}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Enter your email"
                defaultValue={session?.user?.email || ""}
                className="rounded-full border-none bg-[#f0f0f0] px-5 py-3 ring-0"
              />
            )}
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          block
          disabled={isPending}
          className={`rounded-full py-5 ${isPending ? "bg-white shadow-none" : ""}`}
        >
          {isPending ? <Spin size="default" /> : "Change Info"}
        </Button>
      </Form>
    </Card>
  );
};

export default ChangeInfo;
