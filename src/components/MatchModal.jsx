import React, { useEffect } from "react";
import {
  X,
  Clock3,
  MapPin,
  ShieldAlert,
  Trophy,
  Flag,
  Wifi,
  CheckCircle2,
} from "lucide-react";

function MatchModal({ match, onClose }) {
  if (!match) return null;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const status = String(match?.status || "").toUpperCase();

  const isLive = status === "LIVE" || status === "IN_PLAY";

  const isFinished = status === "FINISHED" || status === "FT";

  const isScheduled = status === "SCHEDULED" || status === "NS";

  const getEventEmoji = (event) => {
    if (event.type === "Goal") return "⚽";
    if (event.detail === "Yellow Card") return "🟨";
    if (event.detail === "Red Card") return "🟥";
    return "•";
  };

  console.log("Current Match:", match);
  console.log("Current Status:", status);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
      <div className="absolute inset-0" onClick={onClose} />

      <div
        className="
          relative
          w-full
          max-w-4xl
          overflow-hidden
          rounded-[32px]
          border
          border-slate-800
          bg-slate-950
          shadow-[0_0_80px_rgba(0,0,0,0.8)]
        "
      >
        {/* NEON */}
        <div
          className={`absolute inset-0 opacity-20 ${
            isLive
              ? "bg-[radial-gradient(circle_at_center,rgba(239,68,68,.25),transparent_60%)]"
              : "bg-[radial-gradient(circle_at_center,rgba(59,130,246,.15),transparent_60%)]"
          }`}
        />

        {/* HEADER */}
        <div className="relative px-8 py-6 border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="flex justify-between items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-xs font-bold">
                <Trophy size={14} />
                FIFA WORLD CUP 2026
              </div>

              <h2 className="mt-3 text-2xl font-black text-white">
                {match.group}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="
                w-11 h-11
                rounded-xl
                bg-slate-800
                hover:bg-slate-700
                flex
                items-center
                justify-center
                transition-all
              "
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="relative p-8">
          {/* STATUS */}
          <div className="flex justify-center mb-10">
            {isLive ? (
              <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
                <Wifi size={15} />
                LIVE
              </div>
            ) : isFinished ? (
              <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <CheckCircle2 size={15} />
                FULL TIME
              </div>
            ) : (
              <div className="px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
                CHƯA THI ĐẤU
              </div>
            )}
          </div>

          {/* SCOREBOARD */}
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* HOME */}
            <div className="text-center">
              <img
                src={match.logo1}
                alt={match.team1}
                className="w-28 h-28 object-contain mx-auto"
              />

              <h3 className="mt-4 text-xl font-bold text-white">
                {match.team1}
              </h3>
            </div>

            {/* SCORE */}
            <div className="text-center">
              {match.score1 !== null ? (
                <>
                  <div className="text-7xl md:text-8xl font-black tracking-tight text-white">
                    {match.score1}

                    <span className="mx-4 text-amber-400">:</span>

                    {match.score2}
                  </div>

                  <p
                    className={`mt-3 text-xs tracking-[0.3em] font-bold ${
                      isLive ? "text-red-400 animate-pulse" : "text-slate-500"
                    }`}
                  >
                    {isLive ? "LIVE SCORE" : "FULL TIME"}
                  </p>
                </>
              ) : (
                <>
                  <div className="text-6xl font-black text-slate-300">VS</div>

                  <p className="mt-3 text-slate-500 text-xs">SCHEDULED</p>
                </>
              )}
            </div>

            {/* AWAY */}
            <div className="text-center">
              <img
                src={match.logo2}
                alt={match.team2}
                className="w-28 h-28 object-contain mx-auto"
              />

              <h3 className="mt-4 text-xl font-bold text-white">
                {match.team2}
              </h3>
            </div>
          </div>

          {/* INFO */}
          <div className="grid md:grid-cols-2 gap-4 mt-10">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-center gap-2 text-slate-400 mb-2">
                <Clock3 size={16} />

                <span className="text-xs uppercase">Thời gian</span>
              </div>

              <p className="font-semibold text-white">{match.date}</p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-center gap-2 text-slate-400 mb-2">
                <MapPin size={16} />

                <span className="text-xs uppercase">Sân vận động</span>
              </div>

              <p className="font-semibold text-white">{match.stadium}</p>
            </div>
          </div>

          {/* TIMELINE */}
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-5">
              <Flag size={18} className="text-amber-400" />

              <h3 className="font-bold text-white">Diễn biến trận đấu</h3>
            </div>

            {match.events?.length ? (
              <div className="space-y-3">
                {match.events.map((event, index) => (
                  <div
                    key={index}
                    className="
                      rounded-2xl
                      border
                      border-slate-800
                      bg-slate-900/50
                      p-4
                      flex
                      items-center
                      gap-4
                    "
                  >
                    <div className="text-2xl">{getEventEmoji(event)}</div>

                    <div className="font-bold text-amber-400 w-14">
                      {event.time.elapsed}'
                    </div>

                    <div>
                      <p className="text-white font-semibold">
                        {event.player?.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {event.team?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-12 text-center">
                <ShieldAlert
                  size={40}
                  className="mx-auto text-slate-600 mb-4"
                />

                <h4 className="text-lg font-bold text-white">
                  Chưa có dữ liệu
                </h4>

                <p className="text-slate-500 mt-2">
                  Diễn biến trận đấu sẽ xuất hiện tại đây.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MatchModal;
