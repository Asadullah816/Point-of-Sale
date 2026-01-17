function Header() {
  return (
    <div className="flex justify-between items-center p-4 px-8 bg-white mb-5 mt-3 rounded-md shadow-md">
      <div className="">
        <form action="">
          <div className="flex items-center w-full gap-2">
            <i className="las la-search text-gray-500"></i>
            <input
              type="search"
              placeholder="Search here..."
              className="focus:border-0 focus:outline-0 focus:border-b border-[var(--primary-color)] w-full"
            />
          </div>
        </form>
      </div>

      <div className="flex justify-center items-center gap-4">
        <img
          src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
          alt="profile image"
          className="w-10 h-10 rounded-full object-cover object-center"
        />
        <span>John Doe</span>
        <i className="las la-dots text-2xl cursor-pointer"></i>
      </div>
    </div>
  );
}
export default Header;
