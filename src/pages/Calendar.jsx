import { useState } from "react";

const eventsData = [
  { date: "2026-03-28", title: "Assignment Due", type: "deadline" },
  { date: "2026-03-30", title: "Midterm Exam", type: "exam" },
  { date: "2026-04-02", title: "Holiday", type: "holiday" },
];

const getEventColor = (type) => {
  switch (type) {
    case "exam":
      return "bg-red-200 text-red-800";
    case "deadline":
      return "bg-yellow-200 text-yellow-800";
    case "holiday":
      return "bg-green-200 text-green-800";
    default:
      return "bg-gray-200";
  }
};

export default function Calendar() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();

  const handlePrev = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNext = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const goToToday = () => {
    const now = new Date();
    setMonth(now.getMonth());
    setYear(now.getFullYear());
  };

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const formatDate = (day) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const days = [];

  // Empty slots before month starts
  for (let i = 0; i < startDay; i++) {
    days.push(<div key={`empty-${i}`} />);
  }

  // Actual days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = formatDate(d);
    const dayEvents = eventsData.filter((e) => e.date === dateStr);

    days.push(
      <div
        key={d}
        className={`h-28 border rounded-lg p-2 flex flex-col
        ${isToday(d) ? "bg-blue-500 text-white" : "bg-white"}
        hover:bg-blue-50 transition`}
      >
        <span className="text-sm font-semibold">{d}</span>

        <div className="mt-1 space-y-1 overflow-hidden">
          {dayEvents.map((event, i) => (
            <div
              key={i}
              className={`text-xs px-1 rounded ${getEventColor(event.type)}`}
            >
              {event.title}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePrev} className="px-3 py-1 bg-gray-200 rounded">
          ←
        </button>

        <h2 className="text-xl font-bold">
          {monthNames[month]} {year}
        </h2>

        <button onClick={handleNext} className="px-3 py-1 bg-gray-200 rounded">
          →
        </button>
      </div>

      {/* Today button */}
      <div className="mb-4 text-center">
        <button
          onClick={goToToday}
          className="px-4 py-1 bg-blue-500 text-white rounded"
        >
          Go to Today
        </button>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 mb-2 text-center font-semibold text-sm">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days}
      </div>
    </div>
  );
}