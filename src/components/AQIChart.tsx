import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
  { time: '12 AM', aqi: 45 },
  { time: '3 AM', aqi: 38 },
  { time: '6 AM', aqi: 52 },
  { time: '9 AM', aqi: 68 },
  { time: '12 PM', aqi: 85 },
  { time: '3 PM', aqi: 92 },
  { time: '6 PM', aqi: 78 },
  { time: '9 PM', aqi: 65 },
];

export function AQIChart() {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200">
      <h3 className="text-lg mb-3">24-Hour AQI Trend</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} />
          <YAxis stroke="#9ca3af" fontSize={10} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <ReferenceLine y={50} stroke="#10b981" strokeDasharray="3 3" />
          <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 3" />
          <Line
            type="monotone"
            dataKey="aqi"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}