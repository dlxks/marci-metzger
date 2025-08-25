import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";

const About = () => {
  return (
    <section className="relative mt-80 bg-slate-700 px-6">
      <div className="mx-auto max-w-7xl px-4 py-2 lg:px-8 justify-start">
        <div className="grid grid-cols-1 md:grid-cols-2 my-16 lg:justify-items-start">
          {/* COLUMN-1 */}
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/assets/marci.png"
              alt="man-icon"
              width={350}
              height={350}
              className="rounded-4xl inset-1 shadow-md shadow-black/90"
            />
          </div>

          {/* COLUMN-2 */}
          <div className="relative flex flex-col p-4 gap-4 justify-center items-center lg:items-start text-center lg:text-left">
            <Icon
              icon="gridicons:quote"
              className="absolute hidden lg:block w-24 h-24 opacity-50 text-slate-100 -top-1 -left-10"
            />
            <h2 className="mb-3 text-4xl font-extrabold text-slate-100 tracking-wide">
              Realtor for nearly 3 decades
            </h2>
            <p className="mb-3 text-white tracking-wide">
              Quis ipsum suspendisse ultrices gravida risus commodo viverra
              maecenas accumsan lacus vel facilisis
            </p>
            <p className="inline-flex text-2xl text-slate-100 font-medium tracking-widest">
              Marci Metzger, 206-919-6886
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
