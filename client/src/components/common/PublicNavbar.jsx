import { Link } from "react-router-dom";
import Logo from "./Logo";
import useAuth from "../../hooks/useAuth";

const PublicNavbar = () => {
  const { isAuthenticated, loading } = useAuth();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#1a1d23]/90 border-b border-[#2a2d35]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={isAuthenticated ? "/dashboard" : "/"}><Logo size={30} textClass="text-gray-100" /></Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {!loading && (
            isAuthenticated ? (
              <Link
                to="/dashboard"
                className="text-sm font-semibold px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30 transition-all"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Log in</Link>
                <Link to="/register" className="text-sm font-semibold px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30 transition-all">Get Started</Link>
              </>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
