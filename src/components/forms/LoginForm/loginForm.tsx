"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/Button/Button";
import {
  loginSchema,
  formatPhoneNumber,
  LoginFormData,
} from "@/utils/validation";
import styles from "./LoginForm.module.scss";

export const LoginForm: React.FC = () => {
  const { login, isLoading } = useAuth();
  const router = useRouter();
  const [apiError, setApiError] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const phoneNumber = watch("phoneNumber");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue("phoneNumber", formatted);
  };

  const onSubmit = async (data: LoginFormData) => {
    setApiError("");

    try {
      console.log("🔐 شروع فرآیند احراز هویت...");
      const success = await login(data.phoneNumber);

      if (success) {
        console.log("✅ احراز هویت موفق - انتقال به داشبورد");
        router.push("/dashboard");
      }
    } catch (error: any) {
      console.error("❌ خطا در احراز هویت:", error);

      // مدیریت انواع مختلف خطا
      if (error.message && typeof error.message === "string") {
        if (error.message.includes("شماره تلفن وارد شده در سیستم موجود نیست")) {
          setApiError(
            "❌ شماره تلفن وارد شده در سیستم موجود نیست. لطفاً شماره صحیح را وارد کنید."
          );
        } else if (error.message.includes("HTTP error")) {
          setApiError(
            "🌐 خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید."
          );
        } else if (error.message.includes("fetch")) {
          setApiError(
            "📡 خطا در دریافت اطلاعات از سرور. لطفاً دوباره تلاش کنید."
          );
        } else {
          setApiError(error.message);
        }
      } else {
        setApiError("خطای غیرمنتظره رخ داد. لطفاً دوباره تلاش کنید.");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`${styles.loginForm} ${isLoading ? styles.loading : ""}`}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>🔐 ورود به سیستم</h1>
        <p className={styles.subtitle}>شماره موبایل خود را وارد کنید</p>
      </div>

      {apiError && (
        <div className={styles.errorMessage}>
          <span className={styles.errorIcon}>⚠️</span>
          {apiError}
        </div>
      )}

      <div className={styles.formGroup}>
        <Input
          {...register("phoneNumber")}
          id="phoneNumber"
          label="شماره موبایل"
          placeholder="5788777803 یا 4748697659" // آپدیت شده
          error={errors.phoneNumber?.message}
          required
          rtl
          type="tel"
          maxLength={15}
          onChange={handlePhoneChange}
          disabled={isLoading}
        />
      </div>

      <Button
        type="submit"
        loading={isLoading}
        fullWidth
        className={styles.submitButton}
        disabled={!!errors.phoneNumber}
      >
        {isLoading ? "در حال بررسی احراز هویت..." : "ورود به سیستم"}
      </Button>
    </form>
  );
};
