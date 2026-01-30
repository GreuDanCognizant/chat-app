export default function formatDateNow() {
  const date = new Date();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayName = days[date.getDay()];

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const time =date.getHours()+":"+date.getMinutes();


  return `${dayName} ${day}.${month},${time}`;
}
