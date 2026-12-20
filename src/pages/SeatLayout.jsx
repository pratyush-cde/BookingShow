import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Clock as ClockIcon } from "lucide-react";
import { dummyDateTimeData, dummyShowsData } from "../assets/assets";
import Loading from "../components/loading";
import isoTimeFormat from "../lib/isoTimeFormat";
const SeatLayout = () => {
  const { id, date } = useParams();
  const [selectedTime, setSelectedTime] = useState(null);
  const [hoveredTime, setHoveredTime] = useState(null);
  const [show, setShow] = useState(null);

  useEffect(() => {
    const movie = dummyShowsData.find((item) => item._id === id);
    setShow(movie ? { movie, dateTime: dummyDateTimeData } : null);
    setSelectedTime(null);
    setHoveredTime(null);
  }, [id, date]);

  if (!show || show.movie._id !== id) return <Loading />;

  const timings = show.dateTime[date] ?? [];

  return (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-30 md:pt-50">
      <div className="w-60 bg-primary/10 border border-primary/20 rounded-lg py-10 h-max md:sticky md:top-30">
        <p className="text-lg font-semibold px-6">Available Timings</p>
        <div className="mt-5 space-y-1">
          {timings.length ? (
            timings.map((item) => (
              <button
                key={item.showId}
                type="button"
                aria-pressed={selectedTime?.time === item.time}
                onClick={() => setSelectedTime(item)}
                onMouseEnter={() => setHoveredTime(item.time)}
                onMouseLeave={() => setHoveredTime(null)}
                className={`flex items-center gap-2 px-6 py-2 w-max rounded-r-md cursor-pointer transition ${(hoveredTime ?? selectedTime?.time) === item.time ? "bg-primary text-white" : ""}`}
              >
                <ClockIcon className="w-4 h-4" />
                <span className="text-sm">{isoTimeFormat(item.time)}</span>
              </button>
            ))
          ) : (
            <p className="px-6 text-sm text-gray-400">
              No timings for this date.
            </p>
          )}
        </div>
      </div>

      {/* seats layout */}
      <div></div>
    </div>
  );
};

export default SeatLayout;
