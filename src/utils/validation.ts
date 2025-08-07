import { z } from "zod";
export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره تلفن الزامی است")
    .regex(/^[\d\(\)\-\s\+]+$/, "فقط ارقام و علائم تلفن مجاز هستند")
    .min(10, "شماره تلفن باید حداقل 10 رقم باشد")
    .max(15, "شماره تلفن نباید بیش از 15 کاراکتر باشد"),
});
export const formatPhoneNumber = (value: string): string => {
  const cleaned = value.replace(/\D/g, "");
  return cleaned.substring(0, 15);
};
