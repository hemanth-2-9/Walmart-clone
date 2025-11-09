"use client";

import { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Grid2x2,
  Heart,
  LayoutGrid,
  ShoppingCart,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";

function Header() {

  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.input.value;
    router.push(`/search?q=${input}`);
  };

  return (
    <header className="flex flex-col md:flex-row bg-[#0171DC] items-center px-10 py-7 space-x-5">
      <Link href="/" className="mb-5 md:mb-0">
        <Image
          src={"https://i.imgur.com/5V4wehM.png"}
          alt="Logo"
          width={150}
          height={150}
        />{" "}
      </Link>
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-white rounded-full w-full flex-1 "
      >
        <input
          type="text"
          name="input"
          placeholder="Search Everything...."
          className="flex-1 px-4 rounded-l-full outline-none placeholder:text-sm text-black"
          //className="w-full rounded-full bg-transparent px-4 py-2 text-sm outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          title="search"
          //className="px-2 w-10 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition"
        >
          <Search className="rounded-full h-10 w-10 px-2 cursor-pointer bg-yellow-400 " />
        </button>
      </form>
      <div className="flex space-x-5 mt-5 md:mt-0">
        <Link
          href="/"
          className="hidden xl:flex text-white font-bold items-center space-x-2 text-sm"
        >
          <Grid2x2 size={20} />
          <p>Departments</p>
        </Link>

        <Link
          href="/"
          className="hidden xl:flex text-white font-bold items-center space-x-2 text-sm"
        >
          <LayoutGrid size={20} />
          <p>Services</p>
        </Link>

        <Link
          href="/"
          className="hidden xl:flex text-white font-bold items-center space-x-2 text-sm"
        >
          <Heart size={20} />
          <div>
            <p className="text-xs font-extralight">Reorder</p>
            <p>My Items</p>
          </div>
        </Link>

        <Link
          href="/"
          className="hidden xl:flex text-white font-bold items-center space-x-2 text-sm"
        >
          <User size={20} />
          <div>
            <p className="text-xs font-extralight">Sign In</p>
            <p>Account</p>
          </div>
        </Link>

        <Link
          href="/basket"
          className="hidden xl:flex text-white font-bold items-center space-x-2 text-sm"
        >
          <ShoppingCart size={20} />
          <div>
            <p className="text-xs font-extralight">No Items</p>
            <p>$0.00</p>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Header;
