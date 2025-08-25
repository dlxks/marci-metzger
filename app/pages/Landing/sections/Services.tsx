const Services = () => {
  return (
    <section className="services w-full bg-slate-700 py-16 px-6">
      <div className="mx-auto max-w-7xl sm:py-4 px-4 lg:px-8 rounded-3xl py-16">
        <h1 className="text-4xl font-bold text-white text-center mt-4">
          Our Services
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 my-16 gap-5">
          {/* COLUMN-1 */}
          <div className="bg-reachout bg-slate-800 py-12 px-10 sm:px-24 rounded-3xl">
            <h2 className="text-lg font-normal text-white tracking-widest mb-5 text-center sm:text-start">
              We're Just a Message Away!
            </h2>
            <h3 className="text-4xl sm:text-65xl font-bold text-white leading-snug mb-5 text-center sm:text-start">
              Real Estate <span className="text-gray-300"> Done Right</span>
            </h3>
            <p className="text-offwhite pt-2 mb-5 text-center text-white sm:text-start tracking-wide">
              Nervous about your property adventure? Don’t be. Whether you're
              getting ready to buy or sell your residence, looking at investment
              properties, or just curious about the markets, our team ensures
              you get the best experience possible!
            </p>
            <div className="text-center sm:text-start">
              <button className="text-xl py-5 px-14 mt-5 font-semibold text-white rounded-full bg-blue border border-white hover:bg-slate-100 hover:text-slate-700 transition-colors duration-300 cursor-pointer">
                Get Started
              </button>
            </div>
          </div>

          {/* COLUMN-2 */}
          <div className="bg-choose bg-slate-200 py-12 px-10 sm:px-24 rounded-3xl">
            <h2 className="text-lg font-normal text-blue tracking-widest mb-5 text-center sm:text-start">
              What are You Looking For?
            </h2>
            <h3 className="text-4xl sm:text-65xl font-bold text-black leading-snug mb-5 text-center sm:text-start">
              <span className="text-slate-500">Commercial</span> & Residential
            </h3>
            <p className="bluish pt-2 mb-5 text-center sm:text-start tracking-wide">
              Large or small, condo or mansion, we can find it and get at the
              price that's right. Fixer-uppers? Luxury? We can help with all of
              it! We live, work, and play in this community. Happy to help you
              find where to put you hard-earned dollars.
            </p>
            <div className="text-center sm:text-start">
              <button className="text-xl py-5 px-14 mt-5 font-semibold text-slate-900 rounded-full bg-blue border border-slate-900 hover:bg-slate-900 hover:text-white transition-colors duration-150 cursor-pointer">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
