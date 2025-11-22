import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'PM2.5', value: 78, limit: 35 },
  { name: 'PM10', value: 52, limit: 50 },
  { name: 'O3', value: 45, limit: 70 },
  { name: 'NO2', value: 32, limit: 53 },
  { name: 'SO2', value: 18, limit: 75 },
  { name: 'CO', value: 8, limit: 9 },
];

const getColor = (value: number, limit: number) => {
  const ratio = value / limit;
  if (ratio <= 0.5) return '#10b981';
  if (ratio <= 1) return '#f59e0b';
  return '#ef4444';
};

export function PollutantBreakdown() {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200">
      <h3 className="text-lg mb-3">Pollutant Levels</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} />
          <YAxis stroke="#9ca3af" fontSize={10} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            formatter={(value, name, props) => [
              `${value} (limit: ${props.payload.limit})`,
              'Level'
            ]}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.value, entry.limit)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-3 flex items-center justify-center gap-3 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-green-500 rounded"></div>
          <span className="text-gray-600">Safe</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-yellow-500 rounded"></div>
          <span className="text-gray-600">Caution</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 bg-red-500 rounded"></div>
          <span className="text-gray-600">Unsafe</span>
        </div>
      </div>
    </div>
  );
}