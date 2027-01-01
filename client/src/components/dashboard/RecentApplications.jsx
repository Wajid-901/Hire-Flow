import { useNavigate } from "react-router-dom";
import { BsArrowRight, BsGeoAlt, BsCalendarEvent, BsInboxFill } from "react-icons/bs";

// Keys match the backend enum exactly (capital-first)
const statusStyles = {
  Applied: {
    bg: "bg-teal-600/10", text: "text-teal-500", border: "border-teal-500/20", dot: "bg-teal-500",
  },
  Interview: {
    bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20", dot: "bg-amber-400",
  },
  Offer: {
    bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", dot: "bg-emerald-400",
  },
  Rejected: {
    bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", dot: "bg-red-400",
  },
};

const fallback = {
  bg: "bg-zinc-800", text: "text-zinc-400", border: "border-[#23262e]", dot: "bg-gray-500",
};

const RecentApplications = ({ applications = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-[#23262e] bg-[#16181d] p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-100">Recent Applications</h2>
          <p className="mt-0.5 text-sm text-gray-400">Latest updates from your job search</p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/dashboard/applications")}
          className="flex items-center gap-2 rounded-xl border border-[#23262e] px-4 py-2 text-sm font-medium text-gray-400 transition-all hover:bg-[#20232a] hover:text-gray-100"
        >
          View all <BsArrowRight />
        </button>
      </div>

      <div className="space-y-2">
        {applications.length > 0 ? (
          applications.map((item) => {
            const style = statusStyles[item.status] || fallback;
            return (
              <div
                key={item.id}
                onClick={() => navigate("/dashboard/applications")}
                className="group rounded-xl border border-[#23262e] bg-[#0f1115] p-4 transition-colors hover:bg-[#1a1d23] cursor-pointer"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {/* Company initial avatar */}
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-teal-600/10 border border-teal-500/20 text-teal-500 font-bold text-[13px] shrink-0">
                      {item.company?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-semibold text-gray-100 truncate group-hover:text-teal-400 transition-colors">
                        {item.company}
                      </h3>
                      <p className="text-[13px] text-gray-400 truncate">{item.role}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <BsGeoAlt className="shrink-0" />
                          {item.location}
                        </span>
                        <span>&middot;</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border whitespace-nowrap ${style.bg} ${style.text} ${style.border}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                      {item.status}
                    </span>
                    {item.interviewDate && (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                        <BsCalendarEvent /> {new Date(item.interviewDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-[#23262e] bg-[#0f1115] px-4 py-12 text-center">
            <BsInboxFill className="text-4xl text-gray-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-100 mb-1">No applications yet</p>
            <p className="text-xs text-gray-400">Start tracking your job applications here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentApplications;
