import { BsEye, BsPencil, BsTrash, BsGeoAlt, BsCalendarEvent, BsFlagFill, BsInboxFill } from "react-icons/bs";
import StatusBadge from "./StatusBadge";

const priorityColor = {
  High:   "text-red-700 bg-red-100 border-red-200",
  Medium: "text-amber-700 text-amber-400 bg-amber-100 border-amber-200",
  Low:    "text-emerald-700 bg-emerald-100 border-emerald-200",
};

const ApplicationTable = ({
  applications = [],
  onEdit,
  onDelete,
  selectedApplications = [],
  onSelectionChange,
}) => {
  const handleSelectAll = (e) => {
    onSelectionChange(e.target.checked ? applications.map((a) => a._id) : []);
  };

  const handleSelectOne = (id) => {
    onSelectionChange(
      selectedApplications.includes(id)
        ? selectedApplications.filter((x) => x !== id)
        : [...selectedApplications, id]
    );
  };

  const isAllSelected =
    applications.length > 0 && selectedApplications.length === applications.length;

  if (applications.length === 0) {
    return (
      <div className="rounded-2xl border border-[#2a2d35] bg-[#16181d] shadow-sm overflow-hidden">
        <div className="px-6 py-20 text-center">
          <BsInboxFill className="text-5xl text-gray-300 mx-auto mb-4" />
          <p className="font-medium text-gray-100">No applications found</p>
          <p className="text-sm text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* MOBILE: card list (hidden on sm+) */}
      <div className="sm:hidden space-y-3">
        {/* Select-all bar */}
        {onSelectionChange && applications.length > 0 && (
          <div className="flex items-center gap-3 px-1">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={handleSelectAll}
              className="w-4 h-4 rounded border-zinc-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-0"
            />
            <span className="text-xs text-gray-400">
              {selectedApplications.length > 0
                ? `${selectedApplications.length} selected`
                : "Select all"}
            </span>
          </div>
        )}

        {applications.map((app) => (
          <div
            key={app._id}
            className={`rounded-2xl border bg-[#16181d] p-4 shadow-sm transition-colors
              ${selectedApplications.includes(app._id) ? "border-teal-500 bg-teal-900/10 bg-teal-600/5" : "border-[#2a2d35]"}`}
          >
            {/* Top row: checkbox + company + status */}
            <div className="flex items-start gap-3 mb-3">
              {onSelectionChange && (
                <input
                  type="checkbox"
                  checked={selectedApplications.includes(app._id)}
                  onChange={() => handleSelectOne(app._id)}
                  className="w-4 h-4 rounded border-zinc-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-0 mt-0.5 shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#20232a] flex items-center justify-center text-sm font-bold text-gray-300 shrink-0">
                      {app.companyName?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-100 text-sm truncate">{app.companyName}</p>
                      <p className="text-xs text-gray-400 truncate">{app.jobRole}</p>
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              </div>
            </div>

            {/* Meta row: location - date - priority */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-3 pl-7">
              {app.location && (
                <span className="flex items-center gap-1">
                  <BsGeoAlt className="shrink-0" />
                  {app.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <BsCalendarEvent className="shrink-0" />
                {new Date(app.appliedDate || app.createdAt).toLocaleDateString("en-US", {
                  month: "short", day: "numeric", year: "numeric",
                })}
              </span>
              {app.priority && (
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium ${priorityColor[app.priority] || priorityColor.Medium}`}>
                  <BsFlagFill className="text-[9px]" />
                  {app.priority}
                </span>
              )}
              {app.interviewDate && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium text-purple-700 bg-purple-100 border-purple-200">
                  <BsCalendarEvent className="text-[10px]"/> {new Date(app.interviewDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} {new Date(app.interviewDate).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                </span>
              )}
            </div>

            {/* Actions row */}
            <div className="flex items-center gap-2 pl-7">
              <button
                type="button"
                onClick={() => onEdit && onEdit(app)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#20232a] border border-transparent text-gray-300 text-xs font-semibold hover:bg-gray-200 transition-all"
              >
                <BsPencil />
                Edit
              </button>
              {app.jobLink && (
                <button
                  type="button"
                  onClick={() => window.open(app.jobLink, "_blank")}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#20232a] border border-transparent text-gray-300 text-xs font-semibold hover:bg-gray-200 transition-all"
                >
                  <BsEye />
                  View
                </button>
              )}
              <button
                type="button"
                onClick={() => onDelete && onDelete(app._id)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-100 transition-all"
              >
                <BsTrash />
              </button>
            </div>
          </div>
        ))}

        {/* Footer count */}
        <p className="text-xs text-gray-500 text-center pt-1">
          {applications.length} application{applications.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* DESKTOP: full table (hidden on mobile) */}
      <div className="hidden sm:block rounded-2xl border border-[#2a2d35] bg-[#16181d] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-[#2a2d35] bg-[#0f1115]">
                <th className="px-5 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-zinc-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-0"
                  />
                </th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Company</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Role</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 hidden md:table-cell">Location</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 hidden lg:table-cell">Applied</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 hidden lg:table-cell">Priority</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Status</th>
                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr
                  key={app._id}
                  className={`group transition-colors hover:bg-[#20232a] ${
                    selectedApplications.includes(app._id) ? "bg-teal-500/5" : ""
                  }`}
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selectedApplications.includes(app._id)}
                      onChange={() => handleSelectOne(app._id)}
                      className="w-4 h-4 rounded border-zinc-600 text-teal-500 focus:ring-teal-500 focus:ring-offset-0"
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#20232a] text-base shrink-0 font-bold text-gray-300">
                        {app.companyName?.charAt(0)?.toUpperCase() || "?"}
                      </div>
                      <span className="font-semibold text-gray-100 truncate max-w-[140px]">{app.companyName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-100 truncate max-w-[160px]">{app.jobRole}</p>
                    {app.workType && <p className="text-xs text-gray-400 mt-0.5">{app.workType}</p>}
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-gray-400">
                      <BsGeoAlt className="text-gray-500 shrink-0" />
                      <span className="truncate max-w-[120px]">{app.location || "—"}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <div className="flex items-center gap-1.5 text-sm text-gray-400">
                      <BsCalendarEvent className="text-gray-500 shrink-0" />
                      {new Date(app.appliedDate || app.createdAt).toLocaleDateString("en-US", {
                        month: "short", day: "numeric", year: "numeric",
                      })}
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    {app.priority && (
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${priorityColor[app.priority] || priorityColor.Medium}`}>
                        <BsFlagFill className="text-[10px]" />
                        {app.priority}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col items-start gap-1">
                      <StatusBadge status={app.status} />
                      {app.interviewDate && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-purple-700 bg-purple-100 border border-purple-200 whitespace-nowrap">
                          <BsCalendarEvent className="text-[10px]" /> {new Date(app.interviewDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })} {new Date(app.interviewDate).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button type="button" onClick={() => window.open(app.jobLink, "_blank")} disabled={!app.jobLink} title="View listing"
                        className="rounded-lg p-2 text-gray-400 hover:text-gray-100 hover:bg-[#20232a] transition-all disabled:opacity-25 disabled:cursor-not-allowed">
                        <BsEye className="text-base" />
                      </button>
                      <button type="button" onClick={() => onEdit && onEdit(app)} title="Edit"
                        className="rounded-lg p-2 text-gray-400 hover:text-teal-500 hover:text-teal-400 hover:bg-teal-900/10 transition-all">
                        <BsPencil className="text-base" />
                      </button>
                      <button type="button" onClick={() => onDelete && onDelete(app._id)} title="Delete"
                        className="rounded-lg p-2 text-gray-400 hover:text-red-600 hover:text-red-400 hover:bg-red-50 transition-all">
                        <BsTrash className="text-base" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#2a2d35] px-6 py-4 bg-[#0f1115]">
          <p className="text-sm text-gray-400">
            Showing <span className="font-medium text-gray-100">{applications.length}</span>{" "}
            application{applications.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </>
  );
};

export default ApplicationTable;
