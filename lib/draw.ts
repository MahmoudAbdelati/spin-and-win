// The prize draw. Server only: app/actions.ts is the one file that imports it.
// The browser never picks a result. It only animates the wheel to the prize the server sends.
// "server-only" makes the build fail with a clear message if browser code ever imports this file.
import "server-only";
import { randomInt } from "node:crypto";
import { NO_WIN, PRIZES, type Prize } from "./prizes";

/**
 * Turn a roll from 0 to 99 into a prize by walking the odds in order:
 * 0-1 year of Bowlful (2), 2-9 treat bag (8), 10-29 15% off (20), 30-99 not this time (70).
 * Kept separate from the random part so it can be tested with every roll.
 */
export function prizeForRoll(roll: number): Prize {
  let upTo = 0;
  for (const prize of PRIZES) {
    upTo += prize.chanceIn100;
    if (roll < upTo) return prize;
  }
  return NO_WIN;
}

/**
 * Pick a prize. crypto.randomInt is a random number a visitor can't predict,
 * unlike Math.random, whose next numbers can be worked out from earlier ones.
 */
export function drawPrize(): Prize {
  return prizeForRoll(randomInt(100));
}
