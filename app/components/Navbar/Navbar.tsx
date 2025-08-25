import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@iconify/react";
import Drawer from "./Drawer";
import DrawerData from "./DrawerData";

interface NavigationItem {
  name: string;
  href: string;
  current: boolean;
}

interface NavbarProps {
  isShrunk?: boolean;
}

const navigation: NavigationItem[] = [
  { name: "Home", href: "/", current: true },
  { name: "Listings", href: "/", current: false },
  { name: "Let's Move", href: "/", current: false },
  { name: "About Us", href: "/", current: false },
];

const Navbar: React.FC<NavbarProps> = ({ isShrunk }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
      <div
        className={`mx-auto max-w-7xl px-3 md:px-4 lg:px-8 transition-all duration-300 ${
          isShrunk ? "py-2" : "py-4"
        }`}
      >
        <div className="relative flex h-12 sm:h-20 items-center">
          <div className="flex flex-1 items-center sm:justify-between">
            {/* Logo Area */}
            <div className="flex flex-shrink-0 items-center">
              <Link
                href="/"
                className="text-2xl sm:text-4xl font-semibold text-black"
              >
                <Image
                  src="/assets/logo.png"
                  alt="MARCI METZGER"
                  width={130}
                  height={55}
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>

            {/* Links Area */}
            <div className="hidden lg:flex items-center">
              <div className="flex justify-end space-x-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={classNames(
                      "relative block transition-all duration-150 font-bold px-2 py-1",
                      item.current
                        ? "text-slate-900 rounded-sm border-b-2 border-b-slate-900"
                        : "text-slate-900 rounded-sm hover:text-slate-700 hover:border-b-2 hover:border-b-slate-700 cursor-pointer",

                      isShrunk ? "text-md" : "text-lg"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Offcanvas menu button */}
          <div className="block lg:hidden">
            <button
              className="block h-6 w-6 text-xl text-slate-700 cursor-pointer"
              aria-hidden="true"
              onClick={() => setIsOpen(true)}
            >
              <Icon icon="fa7-solid:bars" />
            </button>
          </div>

          {/* Drawer */}
          <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
            <DrawerData />
          </Drawer>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
