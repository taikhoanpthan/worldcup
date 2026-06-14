import React, { useMemo, useState } from "react";
import { Search, CalendarDays, MapPin, ChevronRight } from "lucide-react";

function MatchList({ matches, loading, onSelectMatch }) {
  const [selectedGroup, setSelectedGroup] = useState("Tất cả");
  const [search, setSearch] = useState("");

  const groups = ["Tất cả", ...new Set(matches.map((m) => m.group))];

  const filteredMatches = useMemo(() => {
    let result =
      selectedGroup === "Tất cả"
        ? matches
        : matches.filter((m) => m.group === selectedGroup);

    if (search.trim()) {
      result = result.filter(
        (m) =>
          m.team1.toLowerCase().includes(search.toLowerCase()) ||
          m.team2.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return result;
  }, [matches, selectedGroup, search]);

  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className="h-72 rounded-3xl bg-slate-900/50 border border-slate-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-semibold mb-3">
            FIFA WORLD CUP 2026
          </div>

          <h2 className="text-3xl font-black text-white">
            Lịch Thi Đấu & Kết Quả
          </h2>

          <p className="text-slate-400 mt-2">
            Tổng cộng{" "}
            <span className="text-amber-400 font-bold">
              {filteredMatches.length}
            </span>{" "}
            trận đấu
          </p>
        </div>

        <div className="relative w-full lg:w-96">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            placeholder="Tìm kiếm đội tuyển..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              rounded-2xl
              border
              border-slate-800
              bg-slate-900/70
              backdrop-blur-xl
              pl-12
              pr-4
              py-3
              text-sm
              text-white
              outline-none
              transition-all
              focus:border-amber-500
              focus:shadow-[0_0_20px_rgba(245,158,11,0.2)]
            "
          />
        </div>
      </div>

      {/* FILTER */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {groups.map((group) => (
          <button
            key={group}
            onClick={() => setSelectedGroup(group)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              selectedGroup === group
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-lg shadow-amber-500/20"
                : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* MATCHES */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredMatches.map((match) => (
          <div
            key={match.id}
            onClick={() => onSelectMatch(match)}
            className={`
              relative
              overflow-hidden
              cursor-pointer
              rounded-3xl
              border
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-2
              group

              ${
                match.status === "LIVE"
                  ? "border-red-500/40 bg-red-500/5 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
                  : "border-slate-800 bg-slate-900/80 hover:border-amber-500/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.08)]"
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-amber-500/[0.04]" />

            {/* TOP */}
            <div className="relative flex items-center justify-between px-5 py-4 border-b border-slate-800">
              <span className="text-xs uppercase tracking-wider text-slate-500">
                {match.group}
              </span>

              {match.status === "LIVE" ? (
                <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  LIVE
                </div>
              ) : match.status === "FINISHED" ? (
                <div className="text-xs font-semibold text-slate-400">
                  KẾT THÚC
                </div>
              ) : (
                <div className="text-xs font-semibold text-emerald-400">
                  SẮP DIỄN RA
                </div>
              )}
            </div>

            {/* CONTENT */}
            <div className="relative p-6">
              <div className="flex items-center justify-between">
                {/* HOME */}
                <div className="flex flex-col items-center flex-1">
                  <img
                    src={match.logo1}
                    alt={match.team1}
                    className="w-20 h-20 object-contain transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="mt-3 text-center text-sm font-bold text-white">
                    {match.team1}
                  </span>
                </div>

                {/* SCORE */}
                <div className="px-4 text-center">
                  {match.score1 !== null ? (
                    <>
                      <div className="text-4xl font-black text-white">
                        {match.score1}
                        <span className="mx-3 text-slate-600">:</span>
                        {match.score2}
                      </div>

                      <div
                        className={`mt-2 text-xs font-bold ${
                          match.status === "LIVE"
                            ? "text-red-400 animate-pulse"
                            : "text-slate-500"
                        }`}
                      >
                        {match.status === "LIVE" ? "LIVE" : "FULL TIME"}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-3xl font-black text-slate-300">
                        VS
                      </div>

                      <div className="mt-2 text-xs text-slate-500">
                        CHƯA DIỄN RA
                      </div>
                    </>
                  )}
                </div>

                {/* AWAY */}
                <div className="flex flex-col items-center flex-1">
                  <img
                    src={match.logo2}
                    alt={match.team2}
                    className="w-20 h-20 object-contain transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="mt-3 text-center text-sm font-bold text-white">
                    {match.team2}
                  </span>
                </div>
              </div>

              {/* FOOTER */}
              <div className="mt-6 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <CalendarDays size={14} />
                  {match.date}
                </div>

                <div className="flex items-center gap-2 text-slate-500 text-xs mt-2 truncate">
                  <MapPin size={14} />
                  {match.stadium}
                </div>

                <div className="flex items-center justify-end mt-5 text-amber-400 font-semibold text-sm">
                  Xem chi tiết
                  <ChevronRight
                    size={18}
                    className="ml-1 transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!filteredMatches.length && (
        <div className="py-24 text-center">
          <h3 className="text-xl font-bold text-white">
            Không tìm thấy trận đấu
          </h3>

          <p className="text-slate-500 mt-2">
            Thử tìm kiếm bằng tên đội tuyển khác.
          </p>
        </div>
      )}
    </div>
  );
}

export default MatchList;
