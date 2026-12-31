export function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateConsecutiveStreak(historyDates = [], referenceDate = new Date()) {
  if (!historyDates.length) return 0;
  const uniqueDates = new Set(historyDates.map((d) => String(d).slice(0, 10)));
  const cursor = new Date(referenceDate);

  // If today isn't completed yet, allow checking from yesterday so active streaks don't drop mid-day
  if (!uniqueDates.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (uniqueDates.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
