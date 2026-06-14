import React from "react";
import {
  Trophy,
  CalendarDays,
  History,
  Globe2,
  Users,
  Radio,
} from "lucide-react";

function Navbar({ activeTab, setActiveTab }) {
  return (
    <header className="relative overflow-hidden border-b border-slate-800 bg-[#050816]">

      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.15),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(59,130,246,0.12),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(168,85,247,0.10),transparent_40%)]" />

      {/* Grid */}
      <div
        className="
          absolute inset-0 opacity-[0.04]
          bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)]
          bg-[size:40px_40px]
        "
      />

      <div className="relative max-w-7xl mx-auto px-4 py-14">

        {/* LIVE BADGE */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 backdrop-blur-xl">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-400 text-xs font-bold tracking-wider">
              LIVE MATCH CENTER
            </span>
          </div>
        </div>

        {/* HERO */}
        <div className="text-center">

          <div
            className="
              inline-flex
              items-center
              justify-center
              w-24
              h-24
              rounded-[28px]
              bg-gradient-to-br
              from-amber-500/20
              to-yellow-500/5
              border
              border-amber-500/20
              backdrop-blur-xl
              shadow-[0_0_50px_rgba(251,191,36,0.15)]
              mb-6
            "
          >
            <Trophy
              className="text-amber-400"
              size={44}
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight">

            <span className="text-white">
              WORLD CUP
            </span>

            <span
              className="
                block
                mt-2
                bg-gradient-to-r
                from-amber-300
                via-orange-400
                to-yellow-500
                bg-clip-text
                text-transparent
              "
            >
              2026
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-5 text-slate-400 text-sm md:text-base leading-relaxed">
            Theo dõi lịch thi đấu, tỷ số trực tiếp, kết quả,
            bảng đấu và hành trình chinh phục chiếc cúp vàng
            danh giá nhất hành tinh.
          </p>

          <div className="flex justify-center gap-3 mt-6 flex-wrap">

            <div className="px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-semibold">
              🇺🇸 USA
            </div>

            <div className="px-4 py-2 rounded-full border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-semibold">
              🇨🇦 CANADA
            </div>

            <div className="px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-semibold">
              🇲🇽 MEXICO
            </div>

          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">

          <div className="group rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-5 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(251,191,36,0.08)]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-xs uppercase">
                Giải đấu
              </span>
              <Trophy
                size={18}
                className="text-amber-400"
              />
            </div>

            <h3 className="text-white font-bold mt-3 text-xl">
              FIFA
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              World Cup
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-5 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-xs uppercase">
                Mùa giải
              </span>
              <CalendarDays
                size={18}
                className="text-blue-400"
              />
            </div>

            <h3 className="text-white font-bold mt-3 text-xl">
              2026
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Summer Edition
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-5 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(6,182,212,0.08)]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-xs uppercase">
                Chủ nhà
              </span>
              <Globe2
                size={18}
                className="text-cyan-400"
              />
            </div>

            <h3 className="text-white font-bold mt-3">
              3 Quốc Gia
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              USA • Canada • Mexico
            </p>
          </div>

          <div className="group rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-5 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-xs uppercase">
                Đội tuyển
              </span>
              <Users
                size={18}
                className="text-emerald-400"
              />
            </div>

            <h3 className="text-white font-bold mt-3 text-xl">
              48
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Quốc gia tham dự
            </p>
          </div>

        </div>

        {/* NAVIGATION */}
        <div className="flex justify-center mt-12">

          <div
            className="
              flex
              rounded-2xl
              border
              border-slate-800
              bg-slate-900/70
              backdrop-blur-xl
              p-1.5
            "
          >
            <button
              onClick={() => setActiveTab("current")}
              className={`flex items-center gap-2 px-7 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "current"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-[0_0_30px_rgba(251,191,36,0.25)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Radio size={16} />
              Trận đấu
            </button>

            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-2 px-7 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "history"
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-[0_0_30px_rgba(251,191,36,0.25)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <History size={16} />
              Lịch sử
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}

export default Navbar;