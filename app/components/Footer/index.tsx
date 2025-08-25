import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import Link from "next/link";

// MIDDLE LINKS DATA
interface ProductType {
  id: number;
  section: string;
  link: string[];
}

const navigation = [
  { name: "Home", href: "/", current: true },
  { name: "Listings", href: "/", current: false },
  { name: "Let's Move", href: "/", current: false },
  { name: "About Us", href: "/", current: false },
];

const Footer = () => {
  return (
    <footer className="bg-slate-700 -mt-90">
      <div className="mx-auto pt-82 pb-16 px-4 sm:px-6 max-w-7xl md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* First Column */}
          <div className="col-span-5">
            <h5 className="text-white text-4xl">Marci Metzger Homes</h5>

            <div className="mt-8">
              <h5 className="font-black text-xl mb-4 text-slate-50">
                Find Us On Social Media!
              </h5>
              <div className="flex gap-5">
                <Link
                  href="https://www.facebook.com/MarciHomes/"
                  className="text-white text-3xl"
                >
                  <Icon icon="mdi:facebook" />
                </Link>
                <Link
                  href="https://www.instagram.com/marciandlauren_nvrealtors/"
                  className="text-white text-3xl"
                >
                  <Icon icon="mdi:instagram" />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/marci-metzger-30642496/"
                  className="text-white text-3xl"
                >
                  <Icon icon="mdi:linkedin" />
                </Link>
                <Link
                  href="https://www.yelp.com/biz/marci-metzger-the-ridge-realty-pahrump"
                  className="text-white text-3xl"
                >
                  <Icon icon="fa7-brands:yelp" />
                </Link>
              </div>
            </div>
          </div>

          {/* Second Column */}
          <div className="col-span-2">
            <h3 className="karla text-xl text-slate-200 mb-2 font-black">
              Links
            </h3>
            <ul>
              {navigation.map((item) => (
                <li
                  key={item.name}
                  className="text-md mb-1 text-white hover:text-slate-400"
                >
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Third Column */}
          <div className="col-span-5">
            <div>
              <h5 className="font-black text-xl mb-4 text-slate-50">
                Contact Us!
              </h5>
              <ul className="text-slate-50 text-md">
                <li className="flex items-center space-x-2 mb-2">
                  <Icon icon="bi:pin-map-fill" />
                  <span>
                    3190 HW-160, Suite F, Pahrump, Nevada 89048, United States
                  </span>
                </li>
                <li className="flex items-center space-x-2 mb-2">
                  <Icon icon="bi:telephone-fill" /> <span>(206) 919-6886</span>
                </li>
                <li className="flex items-center space-x-2 mb-2">
                  <Icon icon="bi:whatsapp" />
                  <span>+1 425-941-2560</span>
                </li>
                <li className="flex items-center space-x-2 mb-2">
                  <Icon icon="bi:link-45deg" />{" "}
                  <Link href="https://marcimetzger.com/">
                    Marci Metzger Website
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* All Rights Reserved */}
        <div className="w-full text-center text-charcoal-500 mt-4">
          <div className="border border-slate-50"></div>
          <p className=" text-olive-700 mt-4 text-md text-white">
            <strong>Marci Metzger Homes</strong> &copy;{" "}
            {new Date().getFullYear()} - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
