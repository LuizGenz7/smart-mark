import { parseDDMMYYYY } from "@/utils/dateDifference";

export function buildWeeklySections(monthData, start, end, pupils) {
  if (!monthData?.records) return [];

  const validPupilIds = new Set(pupils.map(p => String(p.id)));

  const startDate = parseDDMMYYYY(start);
  const endDate = parseDDMMYYYY(end);

  // 1. FILTER DAYS IN RANGE
  const filteredDays = monthData.records.filter(day => {
    const d = parseDDMMYYYY(day.date);
    return d >= startDate && d <= endDate;
  });

  // 2. SORT DAYS
  filteredDays.sort((a, b) => a.date.localeCompare(b.date));

  const weekly = {};

  filteredDays.forEach(day => {
    const dateObj = parseDDMMYYYY(day.date);

    const diff = Math.floor((dateObj - startDate) / (1000 * 60 * 60 * 24));
    const weekNo = Math.floor(diff / 7) + 1;

    const weekKey = `WEEK ${weekNo}`;

    if (!weekly[weekKey]) weekly[weekKey] = {};

    const dayName =
      ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dateObj.getDay()];

    if (!["Mon", "Tue", "Wed", "Thu", "Fri"].includes(dayName)) return;

    // ✅ IMPORTANT: day.data is ARRAY
    const pupilsData = day.data || [];

    pupilsData.forEach(({ id, status }) => {
      const pid = String(id);

      if (!validPupilIds.has(pid)) return;

      if (!weekly[weekKey][pid]) {
        weekly[weekKey][pid] = {
          Mon: null,
          Tue: null,
          Wed: null,
          Thu: null,
          Fri: null
        };
      }

      weekly[weekKey][pid][dayName] = status;
    });
  });

  // 3. CONVERT TO SECTIONLIST FORMAT
  const sections = Object.keys(weekly)
    .sort((a, b) => Number(a.split(" ")[1]) - Number(b.split(" ")[1]))
    .map(weekKey => ({
      title: weekKey,
      data: Object.keys(weekly[weekKey]).map(pid => ({
        id: `${weekKey}_${pid}`,
        pupilId: pid,
        days: weekly[weekKey][pid]
      }))
    }));

  return sections;
}
