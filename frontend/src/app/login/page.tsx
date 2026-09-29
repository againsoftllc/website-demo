import type { Metadata } from "next";
import AuthPage from "@/components/auth/AuthPage";

export const metadata: Metadata = { title: "Login — Ultra Technology" };

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
