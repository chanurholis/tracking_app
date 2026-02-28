import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface WeeklyChartProps {
  weekData: Array<{
    day: string;
    completed: number;
    total: number;
    percentage: number;
  }>;
}

export function WeeklyChart({ weekData }: WeeklyChartProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-6">Weekly Progress</h2>
      
      <div style={{ width: '100%', height: '256px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weekData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={false}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '8px 12px'
              }}
              formatter={(value: number, name: string) => {
                if (name === 'percentage') {
                  return [`${value}%`, 'Completion'];
                }
                return [value, name];
              }}
            />
            <Bar 
              dataKey="percentage" 
              fill="#3b82f6" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2">
        {weekData.map((day) => (
          <div key={day.day} className="text-center">
            <div className="text-xs text-gray-500 mb-1">{day.day}</div>
            <div className="text-sm font-semibold text-gray-700">
              {day.completed}/{day.total}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}