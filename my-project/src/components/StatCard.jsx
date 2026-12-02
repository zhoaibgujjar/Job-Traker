export function StatCard({ title, value, change, isPositive = true }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      
      <div className="mt-2 flex items-baseline justify-between">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        
        {change && (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              isPositive
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {isPositive ? "↑" : "↓"} {change}
          </span>
        )}
      </div>
    </div>
  );
}

// Example usage in a dashboard grid
export default function StatsGrid() {
  const stats = [
    { title: "Total Revenue", value: "$45,231", change: "12.5%", isPositive: true },
    { title: "Active Users", value: "2,345", change: "4.1%", isPositive: true },
    { title: "Bounce Rate", value: "24.8%", change: "2.3%", isPositive: false },
    { title: "Avg. Session", value: "4m 32s", change: "0.8%", isPositive: true },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
    </div>
  );
}