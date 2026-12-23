import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight as ArrowRightIcon, Clock as ClockIcon } from "lucide-react";
import toast from "react-hot-toast";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import BlurCircle from "../components/BlurCircle";
import Loading from "../components/loading";
import isoTimeFormat from "../lib/isoTimeFormat";

const groupRows = [
  ["A", "B"],
  ["C", "D"],
  ["E", "F"],
  ["G", "H"],
  ["I", "J"],
];

const SeatLayout = () => {
  const navigate = useNavigate();
  const { id, date } = useParams();
  const [selectedTime, setSelectedTime] = useState(null);
  const [hoveredTime, setHoveredTime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [show, setShow] = useState(null);

  useEffect(() => {
    const movie = dummyShowsData.find((item) => item._id === id);
    setShow(movie ? { movie, dateTime: dummyDateTimeData } : null);
    setSelectedTime(null);
    setHoveredTime(null);
    setSelectedSeats([]);
  }, [id, date]);

  const handleSeatClick = (seatId) => {
    if (!selectedTime) return toast("Please select time first");
    if (!selectedSeats.includes(seatId) && selectedSeats.length >= 5) {
      return toast("You can only select 5 seats");
    }
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId],
    );
  };

  const renderSeats = (row, count = 9) => (
    <div key={row} className="flex gap-2 mt-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`;
          return (
            <button
              key={seatId}
              type="button"
              aria-pressed={selectedSeats.includes(seatId)}
              onClick={() => handleSeatClick(seatId)}
              className={`h-8 w-8 rounded border border-primary/60 cursor-pointer ${selectedSeats.includes(seatId) ? "bg-primary text-white" : ""}`}
            >
              {seatId}
            </button>
          );
        })}
      </div>
    </div>
  );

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
                onClick={() => {
                  if (selectedTime?.showId !== item.showId)
                    setSelectedSeats([]);
                  setSelectedTime(item);
                }}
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

      {/* Seats Layout */}
      <div className="relative flex-1 flex flex-col items-center max-md:mt-16">
        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle bottom="0" right="0" />
        <h1 className="text-2xl font-semibold mb-4">Select your seat</h1>
        <img src={assets.screenImage} alt="Screen" />
        <p className="text-gray-400 text-sm mb-6">SCREEN SIDE</p>
        <div className="flex flex-col items-center mt-10 text-xs text-gray-300">
          <div className="grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6">
            {groupRows[0].map((row) => renderSeats(row))}
          </div>
          <div className="grid grid-cols-2 gap-11">
            {groupRows.slice(1).map((group, idx) => (
              <div key={idx}>{group.map((row) => renderSeats(row))}</div>
            ))}
          </div>
        </div>
        <button
          onClick={() => navigate("/my-bookings")}
          className="flex items-center gap-1 mt-20 px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer active:scale-95"
        >
          Proceed to Checkout
          <ArrowRightIcon strokeWidth={3} className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SeatLayout;
