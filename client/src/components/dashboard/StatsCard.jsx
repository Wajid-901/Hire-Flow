import {
  BsBriefcaseFill,
  BsChatDotsFill,
  BsTrophyFill,
  BsXCircleFill,
} from "react-icons/bs";

const toneConfig = {
  blue: {
    dot: "bg-teal-500",
    Icon: BsBriefcaseFill,
  },
  green: {
    dot: "bg-emerald-500",
    Icon: BsChatDotsFill,
  },
  amber: {
    dot: "bg-amber-400",
    Icon: BsTrophyFill,
  },
  rose: {
    dot: "bg-rose-400",
    Icon: BsXCircleFill,
  },
};

const StatsCard = ({ title, value, subtitle, tone = "blue" }) => {
  const cfg = toneConfig[tone] || toneConfig.blue;
  const { Icon } = cfg;

  return (
    <div className="rounded-2xl border border-[#23262e] bg-[#16181d] p-4 sm:p-6 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
            <p className="text-xs sm:text-sm font-medium text-gray-400 leading-tight">{title}</p>
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-1 tabular-nums">
            {value}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 truncate">{subtitle}</p>
        </div>

        <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl shrink-0 bg-white/5 text-gray-400">
          <Icon className="text-sm sm:text-base" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
