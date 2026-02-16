"use client";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./themeToggle";
import { useTheme } from "next-themes";
import ThemeImage from "./themeImage";

export default function Header() {
  const {theme} = useTheme();
  return (
    <header className="w-full flex justify-between items-center p-3 shadow border-b border-gray-200 dark:border-gray-800
">
      <h1>Welcome back, Emmanuel</h1>
      <div className="flex gap-x-4">
        <ThemeToggle />

        <Link href="#">
          <div className="border border-gray-500 dark:border-white rounded-full p-2 relative">
            <div className="w-[9px] h-[9px] bg-orange-600 rounded-full absolute top-0 right-0"></div>
            <ThemeImage light="/bell (2).png" dark="/bell (3).png" />
          </div>
        </Link>

        <Link href="#">
          <div className="border border-gray-500 dark:border-white rounded-full p-2">
            <ThemeImage light="/settings (1).png" dark="/settings (4).png" />
          </div>
        </Link>

        <Link href="#" className="flex gap-x-2 items-center text-[12px]">
          <div className="border border-gray-500 dark:border-white rounded-full p-2">
            <ThemeImage light="/user (2).png" dark="/user (4).png" />
          </div>
          Emmanuel
        </Link>
      </div>
    </header>
  );
}
