import { BarChart3, TrendingUp, Globe, Calendar } from 'lucide-react';

interface DashboardStatsProps {
  total: number;
  highImportance: number;
  sources: number;
  latestDate: string;
}

export default function DashboardStats({ total, highImportance, sources, latestDate }: DashboardStatsProps) {
  const stats = [
    {
      label: '动态总数',
      value: total,
      icon: BarChart3,
      color: 'bg-blue-50 text-blue-700',
      iconColor: 'text-blue-600',
    },
    {
      label: '高重要度',
      value: highImportance,
      icon: TrendingUp,
      color: 'bg-amber-50 text-amber-700',
      iconColor: 'text-amber-600',
    },
    {
      label: '覆盖来源',
      value: sources,
      icon: Globe,
      color: 'bg-emerald-50 text-emerald-700',
      iconColor: 'text-emerald-600',
    },
    {
      label: '最新更新',
      value: latestDate,
      icon: Calendar,
      color: 'bg-purple-50 text-purple-700',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.color} p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-80">{stat.label}</p>
              <p className="text-2xl font-bold mt-2">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${stat.iconColor} bg-white/50`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}