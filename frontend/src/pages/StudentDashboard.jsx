import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, MapPin, Clock, Loader2 } from 'lucide-react';
import ProfileSection from '../components/ProfileSection';
import API from '../api/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  
  const [enrolledSubjects, setEnrolledSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await API.get(`/reports/student/${user._id}`);
        const formattedSubjects = data.map(item => ({
          code: item.code,
          name: item.subject,
          faculty: 'Assigned Faculty', // API doesn't return this yet
          attendance: Math.round(item.attendance_percentage),
          totalClasses: item.total_classes,
          attendedClasses: item.present_count,
          location: 'Refer to Schedule',
          status: item.attendance_percentage >= 75 ? 'On Track' : 'Warning',
          insight: item.ai_insight
        }));
        setEnrolledSubjects(formattedSubjects);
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

  const totalAttended = enrolledSubjects.reduce((acc, curr) => acc + curr.attendedClasses, 0);
  const totalPossible = enrolledSubjects.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const overallAttendance = totalPossible > 0 ? Math.round((totalAttended / totalPossible) * 100) : 0;

  return (
    <div className="space-y-6">
      <ProfileSection user={user} />
      
      <header className="hidden">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Welcome, {user?.name || 'Student'}
        </h1>
        <p className="text-gray-400 mt-2">Ready to mark today's attendance?</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 flex flex-col justify-between">
           <h3 className="text-xl font-semibold mb-2">Upcoming Classes</h3>
           <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-start gap-4">
               <div className="bg-emerald-500 p-3 rounded-lg text-white">
                  <Clock size={20} />
               </div>
               <div>
                  <h4 className="font-bold text-white">Advanced Calculus</h4>
                  <p className="text-sm text-gray-400">Starts in 45 mins • Room 101</p>
               </div>
           </div>
        </div>
        <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden">
           {/* Decorative background element */}
           <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
           
           <h3 className="text-xl font-semibold text-white mb-2 z-10">Overall Attendance</h3>
           
           {loading ? (
              <div className="flex-1 flex items-center justify-center min-h-[120px] z-10">
                 <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
              </div>
           ) : (
             <div className="z-10 mt-2">
                <div className="flex items-end gap-3">
                   <p className="text-4xl font-bold text-emerald-400">{overallAttendance}%</p>
                   {totalPossible > 0 && (
                     <span className={`text-sm font-medium mb-1 px-2 py-1 rounded ${overallAttendance >= 75 ? 'text-emerald-500/80 bg-emerald-500/10' : 'text-red-500/80 bg-red-500/10'}`}>
                       {overallAttendance >= 75 ? 'On Track!' : 'Warning'}
                     </span>
                   )}
                </div>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
                   <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Attended</p>
                      <p className="text-lg font-semibold text-white">{totalAttended} <span className="text-sm text-gray-500 font-normal">classes</span></p>
                   </div>
                   <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Total</p>
                      <p className="text-lg font-semibold text-white">{totalPossible} <span className="text-sm text-gray-500 font-normal">classes</span></p>
                   </div>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Enrolled Subjects List Section */}
      <h2 className="text-xl font-bold text-white mt-10 mb-4 flex items-center gap-2">
         <BookOpen size={24} className="text-emerald-400" />
         My Subjects & Details
      </h2>
      <div className="grid grid-cols-1 gap-4">
         {loading ? (
            <div className="py-10 flex flex-col items-center justify-center text-gray-400">
               <Loader2 className="w-8 h-8 animate-spin mb-2" />
               <p>Loading your subject data...</p>
            </div>
         ) : enrolledSubjects.length === 0 ? (
            <div className="glass-card p-10 text-center border border-white/5">
               <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-3 opacity-50" />
               <h3 className="text-xl font-bold text-white mb-1">No Subjects Found</h3>
               <p className="text-gray-400 text-sm">You are not enrolled in any subjects yet. Once your faculty registers you, they will appear here.</p>
            </div>
         ) : (
           enrolledSubjects.map((sub, idx) => (
              <div key={idx} className="glass-card p-5 border border-white/5 hover:border-white/10 transition-colors">
                 <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    {/* Subject Info */}
                    <div className="space-y-1">
                       <div className="flex items-center gap-3">
                          <span className="bg-emerald-500/20 text-emerald-300 font-mono text-xs px-2 py-1 rounded border border-emerald-500/30">{sub.code}</span>
                          <h3 className="text-lg font-bold text-white">{sub.name}</h3>
                       </div>
                       <p className="text-sm text-gray-400 flex items-center gap-1">
                          Lecturer: <span className="text-gray-300">{sub.faculty}</span>
                       </p>
                       <p className="text-sm text-gray-400 flex items-center gap-2 mt-2">
                          <MapPin size={14} className="text-teal-400" />
                          {sub.location}
                       </p>
                    </div>

                    {/* Attendance Breakdown */}
                    <div className="flex flex-col items-end min-w-[200px] border-l border-white/10 pl-6">
                       <div className="flex justify-between w-full mb-1">
                          <span className="text-sm text-gray-400">Class Attendance</span>
                          <span className={`text-sm font-bold ${sub.attendance >= 75 ? 'text-emerald-400' : 'text-red-400'}`}>
                             {sub.attendance}%
                          </span>
                       </div>
                       
                       {/* Custom Progress Bar */}
                       <div className="w-full h-2 bg-white/10 rounded-full mb-2 overflow-hidden shadow-inner">
                          <div 
                             className={`h-full rounded-full ${sub.attendance >= 75 ? 'bg-emerald-500' : 'bg-red-500'} transition-all duration-1000`} 
                             style={{ width: `${sub.attendance}%` }}
                          ></div>
                       </div>
                       
                       <div className="flex justify-between w-full text-xs text-gray-500">
                          <span>{sub.attendedClasses} Attended</span>
                          <span>{sub.totalClasses} Total</span>
                       </div>
                    </div>
                 </div>
              </div>
           ))
         )}
      </div>
    </div>
  );
};

export default StudentDashboard;

