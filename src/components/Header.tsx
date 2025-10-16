"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { Search, X, AlignJustify } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim() !== "") {
      router.push(`/search?query=${encodeURIComponent(query.trim())}`);
    }
  };
  return (
    <header className="backdrop-blur-sm bg-neutral-950/60 fixed top-0 h-16 md:h-22 px-4 md:px-35 w-full flex items-center z-10">
      <nav className="flex items-center justify-between w-full h-10">
        <div className="flex items-center">
          <Link href="/" passHref>
            <Image
              src="/Icon/Logo.svg"
              width={100}
              height={100}
              alt="Logo"
              className="me-20"
            />
          </Link>

          <ul className="text-md text-white hidden md:flex items-center gap-12">
            <li className="hover:text-neutral-200">
              <Link href="/" passHref>
                Home
              </Link>
            </li>
            <li className="hover:text-neutral-200">
              <Link href="/favorite" passHref>
                Favorites
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-6 h-screen">
          <Search className="text-white md:hidden cursor-pointer" />
          <Sheet>
            <SheetTrigger>
              <AlignJustify className="text-white md:hidden" />
            </SheetTrigger>
            <SheetContent side="top" className="bg-black h-full">
              <SheetHeader>
                <SheetTitle className="flex justify-between items-center h-14 mb-6">
                  <Image
                    src="/Icon/Logo.svg"
                    width={100}
                    height={100}
                    alt="Logo"
                    className="me-20"
                  />
                  <SheetClose asChild>
                    <X width={25} height={25} className="text-white" />
                  </SheetClose>
                </SheetTitle>

                <SheetDescription asChild>
                  <ul className="text-md text-white gap-12">
                    <li className="hover:text-neutral-200 mb-10">
                      <SheetClose asChild>
                        <Link href="/" passHref>
                          Home
                        </Link>
                      </SheetClose>
                    </li>
                    <li className="hover:text-neutral-200">
                      <SheetClose asChild>
                        <Link href="/favorite" passHref>
                          Favorites
                        </Link>
                      </SheetClose>
                    </li>
                  </ul>
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>

        <div className="relative w-60 h-14 hidden md:inline">
          <Input
            className="w-full h-full rounded-2xl text-neutral-100 ps-12 border-neutral-600 backdrop-blur-sm bg-neutral-800/40"
            placeholder="Search Movie"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {query && (
            <X
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-200 cursor-pointer"
              onClick={() => setQuery("")}
            />
          )}
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500" />
        </div>
      </nav>
    </header>
  );
};

export default Header;
