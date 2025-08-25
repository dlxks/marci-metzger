const SearchListings = () => {
  return (
    <section className="search-listing relative w-full bg-slate-700 py-16 px-6">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="text-center">
          <h3 className="text-lg font-normal tracking-widest text-white">
            Find Your Dream Home
          </h3>
          <h2 className="text-4xl sm:text-6xl font-bold my-6 leading-10 text-white">
            Unlock Your Next Chapter
          </h2>
        </div>

        <form className="mx-auto">
          <div className="flex flex-col gap-4 items-center px-10 py-10 rounded-xl justify-between bg-white/40 backdrop-blur-md sm:rounded-full">
            {/* First Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div>
                <label
                  htmlFor="location"
                  className="mb-2 text-md font-medium text-white"
                >
                  Location
                </label>
                <select
                  name="location"
                  id="location"
                  className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                >
                  <option value="">Choose location</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="type"
                  className="mb-2 text-md font-medium text-white"
                >
                  Type
                </label>
                <select
                  name="type"
                  id="type"
                  className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                >
                  <option value="">Choose type</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sort"
                  className="mb-2 text-md font-medium text-white"
                >
                  Sort by
                </label>
                <select
                  name="sort"
                  id="sort"
                  className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                >
                  <option value="">Sort by</option>
                  <option value="">Newest</option>
                  <option value="">Oldest</option>
                  <option value="">Least Expensive to Most</option>
                  <option value="">Most Expensive to Least</option>
                  <option value="">Bedroom (Low to High)</option>
                  <option value="">Bedroom (High to Low)</option>
                  <option value="">Bathrooms (Low to High)</option>
                  <option value="">Bathrooms (High to Low)</option>
                </select>
              </div>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {/* Bedrooms and Baths */}
              <div className="grid grid-cols-2 gap-4 w-full">
                {/* 1st */}
                <div>
                  <label
                    htmlFor="bedrooms"
                    className="mb-2 text-md font-medium text-white"
                  >
                    Bedrooms
                  </label>
                  <select
                    name="bedrooms"
                    id="bedrooms"
                    className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                  >
                    <option value="">Any number</option>
                    <option value="">Studio</option>
                    <option value="">Any number</option>
                    <option value="">1+</option>
                    <option value="">2+</option>
                    <option value="">3+</option>
                    <option value="">4+</option>
                    <option value="">5+</option>
                    <option value="">6+</option>
                  </select>
                </div>
                {/* 2nd */}
                <div>
                  <label
                    htmlFor="baths"
                    className="mb-2 text-md font-medium text-white"
                  >
                    Baths
                  </label>
                  <select
                    name="baths"
                    id="baths"
                    className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                  >
                    <option value="">Any number</option>
                    <option value="">1+</option>
                    <option value="">2+</option>
                    <option value="">3+</option>
                    <option value="">4+</option>
                    <option value="">5+</option>
                    <option value="">6+</option>
                  </select>
                </div>
              </div>

              {/* Price */}
              <div className="grid grid-cols-2 gap-4 w-full">
                {/* 1st */}
                <div>
                  <label
                    htmlFor="min-price"
                    className="mb-2 text-md font-medium text-white"
                  >
                    Min Price
                  </label>
                  <input
                    type="number"
                    name="min-price"
                    id="min-price"
                    placeholder="00.00"
                    className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                  />
                </div>
                {/* 2nd */}
                <div>
                  <label
                    htmlFor="max-price"
                    className="mb-2 text-md font-medium text-white"
                  >
                    Max Price
                  </label>
                  <input
                    type="number"
                    name="max-price"
                    id="max-price"
                    placeholder="00.00"
                    className="w-full border-0 rounded-md p-4 bg-white text-slate-700 focus:outline-2 focus:outline-gray-300"
                  />
                </div>
              </div>

              {/* Search */}
              <div className="flex items-baseline">
                <button className="w-full mt-4 lg:mt-0 border-0 rounded-full place-self-end bg-slate-700  text-white text-xl py-4 hover:bg-slate-500/80 transition-colors duration-150 ease-in cursor-pointer">
                  Search
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SearchListings;
