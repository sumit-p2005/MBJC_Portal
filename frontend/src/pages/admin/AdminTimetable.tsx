import React, { useState, useEffect } from 'react';
import { Clock, PlusCircle, Save, CheckCircle2, Trash2, Calendar, MapPin } from 'lucide-react';
import { api } from '../../services/api';
import { TimetableEntry, Teacher, Subject } from '../../types';

export const AdminTimetable: React.FC = () => {
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedClass, setSelectedClass] = useState('Class XII');
  const [selectedStream, setSelectedStream] = useState('Science');
  const [selectedDivision, setSelectedDivision] = useState('A');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [successMsg, setSuccessMsg] = useState('');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const loadData = async () => {
    const list = await api.getTimetable(selectedClass, selectedStream, selectedDivision);
    setEntries(list);
    const tList = await api.getTeachers();
    setTeachers(tList);
    const sList = await api.getSubjects(selectedClass, selectedStream);
    setSubjects(sList);
  };

  useEffect(() => {
    loadData();
  }, [selectedClass, selectedStream, selectedDivision]);

  const handleAddSlot = () => {
    const currentDayEntries = entries.filter(e => e.dayOfWeek === selectedDay);
    const nextPeriod = currentDayEntries.length + 1;
    const newEntry: TimetableEntry = {
      id: `tt-${Date.now()}`,
      dayOfWeek: selectedDay,
      periodNumber: nextPeriod,
      timeSlot: '10:30 AM - 11:15 AM',
      className: selectedClass,
      stream: selectedStream,
      division: selectedDivision,
      subjectCode: subjects[0]?.code || 'PHY101',
      subjectName: subjects[0]?.name || 'Physics',
      teacherName: teachers[0]?.fullName || 'Prof. R. K. Kendre',
      roomNo: 'Room 101'
    };
    setEntries([...entries, newEntry]);
  };

  const handleUpdateSlot = (id: string, field: keyof TimetableEntry, value: any) => {
    const updated = entries.map(e => {
      if (e.id === id) {
        if (field === 'subjectName') {
          const sub = subjects.find(s => s.name === value);
          return { ...e, subjectName: value, subjectCode: sub?.code || e.subjectCode };
        }
        return { ...e, [field]: value };
      }
      return e;
    });
    setEntries(updated);
  };

  const handleDeleteSlot = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const handleSave = async () => {
    try {
      await api.saveTimetable(entries);
      setSuccessMsg(`Timetable schedule for ${selectedClass} ${selectedStream} (Div ${selectedDivision}) saved.`);
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch {
      alert('Error saving timetable.');
    }
  };

  const dayEntries = entries.filter(e => e.dayOfWeek === selectedDay).sort((a, b) => a.periodNumber - b.periodNumber);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#A94730] px-2.5 py-0.5 rounded-md bg-[#FAF5EE] border border-[#E8D8CA]">
            Academic Timetable Committee
          </span>
          <h2 className="text-xl font-black text-[#633B2E] mt-1">Weekly Master Timetable Builder</h2>
          <p className="text-xs text-[#88776C]">
            Schedule lecture hours, allocate teachers, and configure classroom and laboratory periods.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAddSlot}
            className="px-4 py-2 bg-[#FAF5EE] hover:bg-white text-[#633B2E] border border-[#E8D8CA] text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#A94730]" /> Add Lecture Period
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-[#A94730] hover:bg-[#853A2B] text-white text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Save Schedule
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-[#EDF0E5] border border-[#D6DDC7] text-[#78815B] text-xs font-bold rounded-2xl flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Class / Stream / Division selector */}
      <div className="bg-white p-4 rounded-3xl border border-[#E8D8CA] shadow-xs flex flex-wrap gap-4 items-center">
        <div>
          <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-1">Target Class</label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-bold text-[#633B2E]"
          >
            <option value="Class XI">Class XI</option>
            <option value="Class XII">Class XII</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-1">Stream</label>
          <select
            value={selectedStream}
            onChange={(e) => setSelectedStream(e.target.value)}
            className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-bold text-[#633B2E]"
          >
            <option value="Science">Science</option>
            <option value="Commerce">Commerce</option>
            <option value="Arts">Arts</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-[#88776C] uppercase mb-1">Division</label>
          <select
            value={selectedDivision}
            onChange={(e) => setSelectedDivision(e.target.value)}
            className="px-3 py-1.5 bg-[#FAF5EE] border border-[#E8D8CA] rounded-xl text-xs font-bold text-[#633B2E]"
          >
            <option value="A">Division A</option>
            <option value="B">Division B</option>
          </select>
        </div>
      </div>

      {/* Days Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl border border-[#E8D8CA] shadow-xs">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDay(d)}
            className={`flex-1 min-w-[100px] py-2 px-3 rounded-xl text-xs font-bold transition text-center cursor-pointer ${
              selectedDay === d ? 'bg-[#A94730] text-white shadow-xs' : 'text-[#633B2E] hover:bg-[#FAF5EE]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Schedule Table / Editable Rows */}
      <div className="bg-white p-6 rounded-3xl border border-[#E8D8CA] shadow-xs space-y-4">
        <h4 className="font-extrabold text-[#633B2E] text-sm">
          {selectedDay} Periods for {selectedClass} {selectedStream} (Div {selectedDivision})
        </h4>

        {dayEntries.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#88776C]">
            No periods created yet for {selectedDay}. Click "Add Lecture Period" above to create one.
          </div>
        ) : (
          <div className="space-y-3">
            {dayEntries.map((slot) => (
              <div
                key={slot.id}
                className="p-4 rounded-2xl border border-[#E8D8CA] bg-[#FAF5EE]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center space-x-3 w-full md:w-auto">
                  <div className="w-8 h-8 rounded-xl bg-[#A94730] text-white font-bold flex items-center justify-center shrink-0">
                    #{slot.periodNumber}
                  </div>
                  <input
                    type="text"
                    value={slot.timeSlot}
                    onChange={(e) => handleUpdateSlot(slot.id, 'timeSlot', e.target.value)}
                    placeholder="10:30 AM - 11:15 AM"
                    className="w-40 px-2.5 py-1.5 bg-white border border-[#E8D8CA] rounded-xl font-bold text-[#A94730]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full md:flex-1 md:mx-4">
                  <select
                    value={slot.subjectName}
                    onChange={(e) => handleUpdateSlot(slot.id, 'subjectName', e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-[#E8D8CA] rounded-xl font-bold text-[#633B2E]"
                  >
                    {subjects.map(s => (
                      <option key={s.code} value={s.name}>{s.name} ({s.code})</option>
                    ))}
                  </select>

                  <select
                    value={slot.teacherName}
                    onChange={(e) => handleUpdateSlot(slot.id, 'teacherName', e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-[#E8D8CA] rounded-xl text-[#39302C]"
                  >
                    {teachers.map(t => (
                      <option key={t.sixDigitId} value={t.fullName}>{t.fullName}</option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={slot.roomNo}
                    onChange={(e) => handleUpdateSlot(slot.id, 'roomNo', e.target.value)}
                    placeholder="Room 101"
                    className="px-2.5 py-1.5 bg-white border border-[#E8D8CA] rounded-xl font-bold text-[#633B2E]"
                  />
                </div>

                <button
                  onClick={() => handleDeleteSlot(slot.id)}
                  className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition cursor-pointer self-end md:self-auto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
