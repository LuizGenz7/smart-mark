export const formatDate = (date) => {

  const d = String(date.getDate()).padStart(2, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const y = date.getFullYear();

  return `${d}/${m}/${y}`;
};


export const formatDateDDMMYYYYString = (dateStr) => {
  if (!dateStr) return "";

  const [day, month, year] = dateStr.split("-").map(Number);

  const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
  ];

  if (!day || !month || !year) return "";

  const monthName = months[month - 1];

  const formattedDay = String(day).padStart(2, "0");

  return `${formattedDay} ${monthName} ${year}`;
};