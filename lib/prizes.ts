// The one place that holds prizes and odds. Thursday's server-side draw reads this same list.
// Odds are "chances in 100 spins" and must add up to 100 (the lose slice included).

export type PrizeId = "year-of-bowlful" | "treat-bag" | "discount-15" | "no-win";

export type Prize = {
  id: PrizeId;
  name: string;
  description: string;
  chanceIn100: number;
};

export const PRIZES: readonly Prize[] = [
  {
    id: "year-of-bowlful",
    name: "A year of Bowlful dinners",
    description: "Dinner for your dog or cat for 12 months.",
    chanceIn100: 2,
  },
  {
    id: "treat-bag",
    name: "Bowlful treat bag",
    description: "A bag of crunchy chicken bites.",
    chanceIn100: 8,
  },
  {
    id: "discount-15",
    name: "15% off code",
    description: "Money off your next Bowlful order.",
    chanceIn100: 20,
  },
  {
    id: "no-win",
    name: "Not this time",
    description: "No prize today. You can play again tomorrow.",
    chanceIn100: 70,
  },
];

// Safety check: stop the app at start-up if someone edits the odds and they no longer add up to 100.
const total = PRIZES.reduce((sum, p) => sum + p.chanceIn100, 0);
if (total !== 100) {
  throw new Error(`Prize odds must add up to 100, but they add up to ${total}. Check lib/prizes.ts.`);
}

export const WINNING_PRIZES = PRIZES.filter((p) => p.id !== "no-win");
export const NO_WIN = PRIZES.find((p) => p.id === "no-win")!;
