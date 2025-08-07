"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { User, AuthContextType } from "@/types/auth.type";
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);
  const normalizePhoneNumber = (phone: string): string => {
    if (!phone) return "";

    const digitsOnly = phone.replace(/\D/g, "");
    console.log(`📞 Normalizing phone: "${phone}" -> "${digitsOnly}"`);
    if (digitsOnly.startsWith("98") && digitsOnly.length === 12) {
      return "0" + digitsOnly.substring(2);
    }
    if (digitsOnly.startsWith("1") && digitsOnly.length === 11) {
      return digitsOnly.substring(1);
    }
    if (digitsOnly.length === 10) {
      return digitsOnly;
    }
    if (digitsOnly.length === 11 && digitsOnly.startsWith("09")) {
      return digitsOnly;
    }
    return digitsOnly;
  };
  const phoneNumberMatches = (
    inputPhone: string,
    apiPhone: string,
    apiCell?: string
  ): boolean => {
    const normalizedInput = normalizePhoneNumber(inputPhone);
    const normalizedApiPhone = normalizePhoneNumber(apiPhone);
    const normalizedApiCell = apiCell ? normalizePhoneNumber(apiCell) : "";
    console.log(`🔍 Phone matching:
      Input: "${inputPhone}" -> normalized: "${normalizedInput}"
      API Phone: "${apiPhone}" -> normalized: "${normalizedApiPhone}"
      API Cell: "${apiCell}" -> normalized: "${normalizedApiCell}"
    `);
    const phoneMatch = normalizedInput === normalizedApiPhone;
    const cellMatch =
      normalizedApiCell && normalizedInput === normalizedApiCell;
    console.log(`📊 Match results: phone=${phoneMatch}, cell=${cellMatch}`);
    return phoneMatch || cellMatch;
  };
  const login = async (phoneNumber: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      console.log("🔍 شروع فرآیند احراز هویت با شماره:", phoneNumber);
      const response = await fetch("/users.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      console.log("📄 داده‌های دریافت شده:", jsonData);
      let matchedUser = null;
      let allUsers = [];
      if (Array.isArray(jsonData)) {
        allUsers = jsonData;
      } else if (jsonData.results && Array.isArray(jsonData.results)) {
        allUsers = jsonData.results;
      } else {
        allUsers = [jsonData];
      }

      console.log(
        `🔍 جستجو در ${allUsers.length} کاربر برای شماره ${phoneNumber}`
      );

      for (const userData of allUsers) {
        console.log(
          `📞 چک کردن کاربر: ${userData.name?.first} ${userData.name?.last}`
        );
        console.log(`   - Phone API: ${userData.phone}`);
        console.log(`   - Cell API: ${userData.cell}`);

        if (phoneNumberMatches(phoneNumber, userData.phone, userData.cell)) {
          console.log("✅ کاربر پیدا شد! تطابق موفق.");
          matchedUser = userData;
          break;
        }
      }

      if (!matchedUser) {
        console.log("❌ هیچ کاربری با این شماره تلفن پیدا نشد.");
        throw new Error(
          "شماره تلفن وارد شده در سیستم موجود نیست. لطفاً شماره صحیح را وارد کنید."
        );
      }

      const userData = normalizeUserData(matchedUser);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("userPhone", phoneNumber);
      localStorage.setItem("apiSource", "local-file");

      setUser(userData);
      setIsAuthenticated(true);

      console.log("🎉 ورود موفقیت‌آمیز!");
      return true;
    } catch (error) {
      console.error("❌ خطا در احراز هویت:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const normalizeUserData = (rawData: any): User => {
    return {
      id:
        rawData.login?.uuid ||
        rawData.id?.value ||
        Math.random().toString(36).substring(7),
      gender: rawData.gender || "unknown",
      name: {
        title: rawData.name?.title || undefined,
        first: rawData.name?.first || rawData.firstName || "Unknown",
        last: rawData.name?.last || rawData.lastName || "User",
      },
      location: {
        street: rawData.location?.street
          ? {
              number: Number(rawData.location.street.number) || 0,
              name: rawData.location.street.name || "",
            }
          : undefined,
        city: rawData.location?.city || "Unknown",
        country: rawData.location?.country || "Unknown",
        state: rawData.location?.state || undefined,
        postcode: rawData.location?.postcode
          ? Number(rawData.location.postcode)
          : undefined,
        coordinates: rawData.location?.coordinates
          ? {
              latitude: String(rawData.location.coordinates.latitude),
              longitude: String(rawData.location.coordinates.longitude),
            }
          : undefined,
        timezone: rawData.location?.timezone
          ? {
              offset: String(rawData.location.timezone.offset),
              description: String(rawData.location.timezone.description),
            }
          : undefined,
      },
      email: rawData.email || "unknown@example.com",
      login: rawData.login
        ? {
            uuid: rawData.login.uuid,
            username: rawData.login.username,
            password: rawData.login.password,
            salt: rawData.login.salt,
            md5: rawData.login.md5,
            sha1: rawData.login.sha1,
            sha256: rawData.login.sha256,
          }
        : undefined,
      dob: rawData.dob
        ? {
            date: String(rawData.dob.date),
            age: Number(rawData.dob.age) || 0,
          }
        : undefined,
      registered: rawData.registered
        ? {
            date: String(rawData.registered.date),
            age: Number(rawData.registered.age) || 0,
          }
        : undefined,
      phone: rawData.phone || "",
      cell: rawData.cell || undefined,
      id_info: rawData.id
        ? {
            name: rawData.id.name,
            value: rawData.id.value,
          }
        : undefined,
      picture: {
        large:
          rawData.picture?.large ||
          "https://via.placeholder.com/128x128/0070f3/FFFFFF?text=User",
        medium:
          rawData.picture?.medium ||
          "https://via.placeholder.com/64x64/0070f3/FFFFFF?text=User",
        thumbnail:
          rawData.picture?.thumbnail ||
          "https://via.placeholder.com/32x32/0070f3/FFFFFF?text=User",
      },
      nat: rawData.nat || "Unknown",
    };
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userPhone");
    localStorage.removeItem("apiSource");
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
