import { NavLink } from "react-router-dom";
import { 
  BsGrid, 
  BsBriefcaseFill, 
  BsBarChartFill, 
  BsCalendar3, 
  BsFileEarmarkText, 
  BsPersonFill, 
  BsGearFill,
  BsBoxArrowRight
} from "react-icons/bs";
import useAuth from "../../hooks/useAuth";
import Logo from "../common/Logo";

const navigationItems = [
  { path: "/dashboard", label: "Dashboard", icon: BsGrid },
  { path: "/dashboard/applications", label: "Applications", icon: BsBriefcaseFill },
  { path: "/dashboard/analytics", label: "Analytics", icon: BsBarChartFill },
  { path: "/dashboard/calendar", label: "Calendar", icon: BsCalendar3 },
  { path: "/dashboard/resume", label: "Resume", icon: BsFileEarmarkText },
  { path: "/dashboard/profile", label: "Profile", icon: BsPersonFill },
  { path: "/dashboard/settings", label: "Settings", icon: BsGearFill },
];

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="hidden lg:flex h-screen w-64 shrink-0 flex-col border-r border-[#23262e] bg-[#0f1115]">
      {/* Logo */}
      <div className="flex items-center border-b border-[#23262e] px-6 py-5">
        <Logo size={34} />
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col p-4 overflow-y-auto">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-4 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white/5 text-white border-l-2 border-teal-500"
                      : "text-gray-400 hover:bg-[#20232a] hover:text-white border-l-2 border-transparent"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`text-base shrink-0 ${isActive ? "text-teal-500" : ""}`} />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="border-t border-[#23262e] p-4">
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-gray-400 transition-all hover:text-red-400"
        >
          <BsBoxArrowRight className="text-base" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
