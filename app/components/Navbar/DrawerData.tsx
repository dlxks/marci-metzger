import classNames from "classnames";
import Link from "next/link";

interface NavigationItemProps {
  name: string;
  href: string;
  current: boolean;
}

const navigation: NavigationItemProps[] = [
  { name: "Home", href: "/", current: true },
  { name: "Listings", href: "/", current: false },
  { name: "Let's Move", href: "/", current: false },
  { name: "About Us", href: "/", current: false },
];

const DrawerData = () => {
  return (
    <div className="rounded-md max-w-sm w-full mx-auto">
      <div className="flex-1 space-y-4 py-1">
        <div className="sm:block">
          <div className="space-y-1 px-5 pt-2 pb-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={classNames(
                  "relative block transition-all duration-300 text-lg mb-2 pb-2",
                  item.current
                    ? "text-slate-900 hover:text-slate-600 after:rounded-2xl after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[70%] after:bg-slate-900"
                    : "text-slate-500 hover:pl-2 hover:text-slate-700 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-slate-700 hover:after:w-[70%] after:transition-all after:duration-300"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawerData;
