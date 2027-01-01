import StatusBadge from "./StatusBadge";

const ApplicationCard = ({ application }) => {
  return (
    <article className="rounded-2xl border border-[#23262e] bg-[#16181d] p-5 shadow-sm transition-colors hover:bg-[#1a1d23]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-gray-100">
            {application.company}
          </h3>
          <p className="mt-1 text-sm text-gray-400">{application.role}</p>
        </div>

        <StatusBadge status={application.status} />
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-gray-500">Location</span>
          <span className="font-medium text-gray-300">
            {application.location}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-gray-500">Applied On</span>
          <span className="font-medium text-gray-300">
            {application.date}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-gray-500">Stage</span>
          <span className="font-medium text-gray-300">
            {application.stage}
          </span>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          className="flex-1 rounded-xl border border-[#23262e] px-4 py-2.5 text-sm font-semibold text-gray-300 transition-colors hover:bg-[#20232a]"
        >
          View
        </button>

        <button
          type="button"
          className="flex-1 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
        >
          Edit
        </button>
      </div>
    </article>
  );
};

export default ApplicationCard;
