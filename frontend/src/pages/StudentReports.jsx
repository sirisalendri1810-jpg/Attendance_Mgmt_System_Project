import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Loader2 } from 'lucide-react';
import API from '../api/api';

const StudentReports = () => {
  const { user } = useAuth();
  
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await API.get(`/reports/student/${user._id}`);
        setReportData(data);
      } catch (err) {
        console.error("Failed to fetch student report:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) {
      fetchReport();
    }
  }, [user]);

  const totalAttended = reportData.reduce((acc, curr) => acc + curr.present_count, 0);
  const totalPossible = reportData.reduce((acc, curr) => acc + curr.total_classes, 0);
  const overallAttendance = totalPossible > 0 ? Math.round((totalAttended / totalPossible) * 100) : 0;

  // Chart data: Attendance per subject
  const chartData = reportData.map(item => ({
    name: item.code,
    attendance: Math.round(item.attendance_percentage),
  }));

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-100 via-emerald-400 to-teal-500 bg-clip-text text-transparent italic tracking-tighter uppercase">
          SCANOVA Analytics
        </h1>
        <p className="text-gray-500 font-medium italic mt-1">Your personal attendance performance overview.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Overall', value: `${overallAttendance}%`, color: 'emerald' },
          { label: 'Subjects', value: reportData.length.toString(), color: 'teal' },
          { label: 'Classes Attended', value: totalAttended.toString(), color: 'emerald' },
          { label: 'Total Classes', value: totalPossible.toString(), color: 'teal' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-5 flex flex-col gap-1">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{stat.label}</span>
            <span className={`text-3xl font-black text-${stat.color}-400`}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass-card p-6 h-96">
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6">Subject Attendance Trend</h3>
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500 italic pb-10">No subject data available to display.</div>
        ) : (
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" stroke="#555" tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#555" tick={{ fontSize: 12, fill: '#888' }} domain={[0, 100]} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#222', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#10B981', fontWeight: 'bold' }}
                formatter={(value) => [`${value}%`, 'Attendance']}
              />
              <Bar dataKey="attendance" radius={[4, 4, 0, 0]} maxBarSize={60}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.attendance >= 75 ? '#10B981' : '#F87171'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default StudentReports;

