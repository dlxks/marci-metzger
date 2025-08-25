import Image from "next/image";

const Hero = () => {
  return (
    <div className="!flex h-[55vh] max-w-7xl mx-auto w-full items-center justify-between px-10">
      <div className="-z-50">
        <Image
          width={1200}
          height={1200}
          src="/assets/land1.png"
          alt="bg-img"
          className="absolute inset-0 ml-auto w-[1080px] h-[780px] rounded-bl-full  object-cover object-center"
        />
      </div>
      <div className="container mx-auto mt-28">
        <div className="grid grid-cols-12 text-center lg:text-left">
          <div className="col-span-full rounded-xl border border-white bg-white/80 py-10 shadow-lg shadow-black/10 backdrop-blur-sm backdrop-saturate-100 xl:col-span-7 lg:text-start px-4 lg:px-16">
            <h1 className="text-5xl lg:text-7xl">Pahrump Realtor</h1>
            <h3 className="text-lg font-medium mt-4">
              Marci Metzger - The Ridge Realty Group{" "}
            </h3>
            <p className="mb-10 mt-6 !text-gray-900">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
              sagittis, risus sit amet viverra imperdiet, lorem est dapibus
              libero, sed vestibulum nibh tortor sit amet leo. Suspendisse
              vehicula, lectus ac luctus tincidunt, metus eros eleifend justo,
              nec varius sem erat nec nibh. Nulla
            </p>

            <div className="flex flex-wrap justify-around items-center">
              <Image
                src="/assets/ridge.png"
                alt="The Ridge Rrealty Group Logo"
                height={80}
                width={80}
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
              <Image
                src="/assets/equal_housing.png"
                alt="Equal Housing Opportunity logo"
                height={80}
                width={80}
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
              <Image
                src="/assets/realtor.png"
                alt="Realtor Logo"
                height={80}
                width={80}
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
              <Image
                src="/assets/pahrump.png"
                alt="Pahrump Valley Logo"
                height={80}
                width={80}
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
