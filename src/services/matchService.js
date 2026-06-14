const BASE_URL =
  "https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard";

export const getWorldCupMatches = async () => {
  try {
    const res = await fetch(BASE_URL);

    if (!res.ok) {
      throw new Error("Không lấy được dữ liệu");
    }

    const data = await res.json();

    console.log("========== ESPN RAW DATA ==========");
    console.log(data);

    const matches = (data.events || []).map((event) => {
      const competition = event.competitions?.[0];

      const home = competition?.competitors?.find(
        (c) => c.homeAway === "home"
      );

      const away = competition?.competitors?.find(
        (c) => c.homeAway === "away"
      );

      const statusType = event.status?.type;

      // ===== FIX STATUS CHUẨN =====
      let status = "SCHEDULED";

      if (statusType?.completed || statusType?.state === "post") {
        status = "FINISHED";
      } else if (statusType?.state === "in") {
        status = "LIVE";
      }

      return {
        id: event.id,

        group:
          competition?.notes?.[0]?.headline ||
          competition?.stage?.name ||
          "World Cup 2026",

        date: new Date(event.date).toLocaleString("vi-VN"),

        team1: home?.team?.displayName || "Home",
        team2: away?.team?.displayName || "Away",

        logo1: home?.team?.logo || "",
        logo2: away?.team?.logo || "",

        score1:
          home?.score !== undefined ? Number(home.score) : null,

        score2:
          away?.score !== undefined ? Number(away.score) : null,

        stadium:
          competition?.venue?.fullName || "Đang cập nhật",

        status,

        events: [],

        rawStatus: statusType,
      };
    });

    // ===== SORT: LIVE -> SCHEDULED -> FINISHED =====
    matches.sort((a, b) => {
      const order = {
        LIVE: 0,
        SCHEDULED: 1,
        FINISHED: 2,
      };

      return order[a.status] - order[b.status];
    });

    console.table(
      matches.map((m) => ({
        match: `${m.team1} vs ${m.team2}`,
        status: m.status,
      }))
    );

    return matches;
  } catch (error) {
    console.error("MATCH SERVICE ERROR:", error);
    return [];
  }
};