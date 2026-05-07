export function getMonthName(dateStr) {
  const [d,m,y] = dateStr.split('-');
  const newDate = `${y}-${m}-${d}`;
  
  const date = new Date(newDate);
  // Using Intl.DateTimeFormat for locale-safe month name
  return new Intl.DateTimeFormat("en-US", { month: "long" }).format(date);
}