export function filterDayByPupils(day, validPupilIds) {
  if (!day.pupils) return day;
  const filteredPupils = {};
  for (const pupilId in day.pupils) {
    if (validPupilIds.has(pupilId)) {
      filteredPupils[pupilId] = day.pupils[pupilId];
    }
  }
  return { ...day, pupils: filteredPupils };
}