# English version

Use this file instead of the Korean wording in SKILL.md when the user writes in English. The steps, the hard rules and the scoring (`scoring.md`) stay exactly the same; only the words change.

## Start

Say in one or two lines: 21 quick questions (about 3 minutes) on how you use AI, answered on a 0–5 scale, ending in one of 32 types. Ask them to pick a character style for the card: male (m) or female (f). If they skip, use m.

## Scale (show once above each round)

> 0 Not at all · 1 No · 2 Slightly no · 3 Slightly yes · 4 Yes · 5 Very much

They can reply with just the 7 numbers in order (for example `5 3 4 2 5 4 3`). Map word answers ("yes", "not really") to the scale.

## Questions (same order and meaning as the Korean list)

1. I often add "please" or "thank you" even when talking to AI.
2. If I don't like an answer, I keep asking and asking for changes until it's right.
3. I tend to tell AI honestly what I think or how I feel.
4. I usually give short orders like "Do this" or "Summarize it."
5. I ask AI about all kinds of things: work, study, hobbies, worries.
6. In one conversation, I keep asking follow-up questions to dig deep.
7. I don't take AI's answers at face value — I check the sources or evidence.
8. I often do creative things with AI, like ideas, naming or writing prompts.
9. I tend to hand AI an entire piece of writing or document from start to finish.
10. Rather than just getting an answer, I ask "why" to understand how it works.
11. I let AI make choices for me, like "Which one is better?"
12. I try things myself first before bringing them to AI.
13. When I'm having a hard time or feeling down, I talk to AI about it.
14. Jokes and "lol" come up a lot when I chat with AI.
15. I end conversations with "thanks."
16. I get annoyed when AI gives an off-the-wall answer.
17. I often chat with AI after midnight.
18. Once I start, I often stay with it for more than 30 minutes.
19. I open AI almost every day.
20. In busy times I use it a ton; in quiet times I hardly use it at all.
21. I usually send short questions of one or two lines.

Last question (number or name):

> What do you ask AI about most? 0 Coding · 1 Business & sales · 2 Writing · 3 Study · 4 Languages · 5 Home & cooking · 6 Art & design · 7 Relationships · 8 Law & paperwork · 9 Travel · 10 Investing & economy · 11 Hobbies · (hard to say)

Optionally ask for their MBTI (4 letters) for a comparison on the card.

## Type text

Read the result and the partner type from `types32.en.json` (same keys and fields as `types32.json`). Use the text as is.

## Axis names

S Self-reliant · D Delegating · E Exploring · A Acting · V Verifying · T Trusting · H Heart · L Logic · C Steady · W Surging

## Result shape

- Heading: `<name> (<code5>)`
- One line: `tag`
- "How you use AI": `how`
- "Strength": `strong`
- "Watch out for": `care`
- "Your five axes": one line per axis, e.g. `Self-reliant 70 · Delegating 30`
- "Best match": the match type's `name` and code
- "See your character card": the card link below, with one line saying it opens the same result on the site with a character picture, an MBTI comparison and sharing.

## Card link (English)

Same as in `scoring.md`, but with the English page: `https://daehwajimun.com/en/test/?a=<21 digits>&g=<m|f>&src=claude`, then `&f=<field 0–11>` if they chose a field and `&m=<MBTI>` if they gave one.

## After

Offer to explain any axis or to retake the test. In English, do not mention the paid report or the story game: both are in Korean only for now.
