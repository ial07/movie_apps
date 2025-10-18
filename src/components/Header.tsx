"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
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
import SearchInput from "./SearchInput";

const Header: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim() !== "") {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);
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
          {!showSearch ? (
            <Search
              onClick={() => setShowSearch(true)}
              className="text-white md:hidden cursor-pointer"
            />
          ) : (
            <X
              onClick={() => setShowSearch(false)}
              className="text-white md:hidden cursor-pointer"
            />
          )}
          {(showSearch || isDesktop) && (
            <SearchInput
              query={query}
              setQuery={setQuery}
              handleKeyDown={handleKeyDown}
              className="md:hidden"
            />
          )}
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

        <SearchInput
          query={query}
          setQuery={setQuery}
          handleKeyDown={handleKeyDown}
          className="hidden md:inline w-60"
        />
      </nav>
    </header>
  );
};

export default Header;
