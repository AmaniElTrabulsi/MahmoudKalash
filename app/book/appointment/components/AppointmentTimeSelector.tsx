
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type AppointmentSlot = {
  start: string;
  end: string;
  label: string;
};

const allSlots: AppointmentSlot[] = [
  { start: "15:00:00", end: "15:30:00", label: "15:00 - 15:30" },
  { start: "15:30:00", end: "16:00:00", label: "15:30 - 16:00" },
  { start: "16:00:00", end: "16:30:00", label: "16:00 - 16:30" },
  { start: "16:30:00", end: "17:00:00", label: "16:30 - 17:00" },
  { start: "17:00:00", end: "17:30:00", label: "17:00 - 17:30" },
  { start: "17:30:00", end: "18:00:00", label: "17:30 - 18:00" },
];

export default function AppointmentTimeSelector({
  selectedDay,
  selectedTime,
  setSelectedTime,
}: {
  selectedDay: any;
  selectedTime: any;
  setSelectedTime: (time: any) => void;
}) {
  const [availableSlots, setAvailableSlots] = useState<AppointmentSlot[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadAvailableSlots() {
      if (!selectedDay?.date) {
        setAvailableSlots([]);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("appointments")
        .select("start_time, status")
        .eq("appointment_date", selectedDay.date)
        .neq("status", "Cancelled");

      if (cancelled) return;

      if (error) {
        console.error("Could not load appointment slots:", error);
        setAvailableSlots([]);
        setLoading(false);
        return;
      }

      const bookedTimes =
        data?.map((item) => String(item.start_time).substring(0, 8)) ?? [];

      const freeSlots = allSlots.filter(
        (slot) => !bookedTimes.includes(slot.start)
      );

      setAvailableSlots(freeSlots);
      setLoading(false);
    }

    loadAvailableSlots();

    return () => {
      cancelled = true;
    };
  }, [selectedDay?.date]);

  return (
    <div className="mt-8">
      <h2 className="text-lg text-[#D6C08A] mb-4">
        Choose Appointment Time
      </h2>

      {loading ? (
        <p className="text-gray-400 text-sm">
          Loading available times...
        </p>
      ) : availableSlots.length === 0 ? (
        <p className="text-gray-400 text-sm">
          No available appointments for this day.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {availableSlots.map((slot) => (
            <button
              type="button"
              key={slot.start}
              onClick={() => setSelectedTime(slot)}
              className={`
                h-16 rounded-xl border font-medium text-sm transition
                ${
                  selectedTime?.start === slot.start
                    ? "bg-[#BFA15F] text-black border-[#BFA15F]"
                    : "bg-black border-[#BFA15F]/30 text-white"
                }
              `}
            >
              {slot.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
