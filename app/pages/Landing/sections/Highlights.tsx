import Image from "next/image";

const Highlights = () => {
  return (
    <section className="py-16 px-6">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="w-full flex flex-col justify-center items-center">
          <h2 className="text-4xl">GET IT SOLD</h2>
          <p className="text-xl py-4">
            From Listed to SOLD — The Results Speak for Themselves
          </p>
        </div>

        <div className="flex flex-wrap gap-4 lg:gap-0 justify-between items-stretch mt-8">
          {/* Item */}
          <div className="relative group overflow-hidden mx-auto max-w-sm shadow-md shadow-black/20 rounded-t-xl hover:scale-105 transition-all duration-300">
            <a href="#">
              <Image
                src="/assets/img1.png"
                alt="Image 1"
                height={1080}
                width={1080}
                className="rounded-t-lg shadow-sm/20 shadow-black/80"
              />
            </a>
            <div className="p-5 flex flex-col flex-grow">
              <p className="mb-4 text-3xl tracking-tight text-gray-900">
                Top Residential Sales Last 5 Years
              </p>
              <p className="mb-3 font-normal text-gray-700 flex-grow">
                We helped nearly 90 clients in 2021, and closed 28.5 million in
                sales! Our team works hard everyday to grow and learn, so that
                we may continue to excel in our market. Our clients deserve our
                best, & we want to make sure our best is better every year.
              </p>
            </div>
          </div>

          {/* Item */}
          <div className="relative group overflow-hidden mx-auto max-w-sm shadow-md shadow-black/20 rounded-t-xl hover:scale-105 transition-all duration-300">
            <a href="#">
              <Image
                src="/assets/img2.png"
                alt="Image 2"
                height={1080}
                width={1080}
                className="rounded-t-lg shadow-sm/20 shadow-black/80"
              />
            </a>
            <div className="p-5 flex flex-col flex-grow">
              <p className="mb-4 text-3xl tracking-tight text-gray-900">
                Don't Just List it...
              </p>
              <p className="mb-3 font-normal text-gray-700 flex-grow">
                Get it SOLD! We exhaust every avenue to ensure our listings are
                at the fingertips of every possible buyer, getting you top
                dollar for your home.
              </p>
            </div>
          </div>

          {/* Item */}
          <div className="relative group overflow-hidden mx-auto max-w-sm shadow-md shadow-black/20 rounded-t-xl hover:scale-105 transition-all duration-300">
            <a href="#">
              <Image
                src="/assets/img3.png"
                alt="Image 3"
                height={1080}
                width={1080}
                className="rounded-t-lg shadow-sm/20 shadow-black/80"
              />
            </a>
            <div className="p-5 flex flex-col flex-grow">
              <p className="mb-4 text-3xl tracking-tight text-gray-900">
                Guide to Buyers
              </p>
              <p className="mb-3 font-normal text-gray-700 flex-grow">
                Nobody knows the market like we do. Enjoy having a pro at your
                service. Market analysis, upgrades lists, contractors on speed
                dial, & more!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
