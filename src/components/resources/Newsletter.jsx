

export default function Newsletter() {
  return (
    <div className=" bg-green-950 py-12 px-6 mx-10 my-10 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2  gap-10 p-10 items-center">
        
        {/* Left Side - Text */}
        <div>
          <h2 className="text-[35px] font-bold text-white mb-4">Newsletter</h2>
          <p className="text-gray-200 text-[20px]">
            Sign up to receive the <br /> Comfortmeter Newsletter
          </p>
        </div>

        {/* Right Side - Form */}
        <form className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
          <div className="flex flex-col w-full">
            <label
              htmlFor="email"
              className="text-white font-semibold mb-1 uppercase text-sm"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="Enter your email"
              className="p-4 bg-white border border-gray-300 w-full focus:ring-2 focus:ring-green-600 outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 border-2 border-white text-white mt-6 hover:bg-white hover:text-green-900 transition "
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
