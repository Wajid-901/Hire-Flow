const ActivityChart = ({
  title    = "Application Activity",
  subtitle = "Applications submitted over the last 7 days",
  data     = [],
}) => {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="rounded-2xl border border-[#23262e] bg-[#16181d] p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-100">{title}</h2>
        <p className="mt-0.5 text-sm text-gray-400">{subtitle}</p>
      </div>

      <div className="flex h-56 items-end gap-2 sm:gap-3">
        {data.map((item) => {
          const heightPct = Math.max((item.value / maxValue) * 100, item.value > 0 ? 8 : 3);

          return (
            <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
              {/* Bar + tooltip */}
              <div className="relative flex h-44 w-full items-end justify-center group cursor-default">
                {/* Hover tooltip */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1.5 rounded-lg bg-gray-900 text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-10">
                  <p className="text-xs font-semibold">
                    {item.value} {item.value === 1 ? "app" : "apps"}
                  </p>
                </div>

                {/* Bar */}
                <div
                  className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 ease-out ${
                    item.value > 0
                      ? "group-hover:opacity-80"
                      : "bg-[#20232a]"
                  }`}
                  style={{
                    height: `${heightPct}%`,
                    fill: "#14B8A6",
                    backgroundColor: item.value > 0 ? "#14B8A6" : undefined,
                    opacity: item.value > 0 ? 0.6 : 1,
                  }}
                />
              </div>

              {/* Label + count */}
              <div className="text-center">
                <p className={`text-xs font-semibold tabular-nums ${item.value > 0 ? "text-gray-100" : "text-gray-500"}`}>
                  {item.value}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityChart;
