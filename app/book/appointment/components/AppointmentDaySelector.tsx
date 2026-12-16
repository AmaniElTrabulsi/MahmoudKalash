
"use client";

import { useEffect, useState } from "react";

export default function AppointmentDaySelector({
  selectedDay,
  setSelectedDay,
}: {
  selectedDay: any;
  setSelectedDay: (day: any) => void;
}) {
  const [days, setDays] = useState<any[]>([]);

  useEffect(() => {
    const result: any[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find the next Monday, including today if it is Monday.
    const monday = new Date(today);

    while (monday.getDay() !== 1) {
      monday.setDate(monday.getDate() + 1);
    }

    // Show Monday and Thursday for the next four weeks.
    for (let week = 0; week < 4; week++) {
      const currentMonday = new Date(monday);
      currentMonday.setDate(monday.getDate() + week * 7);

      const currentThursday = new Date(currentMonday);
      currentThursday.setDate(currentMonday.getDate() + 3);

      [currentMonday, currentThursday].forEach((date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        result.push({
          date: `${year}-${month}-${day}`,
          label: date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
        });
      });
    }

    setDays(result);
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-[#D6C08A] mb-4">
        Choose Day
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {days.map((day) => (
          <button
            type="button"
            key={day.date}
            onClick={() => setSelectedDay(day)}
            className={`
              h-16 rounded-xl border text-sm font-bold
              ${
                selectedDay?.date === day.date
                  ? "bg-[#BFA15F] text-black border-[#BFA15F]"
                  : "bg-black text-white border-[#BFA15F]/30"
              }
            `}
          >
            {day.label}
          </button>
        ))}
      </div>
    </div>
  );
}
