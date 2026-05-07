export function getGreeting() {
  const hour = new Date().getHours();

  // 🌅 Morning (5am - 11:59am)
  if (hour >= 5 && hour < 12) {
    const morning = [
      "Morning",
      "Good morning",
      "Rise up",
      "Fresh morning",
      "Bright morning"
    ];
    return pick(morning);
  }

  // ☀️ Afternoon (12pm - 5:59pm)
  if (hour >= 12 && hour < 18) {
    const afternoon = [
      "Afternoon",
      "Good afternoon",
      "Keep going",
      "Stay sharp",
      "Good day"
    ];
    return pick(afternoon);
  }

  // 🌙 Evening (6pm - 8:59pm)
  if (hour >= 18 && hour < 21) {
    const evening = [
      "Evening",
      "Good evening",
      "Wind down",
      "Relax time",
      "Peaceful evening"
    ];
    return pick(evening);
  }

  // 🌙 Night (9pm - 4:59am)
  const night = [
    "Night",
    "Good night",
    "Late night",
    "Rest well",
    "Sleep tight"
  ];
  return pick(night);
}

// helper
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}