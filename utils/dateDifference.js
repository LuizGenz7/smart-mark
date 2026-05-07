export const getDateDifference = (startISO, endISO) => {
  const start = new Date(startISO);
  const end = new Date(endISO);



  const diffMs = end - start; // difference in milliseconds

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return days;
};


export function parseDDMMYYYY(dateStr) {
  const [day, month, year] = dateStr.split("-").map(Number);

  // JS months are 0-based (0 = January)
  return new Date(year, month - 1, day);
}

export const formatDate = (dateStr) => {
  const [year, month, day] = dateStr.split("-");
  return `${day}-${month}-${year}`;
}

export function getTodayFromISO(d) {
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

export function compareDates(dateA, dateB) {
  const d1 = parseDDMMYYYY(dateA);
  const d2 = parseDDMMYYYY(dateB);
  return d1 < d2;
}