import { LIFESTYLE } from '@/data/options';
import type { Lifestyle } from '@/lib/profile';

type Topic = keyof Lifestyle;
type AnswerLists = { [Key in Topic]?: Partial<Record<Lifestyle[Key], Lifestyle[Key][]>> };

const WEIGHTS: Record<Topic, number> = {
  cleaning: 15,
  sleep: 10,
  smoking: 5,
  drinking: 5,
  diet: 5,
  pets: 5,
};

/** Strict answers, and what each won't accept in the other person. */
const REFUSES: AnswerLists = {
  sleep: { early_same: ['late_same', 'late_any'], late_same: ['early_same', 'early_any'] },
  cleaning: { spotless: ['tidy', 'relaxed'] },
  smoking: { no_strict: ['outside', 'smoker'] },
  drinking: { no_strict: ['occasional', 'often'] },
  diet: { veg_strict: ['egg', 'nonveg'] },
  pets: { none: ['have'] },
};

/** Pairs that aren't a conflict but aren't a full match either. */
const HALF: AnswerLists = {
  sleep: { early_any: ['late_any'], flexible: ['early_same', 'late_same'] },
  cleaning: { tidy: ['relaxed'] },
  diet: { vegan: ['egg', 'nonveg'] },
  pets: { have: ['some'] },
};

/** True if the pair is listed, whichever of the two people gave which answer. */
function listed(lists: AnswerLists, topic: Topic, a: string, b: string): boolean {
  const list = lists[topic] as Record<string, string[] | undefined> | undefined;
  return Boolean(list?.[a]?.includes(b) || list?.[b]?.includes(a));
}

export type Conflict = {
  topic: string;
  /** The two answers as worded in the app, to show side by side. */
  mine: string;
  theirs: string;
};

/**
 * The lifestyle part of the compatibility score: up to 45 of the 100 points.
 * Budget and location join it in milestone 3.
 */
export function scoreLifestyle(me: Lifestyle, other: Lifestyle) {
  let points = 0;
  const conflicts: Conflict[] = [];

  for (const { key, topic, options } of LIFESTYLE) {
    const mine = me[key];
    const theirs = other[key];
    if (listed(REFUSES, key, mine, theirs)) {
      const wording = (value: string) => options.find((option) => option.value === value)!.label;
      conflicts.push({ topic, mine: wording(mine), theirs: wording(theirs) });
    } else {
      points += WEIGHTS[key] * (listed(HALF, key, mine, theirs) ? 0.5 : 1);
    }
  }

  return { points, conflicts };
}
