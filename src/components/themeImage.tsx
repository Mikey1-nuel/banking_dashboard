"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from "next/image";

interface ThemeImageProps {
  light: string;
  dark: string;
  alt?: string;
  className?: string;
}

export default function ThemeImage({ light, dark, alt = "Theme icon", className }: ThemeImageProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className={`w-[15px] h-[15px] ${className}`} />;

  return (
    <Image
      src={theme === "dark" ? dark : light}
      alt={alt}
      width={15}
      height={15}
      className={className}
    />
  );
}
