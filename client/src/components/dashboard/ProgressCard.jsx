import { BsSendFill, BsCalendarEventFill, BsCheckCircleFill } from "react-icons/bs";

const ProgressCard = ({
  title = "Application Progress",
  total = 100,
  applied = 24,
  interviewing = 6,
  offers = 2,
}) => {
  const appliedPercent = total > 0 ? Math.round((applied / total) * 100) : 0;
  const interviewingPercent = total > 0 ? Math.round((interviewing / total) * 100) : 0;
  const offersPercent = total > 0 ? Math.round((offers / total) * 100) : 0;

  const progressItems = [
    {
      label: "Applied",
      value: applied,
      percent: appliedPercent,
      icon: <BsSendFill />,
      iconColor: "text-teal-500"
    },
    {
      label: "Interviewing",
      value: interviewing,
      percent: interviewingPercent,
      icon: <BsCalendarEventFill />,
      iconColor: "text-amber-400"
    },
    {
      label: "Offers",
      value: offers,
      percent: offersPercent,
      icon: <BsCheckCircleFill />,
      iconColor: "text-emerald-400"
    }
  ];

  return (
    <div className="rounded-2xl border border-[#23262e] bg-[#16181d] p-6 shadow-sm">
      <h2 className="text-base font-bold text-gray-100">{title}</h2>
      <p className="mt-0.5 text-sm text-gray-400">
        Quick snapshot of where you stand
      </p>

      <div className="mt-6 space-y-5">
        {progressItems.map((item) => (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium text-gray-300">
                <span className={item.iconColor}>{item.icon}</span>
                <span>{item.label}</span>
              </span>
              <span className="text-gray-500">
                <span className="font-semibold text-gray-100">{item.value}</span> / {total}
              </span>
            </div>
            <div className="relative h-1 rounded-full bg-[#0f1115] overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-500 transition-all duration-500 ease-out"
                style={{ width: `${item.percent}%` }}
              />
            </div>
            <div className="mt-0.5 text-right">
              <span className="text-xs text-gray-500">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Total Progress */}
      <div className="mt-6 pt-5 border-t border-[#23262e]">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-400">Success Rate</span>
          <span className="text-lg font-bold text-emerald-400">
            {applied > 0 ? Math.round((offers / applied) * 100) : 0}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;
