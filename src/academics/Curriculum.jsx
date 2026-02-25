import React, { useState } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
  parseISO,
} from "date-fns";
import Intro from "../components/Intro";

const events = [
  { date: "2025-05-01", title: "Labor Day/InternationalWorker Day" },
  { date: "2025-05-03", title: "Inter School Swimming and Painting" },
  { date: "2025-05-05", title: "Weely test 4" },
  { date: "2025-05-09", title: " Mothers’ Day Celebration " },
  { date: "2025-05-10", title: "Investiture Ceremony" },
  {
    date: "2025-05-14",
    title: " Inter Class Hindi/English PoemRecitation (2-5)",
  },
  { date: "2025-05-19", title: "Summer Camp" },
  { date: "2025-05-20", title: "Summer Camp" },
  { date: "2025-05-21", title: "Summer Camp" },
  { date: "2025-05-22", title: "Summer Camp" },
  { date: "2025-05-23", title: "Summer Camp" },
];
const holidays = [
  { date: "2025-05-12", title: "Budha Purnima" },
  { date: "2025-05-18", title: "Summer vacation Start" },
  { date: "2025-05-26", title: "Summer vacation " },
  { date: "2025-05-27", title: "Summer vacation " },
  { date: "2025-05-28", title: "Summer vacation " },
  { date: "2025-05-29", title: "Summer vacation " },
  { date: "2025-05-30", title: "Summer vacation " },
  { date: "2025-05-31", title: "Summer vacation " },
  { date: "2025-06-01", title: "Summer vacation " },
  { date: "2025-06-02", title: "Summer vacation " },
  { date: "2025-06-03", title: "Summer vacation " },
  { date: "2025-06-04", title: "Summer vacation " },
  { date: "2025-06-05", title: "Summer vacation " },
  { date: "2025-06-06", title: "Summer vacation " },
  { date: "2025-06-07", title: "Summer vacation " },
  { date: "2025-06-08", title: "Summer vacation " },
  { date: "2025-06-09", title: "Summer vacation " },
  { date: "2025-06-10", title: "Summer vacation " },
  { date: "2025-06-11", title: "Summer vacation " },
  { date: "2025-06-12", title: "Summer vacation " },
  { date: "2025-06-13", title: "Summer vacation " },
  { date: "2025-06-14", title: "Summer vacation " },
  { date: "2025-06-15", title: "Summer vacation " },
  { date: "2025-06-16", title: "Summer vacation " },
  { date: "2025-06-17", title: "Summer vacation " },
  { date: "2025-06-18", title: "Summer vacation " },
  { date: "2025-06-19", title: "Summer vacation " },
  { date: "2025-06-20", title: "School reopen, Student,teachers and staff report " },
];

function Curriculum() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => {
    const dateFormat = "MMMM yyyy";
    return (
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Prev
        </button>
        <span className="text-xl font-bold">
          {format(currentMonth, dateFormat)}
        </span>
        <button
          onClick={nextMonth}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = "EEEEEE";
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center font-medium text-gray-600">
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, "yyyy-MM-dd");
        const cloneDay = day;
        // Check for event or holiday
        const event = events.find((e) => e.date === formattedDate);
        const holiday = holidays.find((h) => h.date === formattedDate);
        days.push(
          <div
            key={day}
            className={`p-2 border h-24 relative ${
              !isSameMonth(day, monthStart)
                ? "bg-gray-100 text-gray-400"
                : "bg-white h-28"
            } hover:bg-gray-50`}
          >
            <div className="absolute top-1 right-1 text-sm font-semibold">
              {format(day, "d")}
            </div>
            {holiday && (
              <div className="text-xs text-white bg-rose-700  h-20 font-semibold text-center tracking-tight py-2 font-primary mt-4">{holiday.title}</div>
            )}
            {!holiday && event && (
              <div className="text-xs bg-blue-600 h-full text-center py-1 text-gray-50 mt-5">{event.title}</div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  const nextMonth = () => {
    setCurrentMonth(addDays(endOfMonth(currentMonth), 1));
  };

  const prevMonth = () => {
    setCurrentMonth(addDays(startOfMonth(currentMonth), -1));
  };

  return (
    <section className="w-full py-12">
      <Intro facility='Calender' imageUrl='https://scontent.fixr3-2.fna.fbcdn.net/v/t39.30808-6/494346395_664609913164488_1550150598865702138_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=A0Nqb7PExd0Q7kNvwHvXYv0&_nc_oc=AdlNbXcTheo7quDdppLRzDbBc8Uc5-AQuWjF2yqKV1b7GMfFL0Lv_KDNebhQVQ_xtvvmHgPcg4VA50QikRB4wKa7&_nc_zt=23&_nc_ht=scontent.fixr3-2.fna&_nc_gid=JqRM0EoHvZijz4zEi0d1yg&oh=00_AfM7hb2BXcVDE6Q3WXtrpSJVIEYOfc36KxebIhvSpAjhpQ&oe=686806BB'/>
      <div className="max-w-7xl mx-auto bg-amber-300 h-[90vh] rounded-none shadow-md p-3 ">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>
    </section>
  );
}

export default Curriculum;
