import React from "react";
import {
  Trophy,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

function HistoryTable({ matches = [] }) {
  const finishedMatches = matches.filter(
    (match) =>
      match.status === "Đã đá" ||
      match.status === "FT" ||
      match.status === "FINISHED" ||
      match.status === "Kết thúc"
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>
          <h2 className="text-3xl font-black text-white">
            Kết quả World Cup 2026
          </h2>

          <p className="text-slate-400 mt-2">
            Các trận đấu đã hoàn thành
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <CheckCircle2
            size={18}
            className="text-emerald-400"
          />

          <span className="text-emerald-400 font-semibold">
            {finishedMatches.length} trận
          </span>
        </div>
      </div>

      {finishedMatches.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-12 text-center">

          <Trophy
            size={50}
            className="mx-auto text-slate-600 mb-4"
          />

          <h3 className="text-xl font-bold text-white">
            Chưa có trận nào kết thúc
          </h3>

          <p className="text-slate-500 mt-2">
            Kết quả sẽ xuất hiện tại đây khi các trận đấu hoàn thành.
          </p>
        </div>
      ) : (
        <div className="grid gap-5">

          {finishedMatches.map((match) => (
            <div
              key={match.id}
              className="
                rounded-3xl
                border
                border-slate-800
                bg-slate-900/60
                backdrop-blur-xl
                p-6
                hover:border-amber-500/20
                transition-all
              "
            >
              {/* TOP */}
              <div className="flex justify-between items-center mb-5">

                <span className="text-xs uppercase tracking-wider text-slate-500">
                  {match.group}
                </span>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                  KẾT THÚC
                </span>
              </div>

              {/* MATCH */}
              <div className="grid grid-cols-3 items-center gap-4">

                <div className="text-center">
                  <img
                    src={match.logo1}
                    alt={match.team1}
                    className="w-16 h-16 mx-auto object-contain"
                  />

                  <h3 className="mt-2 font-semibold text-white">
                    {match.team1}
                  </h3>
                </div>

                <div className="text-center">

                  <div className="text-4xl font-black text-white">
                    {match.score1}
                    <span className="mx-3 text-slate-600">
                      :
                    </span>
                    {match.score2}
                  </div>

                  <div className="mt-2 text-xs text-slate-500">
                    FULL TIME
                  </div>

                </div>

                <div className="text-center">
                  <img
                    src={match.logo2}
                    alt={match.team2}
                    className="w-16 h-16 mx-auto object-contain"
                  />

                  <h3 className="mt-2 font-semibold text-white">
                    {match.team2}
                  </h3>
                </div>
              </div>

              {/* INFO */}
              <div className="grid md:grid-cols-2 gap-4 mt-6">

                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <CalendarDays size={16} />
                  {match.date}
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <MapPin size={16} />
                  {match.stadium}
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HistoryTable;