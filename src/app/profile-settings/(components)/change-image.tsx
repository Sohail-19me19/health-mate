"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import { ImageInput, userImageSchema } from "@/api/user-profile/dto";
import { useUpdateImage } from "@/api/user-profile";
import { useSession } from "next-auth/react";

import { Card, Typography, Button, Spin, App } from "antd";

export default function ChangeImage() {
  const { mutateAsync: updateImage, isPending } = useUpdateImage();
  const { data: session, update } = useSession();
  const { message } = App.useApp();

  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ImageInput>({
    resolver: zodResolver(userImageSchema),
    defaultValues: {} as any,
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      const updatedUser = await updateImage(data);

      await update({
        user: {
          ...session?.user,
          image: updatedUser.image,
        },
      });

      reset();
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
        setPreview(null);
      }

      message.success("Profile image updated successfully!");
    } catch (err: any) {
      message.error(err.message || "Failed to upload image.");
    }
  });

  return (
    <Card className="mx-auto flex max-w-xl items-center justify-center border-none bg-[#fcfcfc] py-4 shadow">
      <form onSubmit={onSubmit} className="flex flex-col">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="mx-auto flex h-52 w-52 cursor-pointer items-center justify-center overflow-hidden rounded-lg hover:border-black"
          style={{ border: preview ? "2px solid #ccc" : "2px dashed #a0a0a0" }}
        >
          {preview ? (
            <Image
              src={preview}
              alt="Preview"
              width={192}
              height={192}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          ) : (
            <Typography.Text className="flex h-full w-full items-center justify-center text-[#a0a0a0] hover:font-semibold hover:text-black">
              Click to choose image
            </Typography.Text>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          {...register("image")}
          ref={(e) => {
            register("image").ref(e);
            fileInputRef.current = e;
          }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setPreview(URL.createObjectURL(file));
              reset({ image: file });
            }
          }}
          style={{ display: "none" }}
        />

        <Typography.Text type="danger" className="h-8">
          {errors.image?.message?.toString()}
        </Typography.Text>

        <Button
          type="primary"
          htmlType="submit"
          shape="round"
          size="large"
          disabled={isPending}
          className={`${isPending ? "border-none bg-white shadow-none" : ""}`}
        >
          {isPending ? (
            <Spin size="default" className="rounded-full" />
          ) : (
            "Change Image"
          )}
        </Button>
      </form>
    </Card>
  );
}
