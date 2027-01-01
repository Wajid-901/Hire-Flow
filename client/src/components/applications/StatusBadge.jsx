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

const StatusBadge = ({ status = "Applied" }) => {
  const style = statusStyles[status] || fallback;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${style.bg} ${style.text} ${style.border}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
};

export default StatusBadge;
