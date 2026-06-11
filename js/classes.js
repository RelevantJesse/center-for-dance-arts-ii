// Single source of truth for the class catalog. Used by the schedule,
// registration, and payments pages. `tuition` is monthly, in USD.
var CDA_CLASSES = [
  { id: "pre-ballet-sat", name: "Pre-Ballet", style: "Ballet", day: "Saturday", time: "9:00 AM", duration: "45 min", teacher: "Ms. Elena", ages: "3–5", tuition: 55 },
  { id: "ballet-1-mon", name: "Ballet I", style: "Ballet", day: "Monday", time: "4:30 PM", duration: "60 min", teacher: "Ms. Elena", ages: "6–8", tuition: 65 },
  { id: "ballet-2-tue", name: "Ballet II", style: "Ballet", day: "Tuesday", time: "5:00 PM", duration: "75 min", teacher: "Mr. Davis", ages: "9–11", tuition: 75 },
  { id: "ballet-3-wed", name: "Ballet III", style: "Ballet", day: "Wednesday", time: "5:30 PM", duration: "90 min", teacher: "Ms. Marchetti", ages: "12–14", tuition: 85 },
  { id: "ballet-4-thu", name: "Ballet IV", style: "Ballet", day: "Thursday", time: "6:00 PM", duration: "90 min", teacher: "Ms. Marchetti", ages: "14+", tuition: 90 },
  { id: "pointe-thu", name: "Pointe", style: "Ballet", day: "Thursday", time: "7:30 PM", duration: "60 min", teacher: "Ms. Marchetti", ages: "By invitation", tuition: 70 },
  { id: "adult-ballet-tue", name: "Adult Ballet", style: "Ballet", day: "Tuesday", time: "7:00 PM", duration: "60 min", teacher: "Mr. Davis", ages: "18+", tuition: 60 },
  { id: "contemporary-mon", name: "Contemporary", style: "Contemporary", day: "Monday", time: "6:00 PM", duration: "75 min", teacher: "Ms. Reyes", ages: "12+", tuition: 75 },
  { id: "lyrical-wed", name: "Lyrical", style: "Contemporary", day: "Wednesday", time: "7:15 PM", duration: "60 min", teacher: "Ms. Reyes", ages: "10+", tuition: 70 },
  { id: "jazz-jr-tue", name: "Jazz Junior", style: "Jazz", day: "Tuesday", time: "4:00 PM", duration: "60 min", teacher: "Mr. Cole", ages: "7–10", tuition: 65 },
  { id: "jazz-sr-thu", name: "Jazz Senior", style: "Jazz", day: "Thursday", time: "4:30 PM", duration: "75 min", teacher: "Mr. Cole", ages: "11+", tuition: 75 },
  { id: "tap-1-fri", name: "Tap I", style: "Tap", day: "Friday", time: "4:30 PM", duration: "60 min", teacher: "Ms. Whitfield", ages: "6–9", tuition: 65 },
  { id: "tap-2-fri", name: "Tap II", style: "Tap", day: "Friday", time: "5:45 PM", duration: "60 min", teacher: "Ms. Whitfield", ages: "10+", tuition: 70 },
  { id: "hiphop-sat", name: "Hip Hop", style: "Hip Hop", day: "Saturday", time: "11:00 AM", duration: "60 min", teacher: "Mr. Cole", ages: "8+", tuition: 65 }
];

var CDA_REGISTRATION_FEE = 25;

var CDA_DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function cdaFormatMoney(amount) {
  return "$" + amount.toFixed(2);
}
