function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  bg,
  progress = 0,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6">

      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500">{title}</p>

          <h2 className="text-2xl font-bold mt-2">
            {value}
          </h2>

          <p className="text-sm text-gray-400 mt-2">
            {subtitle}
          </p>
        </div>

        <div
          className={`${bg} ${color} w-14 h-14 rounded-xl flex items-center justify-center`}
        >
          <Icon size={28} />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-5">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-700"
            style={{
              width: `${Math.min(progress, 100)}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default StatCard;