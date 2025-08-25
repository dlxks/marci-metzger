"use client";

import React from "react";
import { Icon } from "@iconify/react";
import Accordion from "@/app/components/Accordion";
import Image from "next/image";
import Link from "next/link";

const officeHoursList = [
  { day: "Monday", hours: "8:00 AM - 7:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 7:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 7:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 7:00 PM" },
  { day: "Friday", hours: "8:00 AM - 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM - 7:00 PM" },
  { day: "Sunday", hours: "8:00 AM - 7:00 PM" },
];

const ContactForm = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { weekday: "long" };
  const todayName = today.toLocaleDateString("en-US", options);

  // Find if today's day exists in the list
  const todayHours = officeHoursList.find(
    (item) => item.day === todayName && item.hours !== "Closed"
  );

  const officeHours = [
    {
      title: (
        <span className="text-white mb-2">
          {todayHours ? (
            <p className="text-white">
              <strong className="mr-4">Open today: </strong>
              {todayHours.hours}
            </p>
          ) : (
            <p className="text-red-500">Closed today</p>
          )}
        </span>
      ),
      content: (
        <ul className="ml-4 mb-8">
          {officeHoursList.map((item) => (
            <li
              key={item.day}
              className={
                item.day === todayName
                  ? "font-bold text-lg text-white"
                  : "text-slate-400"
              }
            >
              {item.day + " | " + item.hours}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section className="relative py-32 px-6">
      <Image
        width={1200}
        height={1200}
        src="/assets/land3.png"
        alt="bg-img"
        className="absolute -z-50 inset-0 w-[3/4] h-[1080px] rounded-br-full object-cover object-center"
      />

      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6">
        <div className="px-4 lg:px-8 py-16 bg-white/70 backdrop-blur-sm rounded-3xl shadow-md shadow-slate-700/30">
          {/* Header */}
          <div className="container mx-auto text-center mb-8">
            <h1 className="text-4xl text-blue-gray-900 mb-4">
              Get in Touch Today
            </h1>
            <p className="mx-auto w-full lg:w-5/12 text-gray-500">
              Ready to find your dream home? Reach out through the form, and
              let's make your next move a smooth one.
            </p>
          </div>

          {/* Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-10 p-6">
            {/* Left column - Contact info */}
            <div className="bg-gray-700 rounded-2xl shadow-sm shadow-slate-700/30 py-8 px-8 md:px-16 flex flex-col justify-center">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Contact Information
                </h2>
                <p className="text-gray-400 mb-4">
                  Appointments outside office hours available upon request. Just
                  call!
                </p>

                <div className="flex items-center gap-5 mb-2">
                  <Icon icon="mdi:phone" className="h-6 w-6 text-white" />
                  <span className="text-white font-semibold">
                    (206) 919-6886
                  </span>
                </div>

                <div className="flex items-center gap-5 mb-2 ">
                  <Icon icon="mdi:location" className="h-6 w-6 text-white" />
                  <span className="text-white font-semibold">
                    3190 HW-160, Suite F, Pahrump, Nevada 89048, United States
                  </span>
                </div>
              </div>

              {/* Other information */}
              <div className="mb-8">
                <div className="flex items-center gap-5 ">
                  <h5 className="text-white text-xl">Office Hours</h5>
                </div>

                <div>
                  <Accordion items={officeHours} />
                </div>
              </div>

              {/* Social icons */}
              <div className="flex gap-5">
                <Link
                  href="https://www.facebook.com/MarciHomes/"
                  className="text-white text-4xl"
                >
                  <Icon icon="mdi:facebook" />
                </Link>
                <Link
                  href="https://www.instagram.com/marciandlauren_nvrealtors/"
                  className="text-white text-4xl"
                >
                  <Icon icon="mdi:instagram" />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/marci-metzger-30642496/"
                  className="text-white text-4xl"
                >
                  <Icon icon="mdi:linkedin" />
                </Link>
                <Link
                  href="https://www.yelp.com/biz/marci-metzger-the-ridge-realty-pahrump"
                  className="text-white text-4xl"
                >
                  <Icon icon="fa7-brands:yelp" />
                </Link>
              </div>
            </div>

            {/* Right column - Form */}
            <div className="py-8 px-5 md:px-10">
              <form>
                {/* Name fields */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-400"
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-400 mb-8"
                />

                {/* Message */}
                <textarea
                  placeholder="Your Message"
                  className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-400 mb-8"
                  rows={5}
                ></textarea>

                {/* Submit button */}
                <div className="w-full flex justify-end">
                  <button
                    type="submit"
                    className="w-full md:w-auto bg-slate-700 text-white px-8 py-4 rounded-full hover:bg-slate-500 transition cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
