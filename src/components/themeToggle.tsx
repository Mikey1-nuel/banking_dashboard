"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ⛔ Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <div
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="cursor-pointer bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full p-2"
    >
      <Image
        src={theme === "dark" ? "/moon (1).png" : "/moon.png"}
        alt="Toggle theme"
        width={15}
        height={15}
      />
    </div>
  );
}
