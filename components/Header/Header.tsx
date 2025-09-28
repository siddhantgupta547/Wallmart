'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';
import { Button } from '../ui/button';
import { Search, ShoppingCartIcon, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

import './Header.css';

function handleSubmit(
  e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  router: AppRouterInstance,
  inputElement: HTMLFormElement | null
) {
  e.preventDefault();

  const route = inputElement?.value;
  if (route !== '') {
    router.push(`/search/q=${route}`);
  }
}

export default function Header() {
  const router = useRouter();
  const searchInputRef = useRef(null);

  return (
    <header className="flex flex-col md:flex-row bg-blue-700 px-10 py-7 gap-5 items-center">
      <Link href="/" className="mb-5 md:mb-0">
        <Image
          src="https://i5.walmartimages.com/dfw/4ff9c6c9-d10e/k2-_ef2c8660-96ed-4f64-891d-329fa488c482.v1.png"
          alt="Walmart homepage Logo"
          aria-label="Walmart-homepage"
          width={36}
          height={36}
        />
      </Link>
      <form className="flex items-center bg-white rounded-full w-full flex-1">
        <input
          type="text"
          placeholder="Search everything at walmart online and in store"
          className="flex-1 outline-none px-4 rounded-l-full placeholder:text-md placeholder:contrast-more:"
          id="header-search"
          ref={searchInputRef}
        />
        <Button
          variant="ghost"
          type="submit"
          className="rounded-full roumded h-10 w-10 px-2 bg-yellow-400 cursor-pointer"
          onClick={(e) => handleSubmit(e, router, searchInputRef?.current)}
        >
          <Search />
        </Button>
      </form>
      <div className="text-white flex gap-6 text-sm">
        <Link href="/signin" className="flex items-center gap-2 font-bold">
          <User size={20} />
          <div>
            <p className="text-xs font-extralight">Sign In</p>
            <p>Account</p>
          </div>
        </Link>
        <Link href="/cart" className="flex flex-col items-center">
          <ShoppingCartIcon size={20} className="mb-1 relative" />
          <p>$0.00</p>
          <span className="absolute translate-x-2.5 -translate-y-1 bg-yellow-400 rounded-full text-sm w-3 h-3 text-black border-red-800 border-1"></span>
        </Link>
      </div>
    </header>
  );
}
