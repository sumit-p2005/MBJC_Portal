import React, { useState, useEffect } from 'react';
import { Clock, Calendar, MapPin, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { TimetableEntry, Teacher } from '../../types';

export const TeacherTimetable: React.FC = () => {
  const { profile } = useAuth();
  const teacher = profile as Teacher | null;

  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  useEffect(() => {
    if (teacher) {
      api.getTimetable(undefined, undefined, undefined, teacher.fullName).then(setEntries);
    }
  }, [teacher]);

  const filtered = entries.filter(e => e.dayOfWeek === selectedDay);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Faculty Schedule (Read-Only)
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">My Weekly Teaching Timetable</h2>
          <p className="text-xs text-[#88776C]">
            Lecturer: <strong>{teacher?.fullName}</strong> • Class XI & XII Batches (2026–2027)
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#FAF5EE] border border-[#E8D8CA] text-xs text-[#88776C] flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-[#A94730]" />
          <span>Timetable modifications are managed by Principal Office</span>
        </div>
      </div>

      {/* Day Selector */}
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

      {/* Lectures List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl border border-[#E8D8CA] text-center text-xs text-[#88776C]">
            No teaching periods scheduled on {selectedDay}.
          </div>
        ) : (
          filtered.map((slot) => (
            <div
              key={slot.id}
              className="bg-white p-5 rounded-2xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-[#A94730] transition"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#A94730] text-white font-black text-sm flex items-center justify-center shrink-0">
                  #{slot.periodNumber}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#A94730] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {slot.timeSlot}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EDF0E5] text-[#78815B]">
                      {slot.className} - {slot.stream} (Div {slot.division})
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#633B2E] mt-0.5">
                    {slot.subjectName}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs bg-[#FAF5EE] px-3.5 py-1.5 rounded-xl border border-[#E8D8CA]">
                <MapPin className="w-3.5 h-3.5 text-[#A94730]" />
                <span className="font-bold text-[#633B2E]">{slot.roomNo}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
