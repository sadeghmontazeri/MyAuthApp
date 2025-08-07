module.exports = {
  darkMode: "class", // ✅ این خط مهم است
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // corePlugins: {
  //   preflight: false, // غیرفعال کردن استایل‌های پیش‌فرض Tailwind (برای جلوگیری از تداخل با Bootstrap)
  // },
  theme: {
    extend: {
      screens: {
        ss: "300px",
        xs: "450px",
        sm: "550px",
        md: "750px",
        lg: "900px",
        xl: "1200px",
        "2xl": "1400px",
      },
      fontFamily: {
        custom: ["var(--my-font)", "sans-serif"], // استفاده از فونت محلی
      },
    },
  },
  safelist: [
    { pattern: /rounded-\[(.*)\]/ },
    { pattern: /w-\[.+?\]/ },
    { pattern: /(p|m|gap)-\d+/ },
    { pattern: /text-(xs|sm|base|lg|xl|\d+)/ },
    { pattern: /rounded-(sm|md|lg|xl|full|\d+)/ },
    { pattern: /w-(\d+|px|rem|%|em|vh|vw|full|screen|min|max|auto|-\[.+?\])/ },
    { pattern: /h-(\d+|px|rem|%|em|vh|vw|full|screen|min|max|-\[.+?\])/ },
    { pattern: /(p|m|gap)-\[(.*)\]/ },
    "dark:bg-gray-900",
    "dark:bg-gray-950",
    "dark:bg-green-500",
    "dark:text-white",
    "dark:text-gray-400",
    "dark:border-gray-600",
    "dark:hover:bg-gray-700",
    "dark:bg-blue-600",
    "dark:shadow-[20px_20px_60px_#333]",
  ],

  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        variants: ["responsive", "hover", "focus", "active"],
      });
    }),
  ],
};
// @tailwind.config.js
