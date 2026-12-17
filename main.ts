// Cat's Out-of-Office — one-line auto-reply a cat leaves while its owner
// is on vacation. Gate: UTF-8 text, 1-200 characters, not only whitespace.
// Judge (in order): on-subject OOO reply, genuinely funny, sounds like a
// cat (habits/priorities/self-importance), lands fast and pays off cleanly,
// fresh rather than a stock cat joke.
//
// Candidate generation: 24 lines across 5 idea families.
// Family A — takeover / new management:
//  A1. My human is on vacation. I am in charge now, so all meetings are
//      cancelled, naps are mandatory, and whoever brings tuna gets promoted.
//  A2. My human's on vacation. I've taken his chair, and your urgent email
//      will be sat on until he gets back.
//  A3. He's on vacation. I'm not his assistant, I'm his landlord, and rent
//      is due in salmon.
//  A4. While my human is away I have promoted myself. My first order is
//      that nobody orders me anything.
//  A5. Management update: the human is on vacation, the cat is management
//      now, and management is asleep on the reports.
// Family B — refusal / boundaries / forwarding:
//  B1. Auto-reply: my human is away and I do not take messages. I barely
//      take instructions, and I live here.
//  B2. For urgent matters, please contact the dog. He cares. I have seen
//      him care, and it looked exhausting.
//  B3. My owner is on vacation. If this is urgent, stare at it silently
//      for an hour; that is what I will be doing.
//  B4. I cannot forward your email. I can knock it off the desk, but the
//      desk is digital and I am furious about it.
//  B5. Out of office: he is on a beach, I am on his pillow, and neither
//      of us is checking this inbox.
// Family C — exposing the owner / hostage notes:
//  C1. My human left for vacation with a suitcase and no apology. Send
//      tuna and I will consider not sleeping in it when he returns.
//  C2. He said 'be good' and left. I have knocked his mug off the desk
//      to celebrate, and your email is next if it is urgent.
//  C3. My owner is away. He hid the treats before leaving, which tells
//      you everything about the trust in this house.
//  C4. Vacation update: he is getting sunburned somewhere. I am getting
//      his chair, his bed, and the good blanket. We both won.
// Family D — cat priorities (food, nap, box, keyboard):
//  D1. Auto-reply: my human is away, so I have claimed his keyboard.
//      Anything you send will be answered in 'asdfgh' and judged silently.
//  D2. My human is on vacation. Send no emails, only tuna; I will ignore
//      both equally, but the tuna smells better.
//  D3. He is away until Monday. Until then my calendar is nap, window,
//      nap, and sitting in a box that is too small on purpose.
//  D4. Out of office: the human is travelling, the food bowl is half
//      empty, and by cat law that is a famine. Act accordingly.
//  D5. My owner is on vacation and the sun patch moved. I have followed
//      it across the floor. This is my whole job now.
// Family E — deadpan status reports:
//  E1. Status: human on vacation, house quiet, one plant already down.
//      No further updates will be provided.
//  E2. He will return in a week. I will pretend I did not notice he left,
//      then sit on his suitcase so he cannot leave again.
//  E3. My human is away. I have inspected every closed door twice.
//      They remain closed. This is the report.
//  E4. Auto-reply from the cat: he is on vacation, I am on the counter
//      I am not allowed on, and we are both where we belong.
//  E5. While he is gone I am guarding the house by sleeping in the exact
//      centre of it, so nothing can happen without waking me.
//
// Scoring shortlist (subject / funny / cat-voice / punch / freshness, /5):
//  A1 tuna promotion   5/4/5/3/3  three beats, slightly list-like
//  A2 chair, sat on    5/5/5/5/4  concrete anchor, twist in last clause
//  A3 landlord salmon  5/4/5/4/5  fresh, but rent logic needs a beat
//  B2 contact the dog  4/4/4/4/4  funny, cat slightly offstage
//  C2 mug celebration  5/4/5/4/3  classic knock-it-off, a touch stock
//  D1 keyboard asdfgh  5/4/5/4/4  visual, quote marks slow the read
//  D2 tuna only        5/4/5/4/3  clean, tuna is the obvious cat token
//  E2 suitcase         5/4/5/3/4  sweet, payoff arrives late
//
// Pairwise among top 5 (A2, A3, D1, A1, B2):
//  A2 vs A3: A2 wins — 'sat on' is a physical cat act, instant picture;
//    A3's landlord line is cleverer but colder.
//  A2 vs D1: A2 wins — D1 needs the reader to decode 'asdfgh'; A2 lands
//    in one pass with no decoding.
//  A2 vs A1: A2 wins — A1 stacks three jokes and dilutes each; A2 has
//    one setup (chair) and one payoff (sat on).
//  A2 vs B2: A2 wins — B2's laugh belongs to the dog; A2 keeps the cat
//    as the author and the obstacle.
//  A3 vs D1: A3 wins on freshness. D1 vs A1: D1 wins on punch.
//  Winner: A2.
//
// Compressing the winner three ways, punchline intact:
//  v1 (long):  My human is on vacation, so I have taken his chair. All
//              urgent emails will be sat on, stared at, and ignored
//              until he returns home.
//  v2 (mid):   My human is on vacation. I have taken his chair, and your
//              urgent email will be sat on until he returns.
//  v3 (short): My human's on vacation. I've taken his chair, and your
//              urgent email will be sat on until he gets back.
// Ship v3: shortest, concrete chair anchor, deadpan twist ('sat on')
// in the final clause, no jargon, cat voice throughout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My human's on vacation. I've taken his chair, and your urgent email will be sat on until he gets back.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
}

main();
