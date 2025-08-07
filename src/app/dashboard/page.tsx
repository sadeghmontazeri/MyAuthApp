"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button/Button";
import styles from "./dashboard.module.scss";

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  if (!user) {
    return (
      <div className={styles.loading}>
        <p>در حال بارگذاری...</p>
      </div>
    );
  }

  // Get API source from localStorage
  const apiSource =
    typeof window !== "undefined"
      ? localStorage.getItem("apiSource") || "unknown"
      : "unknown";
  const userPhone =
    typeof window !== "undefined"
      ? localStorage.getItem("userPhone") || ""
      : "";

  // Helper function to get API source display name
  const getApiSourceDisplay = (source: string) => {
    switch (source) {
      case "google-drive":
        return "📁 Google Drive فایل شخصی شما";
      case "mock-fallback":
        return "⚠️ داده نمونه (Google Drive در دسترس نیست)";
      case "randomuser":
        return "🌐 RandomUser API";
      case "mock":
        return "📝 داده نمونه (بدون اتصال API)";
      default:
        return "❓ منبع نامشخص";
    }
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>🎉 خوش آمدید به داشبورد</h1>
          <Button onClick={handleLogout} variant="outline">
            خروج
          </Button>
        </header>

        <div className={styles.content}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>
              <img src={user.picture.large} alt="User Avatar" />
            </div>

            <div className={styles.userInfo}>
              <h2>
                {user.name.title && `${user.name.title} `}
                {user.name.first} {user.name.last}
              </h2>
              <p className={styles.email}>📧 {user.email}</p>
              <p className={styles.phone}>📱 تلفن وارد شده: {userPhone}</p>

              {user.phone && (
                <p className={styles.apiPhone}>☎️ تلفن API: {user.phone}</p>
              )}

              {user.cell && (
                <p className={styles.cell}>📞 موبایل: {user.cell}</p>
              )}

              <div className={styles.sourceInfo}>
                <p>
                  <strong>منبع داده:</strong> {getApiSourceDisplay(apiSource)}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.details}>
            {/* اطلاعات مکان */}
            <div className={styles.section}>
              <h3>🌍 اطلاعات مکان</h3>
              <div className={styles.info}>
                <p>
                  <strong>شهر:</strong> {user.location.city}
                </p>
                <p>
                  <strong>کشور:</strong> {user.location.country}
                </p>
                {user.location.state && (
                  <p>
                    <strong>ایالت:</strong> {user.location.state}
                  </p>
                )}
                {user.location.postcode && (
                  <p>
                    <strong>کد پستی:</strong> {user.location.postcode}
                  </p>
                )}
                {user.location.street && (
                  <p>
                    <strong>آدرس:</strong> {user.location.street.number}{" "}
                    {user.location.street.name}
                  </p>
                )}
                {user.location.coordinates && (
                  <p>
                    <strong>مختصات:</strong>{" "}
                    {user.location.coordinates.latitude},{" "}
                    {user.location.coordinates.longitude}
                  </p>
                )}
                {user.location.timezone && (
                  <p>
                    <strong>منطقه زمانی:</strong>{" "}
                    {user.location.timezone.offset} -{" "}
                    {user.location.timezone.description}
                  </p>
                )}
              </div>
            </div>

            {/* اطلاعات شخصی */}
            {user.dob && (
              <div className={styles.section}>
                <h3>👤 اطلاعات شخصی</h3>
                <div className={styles.info}>
                  <p>
                    <strong>سن:</strong> {user.dob.age} سال
                  </p>
                  <p>
                    <strong>تاریخ تولد:</strong>{" "}
                    {new Date(user.dob.date).toLocaleDateString("fa-IR")}
                  </p>
                  <p>
                    <strong>جنسیت:</strong>{" "}
                    {user.gender === "male"
                      ? "مرد"
                      : user.gender === "female"
                      ? "زن"
                      : "نامشخص"}
                  </p>
                </div>
              </div>
            )}

            {/* اطلاعات عضویت */}
            {user.registered && (
              <div className={styles.section}>
                <h3>📅 اطلاعات عضویت</h3>
                <div className={styles.info}>
                  <p>
                    <strong>تاریخ عضویت:</strong>{" "}
                    {new Date(user.registered.date).toLocaleDateString("fa-IR")}
                  </p>
                  <p>
                    <strong>مدت عضویت:</strong> {user.registered.age} سال
                  </p>
                </div>
              </div>
            )}

            {/* اطلاعات امنیتی */}
            {user.login && (
              <div className={styles.section}>
                <h3>🔐 اطلاعات امنیتی</h3>
                <div className={styles.info}>
                  <p>
                    <strong>نام کاربری:</strong> {user.login.username}
                  </p>
                  <p>
                    <strong>UUID:</strong> {user.login.uuid}
                  </p>
                </div>
              </div>
            )}

            {/* اطلاعات شناسایی */}
            {user.id_info && (
              <div className={styles.section}>
                <h3>🆔 اطلاعات شناسایی</h3>
                <div className={styles.info}>
                  <p>
                    <strong>{user.id_info.name}:</strong> {user.id_info.value}
                  </p>
                </div>
              </div>
            )}

            {/* اطلاعات سیستم */}
            <div className={styles.section}>
              <h3>⚙️ اطلاعات سیستم</h3>
              <div className={styles.info}>
                <p>
                  <strong>شناسه کاربر:</strong> {user.id}
                </p>
                <p>
                  <strong>ملیت:</strong> {user.nat}
                </p>
                <p>
                  <strong>منبع داده:</strong> {getApiSourceDisplay(apiSource)}
                </p>
                <p>
                  <strong>زمان ورود:</strong>{" "}
                  {new Date().toLocaleDateString("fa-IR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
