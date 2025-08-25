import { Icon } from "@iconify/react/dist/iconify.js";
import classNames from "classnames";
import Link from "next/link";
import { ReactNode } from "react";

interface DrawerProps {
  children: ReactNode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Drawer = ({ children, isOpen, setIsOpen }: DrawerProps) => {
  return (
    <main
      className={classNames(
        "fixed overflow-hidden z-10 bg-gray-900/20 inset-0 transform ease-in-out",
        isOpen
          ? "transition-opacity opacity-100 duration-300 translate-x-0"
          : "transition-all delay-500 opacity-0 -translate-x-full"
      )}
    >
      <section
        className={classNames(
          "w-[340px] max-w-lg left-0 absolute bg-white h-full shadow-xl delay-500 duration-300 ease-in-out transition-all transform",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <article className="relative w-340px max-w-lg pb-10 flex flex-col space-y-6 h-full">
          <header className="px-4 py-4 flex items-center justify-between">
            <div className="flex flex-shrink-0 items-center">
              <Link href="/" className="text-xl text-black font-medium">
                <h1>Marci Metzger Homes</h1>
              </Link>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
              }}
            >
              <Icon
                icon="ic:round-close"
                aria-label="Close button for drawer"
                className="text-3xl text-stone-500 cursor-pointer"
              />
            </button>
          </header>
          <div
            onClick={() => {
              setIsOpen(false);
            }}
          >
            {children}
          </div>
        </article>
      </section>
      <section
        className="w-screen h-full cursor-pointer"
        onClick={() => {
          setIsOpen(false);
        }}
      ></section>
    </main>
  );
};

export default Drawer;
