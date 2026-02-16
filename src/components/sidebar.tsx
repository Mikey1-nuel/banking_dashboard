"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import "../app/globals.css";

const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    imgurl: "/home (1).png",
    imgurl2: "/home (2).png",
  },
  {
    name: "Accounts",
    href: "/dashboard/accounts",
    imgurl: "/user (1).png",
    imgurl2: "/user (3).png",
  },
  {
    name: "Transactions",
    href: "/dashboard/transactions",
    imgurl: "/transfer.png",
    imgurl2: "/transfer3.png",
  },
];

const navTransferItems = [
  {
    name: "Local Transfer",
    href: "/dashboard/localTransfer",
    imgurl: "/money-bag.png",
    imgurl2: "/money-bag.png",
  },
  {
    name: "International Transfer",
    href: "/dashboard/internationalTransfer",
    imgurl: "/transfer-money.png",
    imgurl2: "/transfer-money (1).png",
  },
];

const navServicesItems = [
  {
    name: "Loans",
    href: "/dashboard/loans",
    imgurl: "/loan (4).png",
    imgurl2: "/loan (5).png",
  },
  {
    name: "Grants",
    href: "/dashboard/grants",
    imgurl: "/give.png",
    imgurl2: "/give (1).png",
  },
];

const navAccountsItems = [
  {
    name: "Settings",
    href: "/dashboard/settings",
    imgurl: "/settings (1).png",
    imgurl2: "/settings (4).png",
  },
  {
    name: "Logout",
    href: "/dashboard/logout",
    imgurl: "/logout.png",
    imgurl2: "/logout (1).png",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar w-64 h-full overflow-y-auto flex flex-col items-start justify-start gap-8 px-4 py-6 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="flex items-center gap-x-2">
        <div className="rounded-xl p-2 bg-gradient-to-r from-yellow-500 to-orange-600">
          <Image
            src="/bank-account2.png"
            alt="Bank icon"
            width={15}
            height={15}
          />
        </div>
        <h2 className="text-2xl font-extrabold">Lotus</h2>
      </div>
      <nav className="flex flex-col gap-y-4 text-gray-500">
        <h4 className="text-[10px] uppercase text-blue-900">Main</h4>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-x-4 text-[13px] py-2 px-4 rounded-[8px] transition-colors duration-200 ${
              pathname === item.href
                ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
                : "text-blue-800 hover:text-blue-600 dark:text-blue-800 dark:hover:text-blue-300 font-[600]"
            }`}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <Image
              src={pathname === item.href ? item.imgurl2 : item.imgurl}
              alt={`${item.name} icon`}
              width={18}
              height={18}
            />
            <span>{item.name}</span>
          </Link>
        ))}

        <div className="flex flex-col items-start justify-start gap-y-4">
          <h4 className="text-[10px] uppercase text-blue-900">Transfer</h4>
          {navTransferItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex gap-x-4 text-[13px] py-2 px-4 rounded-[8px] w-full ${
                pathname === item.href
                  ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
                  : "text-blue-800 hover:text-blue-600 dark:text-blue-800 dark:hover:text-blue-300 font-[600]"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <Image
                src={pathname === item.href ? item.imgurl2 : item.imgurl}
                alt={`${item.name} icon`}
                width={18}
                height={18}
              />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start justify-start gap-y-4">
          <h4 className="text-[10px] uppercase text-blue-900">SERVICES</h4>
          {navServicesItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex gap-x-4 text-[13px] py-2 px-4 rounded-[8px] w-full ${
                pathname === item.href
                  ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
                  : "text-blue-800 hover:text-blue-600 dark:text-blue-800 dark:hover:text-blue-300 font-[600]"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <Image
                src={pathname === item.href ? item.imgurl2 : item.imgurl}
                alt={`${item.name} icon`}
                width={18}
                height={18}
              />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start justify-start gap-y-4">
          <h4 className="text-[10px] uppercase text-blue-900">ACCOUNTS</h4>
          {navAccountsItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex gap-x-4 text-[13px] py-2 px-4 rounded-[8px] w-full ${
                pathname === item.href
                  ? "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
                  : "text-blue-800 hover:text-blue-600 dark:text-blue-800 dark:hover:text-blue-300 font-[600]"
              }`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <Image
                src={pathname === item.href ? item.imgurl2 : item.imgurl}
                alt={`${item.name} icon`}
                width={18}
                height={18}
              />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}
