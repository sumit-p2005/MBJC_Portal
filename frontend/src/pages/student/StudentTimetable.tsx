import React, { useState, useEffect } from 'react';
import { Clock, Calendar, MapPin, User, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { TimetableEntry, Student } from '../../types';

export const StudentTimetable: React.FC = () => {
  const { profile } = useAuth();
  const student = profile as Student | null;

  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  useEffect(() => {
    if (student) {
      api.getTimetable(student.className, student.stream, student.division).then(setEntries);
    }
  }, [student]);

  const filteredEntries = entries.filter(e => e.dayOfWeek === selectedDay);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Academic Schedule
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Class Weekly Timetable</h2>
          <p className="text-xs text-[#88776C]">
            {student?.className || 'Class XII'} • {student?.stream || 'Science'} • Division {student?.division || 'A'} (Academic Year 2026–2027)
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#633B2E] font-medium flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#A94730]" />
          <span>College Hours: 10:30 AM - 04:30 PM</span>
        </div>
      </div>

      {/* Day Selector Pills */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl border border-[#E8D8CA] shadow-xs">
        {days.map((d) => {
          const isSelected = selectedDay === d;
          return (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`flex-1 min-w-[100px] py-2 px-3 rounded-xl text-xs font-bold transition text-center cursor-pointer ${
                isSelected
                  ? 'bg-[#A94730] text-white shadow-xs'
                  : 'text-[#633B2E] hover:bg-[#FAF5EE]'
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* Daily Periods Grid */}
      <div className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl border border-[#E8D8CA] text-center text-xs text-[#88776C]">
            No lecture schedules found for {selectedDay}.
          </div>
        ) : (
          filteredEntries.map((slot) => (
            <div
              key={slot.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8D8CA] shadow-xs hover:border-[#A94730] transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Left: Period Badge & Time */}
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-[#A94730] font-black text-sm flex items-center justify-center shrink-0">
                  #{slot.periodNumber}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#A94730] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {slot.timeSlot}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EDF0E5] text-[#78815B] font-semibold">
                      45 Mins
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-[#633B2E] mt-0.5">
                    {slot.subjectName}
                  </h4>
                </div>
              </div>

              {/* Right: Lecturer & Room */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-6 text-xs w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-[#E8D8CA]/60 pt-2 sm:pt-0">
                <div className="flex items-center gap-1.5 text-[#39302C]">
                  <User className="w-3.5 h-3.5 text-[#88776C]" />
                  <span className="font-medium">{slot.teacherName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#88776C] bg-[#FAF5EE] px-2.5 py-1 rounded-lg border border-[#E8D8CA]">
                  <MapPin className="w-3 h-3 text-[#A94730]" />
                  <span className="font-semibold text-[#633B2E]">{slot.roomNo}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
