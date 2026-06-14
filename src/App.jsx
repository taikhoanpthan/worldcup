import React, { useState, useEffect, useCallback } from "react";

import Navbar from "./components/Navbar";
import MatchList from "./components/MatchList";
import HistoryTable from "./components/HistoryTable";
import MatchModal from "./components/MatchModal";

import { getWorldCupMatches } from "./services/matchService";

function App() {
  const [activeTab, setActiveTab] = useState("current");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [error, setError] = useState("");

  const fetchMatches = useCallback(async () => {
    try {
      setError("");

      const data = await getWorldCupMatches();

      if (Array.isArray(data)) {
        setMatches(data);
        setLastUpdate(new Date());
      }
    } catch (err) {
      console.error(err);

      setError("Không thể tải dữ liệu World Cup 2026.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatches();

    const interval = setInterval(() => {
      fetchMatches();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchMatches]);

  // ESC đóng modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedMatch(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Khóa scroll khi mở modal
  useEffect(() => {
    if (selectedMatch) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedMatch]);

  const liveMatches = matches.filter((m) => m.status === "LIVE").length;

  const finishedMatches = matches.filter((m) => m.status === "Đã đá").length;

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[160px]" />

        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[160px]" />

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-500/10 blur-[180px]" />
      </div>

      <div className="relative z-10">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* STATUS BAR */}
          <div className="mb-8 flex flex-wrap gap-4 items-center justify-between">
            {lastUpdate && (
              <div className="text-xs text-slate-500">
                Cập nhật lúc{" "}
                <span className="text-slate-300">
                  {lastUpdate.toLocaleTimeString("vi-VN")}
                </span>
              </div>
            )}
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-6 rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">
              {error}
            </div>
          )}

          {/* CONTENT */}
          {activeTab === "current" ? (
            <MatchList
              matches={matches}
              loading={loading}
              onSelectMatch={setSelectedMatch}
            />
          ) : (
            <HistoryTable matches={matches} />
          )}
        </main>

        {/* MODAL */}
        {selectedMatch && (
          <MatchModal
            match={selectedMatch}
            onClose={() => setSelectedMatch(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
