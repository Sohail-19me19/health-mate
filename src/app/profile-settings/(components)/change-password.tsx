"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  changePasswordSchema,
  ChangePasswordInput,
  useChangePassword,
} from "@/api/user-profile";
import { Card, Form, Input, Button, Typography, Spin, App } from "antd";
import React from "react";

const ChangePassword = () => {
  const { mutateAsync: changePassword, isPending } = useChangePassword();
  const { Title } = Typography;
  const { message } = App.useApp();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await changePassword(data);
      message.success(res.message || "Password updated successfull ✅");
      reset();
    } catch (error: any) {
      message.error(error.message || "Something went wrong ❌");
    }
  });

  return (
    <Card className="mx-auto max-w-xl border-none py-4 shadow">
      <Title className="text-center font-serif text-3xl font-extrabold tracking-tight">
        Change Password
      </Title>

      <Form
        layout="vertical"
        onFinish={onSubmit}
        style={{ rowGap: 0, maxWidth: "400px", margin: "0 auto " }}
      >
        <Form.Item
          validateStatus={errors.oldPassword ? "error" : ""}
          help={errors.oldPassword?.message}
        >
          <Controller
            name="oldPassword"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Enter old password"
                className="rounded-full border-none bg-[#f0f0f0] px-5 py-3 ring-0"
              />
            )}
          />
        </Form.Item>

        <Form.Item
          validateStatus={errors.newPassword ? "error" : ""}
          help={errors.newPassword?.message}
        >
          <Controller
            name="newPassword"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Enter new password"
                className="rounded-full border-none bg-[#f0f0f0] px-5 py-3 ring-0"
              />
            )}
          />
        </Form.Item>

        <Form.Item
          validateStatus={errors.confirmPassword ? "error" : ""}
          help={errors.confirmPassword?.message}
        >
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <Input.Password
                {...field}
                placeholder="Confirm new password"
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
          {isPending ? <Spin size="small" /> : "Change Password"}
        </Button>
      </Form>
    </Card>
  );
};

export default ChangePassword;
