import { Link } from "react-router-dom";
import { BsHouseFill, BsGrid, BsArrowLeft } from "react-icons/bs";

const NotFoundPage = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#0f1115] px-6 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px]"></div>
      
      <div className="relative z-10 max-w-2xl text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="inline-block relative">
            <div className="text-[180px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400 leading-none">
              404
            </div>
            <div className="absolute inset-0 text-[180px] font-bold text-gray-900/5 text-white/5 blur-2xl leading-none">
              404
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Oops! Page not found
          </h1>
          
          <p className="text-lg text-gray-400 max-w-lg mx-auto">
            The page you're looking for seems to have wandered off. Let's get you back on track.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="group flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5"
          >
            <BsHouseFill className="text-lg" />
            Back to Home
          </Link>

          <Link
            to="/dashboard"
            className="group flex items-center gap-2 rounded-xl border border-[#2a2d35] hover:bg-[#20232a] px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5"
          >
            <BsGrid className="text-lg" />
            Go to Dashboard
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t border-[#2a2d35]">
          <p className="text-sm text-gray-500">
            Need help? {" "}
            <Link to="/contact" className="text-teal-500 hover:text-teal-400 font-medium transition-colors">
              Contact support
            </Link>
            {" "} or {" "}
            <button onClick={() => window.history.back()} className="text-teal-500 hover:text-teal-400 font-medium transition-colors inline-flex items-center gap-1">
              <BsArrowLeft />
              go back
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
