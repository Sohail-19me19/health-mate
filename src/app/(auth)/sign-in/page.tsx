"use client";
import React, { useState } from "react";
import { SignInInput, SignInSchema } from "@/db/controllers";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import Image from "next/image";
import { googleSignInAction, signInAction } from "@/libs";
import { App, Form, Input } from "antd";
import {
  LockOutlined,
  LoginOutlined,
  MailOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { HiHeart } from "react-icons/hi";

const SignInPage = () => {
  const [authError, setAuthError] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { message } = App.useApp();
  const router = useRouter();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      await signInAction(data);
      message.success("Welcome back!");
      router.push("/");
    } catch (err: any) {
      const cleanMessage =
        err?.message?.split("Read more")[0].trim() || "Something went wrong!";
      message.error(cleanMessage);
      setAuthError(true);
    }
  });

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    googleSignInAction();
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-12">
      <div className="w-full max-w-6xl">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">
          {/* Left Side - Branding */}
          <div className="hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-12 md:flex md:flex-col md:justify-between">
            <div>
              <Link
                href="/"
                className="mb-8 flex items-center gap-2 text-3xl font-extrabold text-white"
              >
                <HiHeart className="text-4xl" />
                <span>HEALTHMATE</span>
              </Link>
              <h2 className="mb-4 text-4xl font-bold text-white">
                Welcome Back!
              </h2>
              <p className="mb-8 text-lg text-blue-100">
                Your intelligent health companion powered by AI. Track your
                wellness journey with smart insights.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <HeartOutlined className="text-xl" />
                </div>
                <div>
                  <p className="font-semibold">AI-Powered Analysis</p>
                  <p className="text-sm text-blue-100">
                    Get instant health insights
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <HeartOutlined className="text-xl" />
                </div>
                <div>
                  <p className="font-semibold">Secure & Private</p>
                  <p className="text-sm text-blue-100">
                    Your data is always protected
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            {/* Mobile Logo */}
            <Link
              href="/"
              className="mb-8 flex items-center gap-2 text-2xl font-extrabold text-gray-800 md:hidden"
            >
              <HiHeart className="text-3xl text-red-500" />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                HEALTH
              </span>
              <span>MATE</span>
            </Link>

            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-bold text-gray-800 md:text-4xl">
                Welcome Back
              </h1>
              <p className="text-gray-600">
                Sign in to continue your health journey
              </p>
            </div>

            <Form onFinish={onSubmit} className="w-full" layout="vertical">
              <div className="space-y-4">
                <div>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        size="large"
                        prefix={
                          <MailOutlined className="text-gray-400" />
                        }
                        placeholder="Email address"
                        className={`h-12 rounded-lg border-2 transition-all ${
                          authError || errors.email
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-200 focus:border-blue-500"
                        }`}
                        onFocus={() => setAuthError(false)}
                      />
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <Input.Password
                        {...field}
                        size="large"
                        prefix={
                          <LockOutlined className="text-gray-400" />
                        }
                        placeholder="Password"
                        className={`h-12 rounded-lg border-2 transition-all ${
                          authError || errors.password
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-200 focus:border-blue-500"
                        }`}
                        onFocus={() => setAuthError(false)}
                      />
                    )}
                  />
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.password.message}
                    </p>
                  )}
                  {authError && !errors.password && (
                    <p className="mt-1 text-sm text-red-500">
                      Invalid email or password
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <LoginOutlined className="text-lg" />
                      Sign In
                    </span>
                  )}
                </button>
              </div>
            </Form>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-sm text-gray-500">OR</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button
              type="button"
              disabled={googleLoading}
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg border-2 border-gray-200 bg-white py-3 font-semibold text-gray-700 transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 disabled:opacity-50"
            >
              {googleLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-400 border-t-transparent" />
              ) : (
                <>
                  <Image
                    src="/images/google.png"
                    alt="Google"
                    width={20}
                    height={20}
                  />
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-blue-600 transition-colors hover:text-purple-600"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
