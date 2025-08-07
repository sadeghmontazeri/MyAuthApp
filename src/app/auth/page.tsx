"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LoginForm } from "@/components/forms/LoginForm/loginForm";
import styles from "./auth.module.scss";

export default function AuthPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className={styles.authPage}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.logo}>🔐 Auth App</h1>
          <p className={styles.tagline}>سیستم احراز هویت ساده و امن</p>
        </header>

        <div className={styles.formWrapper}>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
