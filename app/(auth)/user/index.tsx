import { ThemedView } from "@/components/themed-view";
import { loginSchema, LoginSchema } from "@/src/features/auth/authSchema";
import { useAuth } from "@/src/features/auth/useAuthHooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import Login from "./login";

export default function UserAuth() {
  const { loginUser } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginSchema) => {
    const res = await loginUser(values);
    if (res?.success && res.data) router.replace("/(user)");
  };

  return (
    <ThemedView className="flex-1 ">
      <Login />
    </ThemedView>
  );
}
