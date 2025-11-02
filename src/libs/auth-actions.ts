"use server";

import { SignInInput, SignUpInput } from "@/db/controllers";
import { signIn, signOut } from "./auth";

export const signInAction = async (props: SignInInput) => {
  const res = await signIn("sign-in", { ...props, redirect: false });
  if (res.error) throw new Error(res.error);
  return res;
};

export const googleSignInAction = async () => {
  return signIn("google", { redirectTo: "/" });
};

export const signUpAction = async (props: SignUpInput) => {
  const res = await signIn("sign-up", { ...props, redirect: false });
  if (res.error) throw new Error(res.error);
};
export const signOutAction = async () => {
  return signOut({ redirectTo: "/sign-in" });
};
