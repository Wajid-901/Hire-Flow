import { useState } from "react";
import { BsBell, BsSearch, BsGearFill, BsList } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import MobileSidebar from "./MobileSidebar";

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;

    navigate(`/dashboard/applications?search=${encodeURIComponent(q)}`);
    setIsMobileSearchOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#23262e] bg-[#0f1115]/80 backdrop-blur-xl px-4 sm:px-8">
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="lg:hidden rounded-xl p-2 text-gray-400 hover:bg-[#20232a] hover:text-gray-100 transition-colors"
        >
          <BsList className="text-2xl" />
        </button>

        <div className="flex-1 max-w-2xl hidden sm:block">
          <form
            onSubmit={handleSearch}
            className="relative"
          >
            <BsSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search applications, companies, or roles..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full pl-11 pr-4 py-2 rounded-xl bg-[#16181d] border border-[#23262e] text-gray-100 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            />
          </form>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 ml-4 sm:ml-6">
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen((v) => !v)}
            className="sm:hidden rounded-xl p-2 text-gray-400 hover:text-white hover:bg-[#20232a] transition-colors"
            aria-label="Search applications"
          >
            <BsSearch className="text-xl" />
          </button>

          <button
            type="button"
            className="relative rounded-xl p-2 transition-colors text-gray-400 hover:bg-[#20232a] hover:text-gray-100"
            aria-label="Notifications"
          >
            <BsBell className="text-lg" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-400 rounded-full ring-2 ring-[#0f1115]"></span>
          </button>

          <Link
            to="/dashboard/settings"
            className="hidden sm:block rounded-xl p-2 transition-colors text-gray-400 hover:bg-[#20232a] hover:text-gray-100"
            aria-label="Settings"
          >
            <BsGearFill className="text-lg" />
          </Link>

          <div className="hidden sm:block w-px h-6 bg-[#23262e]"></div>

          <Link
            to="/dashboard/profile"
            className="flex items-center gap-3 rounded-xl p-1.5 pr-3 sm:pr-4 transition-colors hover:bg-[#20232a] group"
          >
            <div className="relative">
              <div className="flex h-8 w-8 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                {userInitial}
              </div>
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-[#0f1115]"></div>
            </div>

            <div className="leading-tight hidden sm:block">
              <p className="font-semibold text-gray-100 text-sm group-hover:text-teal-400 transition-colors">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-gray-400">View profile</p>
            </div>
          </Link>
        </div>
      </header>

      {isMobileSearchOpen && (
        <div className="sm:hidden border-b border-[#23262e] bg-[#0f1115]/95 px-4 py-3 backdrop-blur-xl">
          <form onSubmit={handleSearch} className="relative">
            <BsSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search applications..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#16181d] border border-[#23262e] text-gray-100 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              autoFocus
            />
          </form>
        </div>
      )}

      <MobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
    </>
  );
};

export default Header;
