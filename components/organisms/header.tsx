import React from "react";
import Link from "next/link";
import Image from "next/image";
import { APP_NAME } from "@/lib/constants";
import MenuClient from "@/components/molecules/menu-client";
import SigninOrAvatar from "../molecules/signin-avatar";

const Header = () => {
  return (
    <header className="w-full bg-background-2 sticky top-0 z-50">
      <div className="max-w-[1440px] h-[65] mx-auto px-6 md:px-8 flex items-center justify-between ">
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-3">
            <Image
              priority={true}
              src="/images/image.png"
              width={32}
              height={32}
              alt={`${APP_NAME}LOGO`}
            />
            <h3 className="hidden lg:block">{APP_NAME}</h3>
          </Link>
        </div>
        {/* right side */}
        <div>
          <MenuClient desktopAvatar={<SigninOrAvatar/>}/>
        </div>
      </div>
    </header>
  );
};

export default Header;
