---
name: narrative-game
description: Use to create a brand new clicker/narrative game (a new app in apps/<gameId>/) or to extend an existing one by mapping a narrative outline ("trame narrative") onto resources, actions, upgrades, quests, story nodes, theme tokens, and i18n keys. TRIGGER when the user provides a story outline / chapter list / arc and asks to scaffold or expand a game. SKIP for non-narrative changes (engine bug fixes, UI tweaks, dependency upgrades). Enforces scenario depth — beat-sheet expansion, act structure, and minimum content sizing.
---

# Narrative Game Authoring

This repo is a pnpm monorepo built around a reusable, content-driven engine
(`packages/engine`). Each game lives at `apps/<gameId>/` and is defined entirely
through a `GameDefinition` object. This skill turns a narrative outline into
a working `GameDefinition` plus i18n files.

## Required inputs (ask the user if missing)

Before writing anything, you MUST have:

1. **Game id** (kebab-case, e.g. `golden-tide`). Used as folder name and `meta.id`.
2. **Mode**: `create` (new app) or `extend` (modify an existing `apps/<id>/`).
3. **Narrative outline** — the trame. Acceptable forms:
   - A list of chapters/beats with the order they unlock
   - A short synopsis the user wants you to expand into beats
   - Existing partial files to weave new content into
4. **Theme direction** (optional): mood / palette hints. Default to neutral if absent.
5. **Locales**: confirm `fr` is the reference. Add `en` stubs unless the user opts out.

If anything in 1–3 is unclear, use `AskUserQuestion` BEFORE editing files. Don't
guess the trame — narrative content is the one thing that must come from the user.
A short trame is NOT a blocker: expanding it is your job (step 2 below). What must
come from the user is the premise, the tone, and the major beats — not the volume.

## Workflow

### 1. Anchor on existing patterns

Read the reference implementation before writing anything new:

- `apps/hello-world/src/game/index.ts` — how a `GameDefinition` is composed
- `apps/hello-world/src/game/{resources,actions,upgrades,quests,story,theme}.ts`
- `apps/hello-world/src/game/i18n/{fr,en,index}.ts`
- `apps/hello-world/package.json` — deps and scripts to mirror
- `apps/hello-world/vite.config.ts` — PWA + manifest (lang and theme color come from the new game's theme/locale)
- `apps/hello-world/tsconfig.json`, `apps/hello-world/index.html`, `apps/hello-world/src/main.tsx`, `apps/hello-world/src/GameRoot.tsx`

Read the engine surface so you use the right primitives:

- `packages/engine/src/types/index.ts` (re-exports everything)
- `packages/engine/src/types/condition.ts` — Condition DSL
- `packages/engine/src/types/effect.ts` — Effect DSL
- `packages/engine/src/types/modifier.ts` — Modifier targets (incl. `tickRate` for passive income)
- `packages/engine/src/validate.ts` — what the validator checks

### 2. Expand the trame into a beat sheet

Never map a raw synopsis straight to entities — the result is always too thin.
First expand the trame into a **beat sheet**, then implement the beat sheet.

Structure every scenario as **acts** (minimum 3, plus a prologue and an
epilogue). For each act, derive beats of these types:

- **pivot** — a mandatory story turn (new character, revelation, unlock). Drives the main quest chain.
- **reward** — the payoff after effort (quest completed, upgrade purchased).
- **ambient** — flavor with no mechanical stakes: the world reacting to grinding
  (`actionClickedAtLeast`), to hoarding (`resourceAtLeast`), to idling. These make the game feel alive.
- **foreshadow** — a hint of the next act, triggered late in the current act.

Expansion rules when the user gave only a synopsis or a bare chapter list:

- Each chapter/act gets **at least 6 beats**: 2–3 pivots, 1–2 rewards, 2+ ambient, 1 foreshadow.
- Invent connective tissue (secondary characters, places, recurring objects) freely,
  but keep every invention consistent with the user's premise and tone.
- Write the beat sheet as a table: `Act | Beat id | Type | Trigger idea | Engine primitive(s)`.

Present the beat sheet to the user for validation (via `AskUserQuestion` when a
question is warranted, e.g. two plausible tones). When running autonomously,
proceed with the beat sheet and include it in the end-of-task summary, flagging
what you invented.

### 3. Content sizing — floors, not targets

A shipped scenario must meet ALL of these floors. If the beat sheet lands below
a floor, expand the beat sheet (more ambient beats, a side quest, one more act) —
don't ship thin. Only the user can opt out of a floor, explicitly.

| Entity | Floor | Notes |
|---|---|---|
| Acts | 3 + prologue + epilogue | Epilogue includes a post-game "idle" node |
| Story nodes | 20 total, ≥ 6 per act | ≥ 1/3 ambient/foreshadow, not just pivots |
| Quests | 8 | 1 main-chain quest per act + ≥ 2 side quests overall |
| Resources | 6 | ≥ 1 late-game/prestige-flavored resource |
| Actions | 8 | ≥ 1 with `cooldownMs` (a "ritual" the player waits on) |
| Upgrades | 12 | ≥ 2 `repeatable`, ≥ 2 granting passive income (`tickRate` modifier) |
| Playtime | ~10–20 min per act | Tune with the cost curve (step 6) |

These floors exist because a GameDefinition with 5 quests and 10 one-line story
nodes plays out in a quarter of an hour and reads as a sketch, not a scenario.

### 4. Translate the beat sheet into engine primitives

For each beat in order, decide which engine entities express it.
The mapping is almost always one of these patterns — keep it boring and predictable:

| Narrative element                              | Engine primitive |
|------------------------------------------------|------------------|
| Player gains a new currency / vibe / stat      | `ResourceDefinition` (often gated by `visibleWhen`) |
| A new gesture the player can perform           | `ActionDefinition` (`yield`/`cost`/`visibleWhen`) |
| A ritual / slow gesture with weight            | `ActionDefinition` with `cooldownMs` |
| A power-up that reshapes the loop              | `UpgradeDefinition` whose `effects` include `addModifier` |
| Background hum / passive income                | `addModifier` with target `{ kind: 'tickRate', resourceId }` (units: per second) |
| An incremental grind upgrade                   | `UpgradeDefinition` with `repeatable: { max: N }` (modifiers stack per purchase) |
| An objective the player works toward           | `QuestDefinition` (`completeWhen`, `rewards`) |
| An optional detour / side objective            | `QuestDefinition` gated by a flag or `or` condition, off the main chain |
| A risky bargain / failure path                 | `QuestDefinition` with `failWhen` (e.g. `resourceAtMost` after a deadline flag) |
| A story moment / line of prose                 | `StoryNodeDefinition` (`triggerWhen`, optional `effects` to advance state) |
| Ambient flavor / world reacting to grinding    | `StoryNodeDefinition` triggered by `actionClickedAtLeast` or a resource threshold |
| A callback to an earlier choice/event          | Condition `flagEquals` reading a flag set earlier |
| A permanent flag set by an event               | `Effect: setFlag` inside a quest reward or story node |
| A second-act or third-act unlock               | A Condition: `and` of `storyNodeSeen` + resource thresholds + flags |

Rules of thumb:

- The story is **driven by conditions**, not a graph. Each `StoryNodeDefinition`
  has a `triggerWhen` and fires once. Use `storyNodeSeen` in subsequent nodes'
  `triggerWhen` to chain a linear arc.
- Use `flagEquals` for one-shot signals from quests/story (e.g. `'metStranger'`).
- **Every flag you set must be read** by at least one condition somewhere
  (a story node, a quest gate, an upgrade `visibleWhen`). A flag nothing reads
  is a beat you forgot to write — either wire it into a callback or drop it.
- Use `addModifier` (with a unique `sourceId`) for permanent buffs from upgrades —
  never mutate base values. This keeps refunds/reworks trivial.
- Numbers can be huge: pass them as strings (`'1e15'`) or numbers; the engine
  normalizes via `toDecimal`.
- **Always** include a `LocalizedKey` for every user-facing field, never literal text.

### 5. Write the prose

Story nodes carry the scenario — treat them as prose, not tooltips.

- **Pivot and reward nodes: 2–4 sentences.** One-liners are acceptable only for
  ambient beats. A pivotal beat told in one sentence reads as a placeholder.
- **Recurring characters with names.** Introduce at least one companion/mentor/rival
  in act 1 and have them reappear in every act. Give them a voice (quoted dialogue).
- **Callbacks.** Late-act nodes should reference earlier events explicitly
  (gate them with `flagEquals`/`storyNodeSeen` so the reference is always true).
- **Foreshadowing.** End each act with a node hinting at the next one.
- **Epilogue + post-game.** After the final quest, one closure node, then one
  "the world keeps turning" node for players who keep clicking (ambient trigger
  with a high threshold).
- Keep tense and person consistent (fr reference: usually « tu » + present).

### 6. Pacing & economy

"Longer" must come from the economy, not just from more text:

- **Cost curve**: each tier's entry cost ≈ 4–6× the previous tier's. If tier n
  is reachable in ~2 min of clicking, tier n+1 should take ~5–10 min of engaged play.
- **Passive income arrives in act 2** (or late act 1): at least one upgrade adds a
  `tickRate` modifier so the game becomes an idle game, not a pure clicker.
  Later acts should balance active clicking vs. waiting.
- **Repeatable upgrades** (`repeatable: { max: N }`) give the long tail: flat cost,
  stacking `add`/`mul` modifiers. Use `mul` sparingly (it compounds fast).
- **Cooldown actions** (`cooldownMs`) pace the late game: big yields the player
  plans around instead of spamming.
- Sanity-check the curve by playing the e2e test in your head: count the clicks
  each quest needs. If an act completes in under ~5 min of simulated play, raise
  costs or add an intermediate resource.

### 7. i18n keys: convention

Every user-facing string field (`Resource.name/description`, `Action.label/description`,
`Upgrade.name/description`, `Quest.name/description`, `StoryNode.body`) is a
`LocalizedKey`. Use this naming scheme strictly:

- `game:resource.<id>.name`, `game:resource.<id>.description`
- `game:action.<id>.label`, `game:action.<id>.description`
- `game:upgrade.<id>.name`, `game:upgrade.<id>.description`
- `game:quest.<id>.name`, `game:quest.<id>.description`
- `game:story.<id>.body`
- `ui:*` keys for chrome (mirror `apps/hello-world/src/game/i18n/fr.ts`)

The `fr.ts` dictionary is the **reference**: it MUST contain every key referenced
by the GameDefinition. `en.ts` is a stub — missing keys fall back to `fr`. The
validator (`validateGameDefinition`) and the i18n test will fail if a key is
missing in the reference locale.

### 8. Theme

Pick a palette consistent with the trame's mood. Define all 8 colors, 3 fonts,
3 radii, 5 spacing tokens (see `apps/hello-world/src/game/theme.ts`). Update the
manifest's `background_color` and `theme_color` in `apps/<gameId>/vite.config.ts`
to match.

### 9. Files to create or update (per game)

For `create` mode, scaffold the full app by mirroring `apps/hello-world` exactly,
substituting `<gameId>` and the new content. Required files:

```
apps/<gameId>/
  package.json                  # name = "<gameId>", same deps
  tsconfig.json                 # copy as-is
  vite.config.ts                # update manifest name/lang/theme_color/short_name
  index.html                    # update <title> and <html lang>
  public/icons/                 # copy placeholders or real icons
  src/
    main.tsx                    # imports `./game/index.js`
    GameRoot.tsx                # copy as-is from hello-world
    state/{store,context,hooks}.ts   # copy as-is
    i18n/setup.ts                    # copy as-is
    test/setup.ts                    # copy as-is
    ui/*.tsx + *.module.css          # copy as-is unless the trame demands custom UI
    game/
      index.ts                  # composes the GameDefinition
      resources.ts
      actions.ts
      upgrades.ts
      quests.ts
      story.ts
      theme.ts
      i18n/{fr,en,index}.ts
    __tests__/
      i18n.test.ts              # mirror hello-world (validates key coverage)
      <gameId>.e2e.test.ts      # walks EVERY act end-to-end (one describe per act)
```

For `extend` mode, only touch the `src/game/**` files (and possibly `theme.ts`
+ vite manifest). Don't rewrite store/UI unless the user explicitly asks.

### 10. Tests are the contract

The e2e test must walk **every act**, not just the first chapter: one `describe`
per act that seeds state, simulates the clicks/ticks/purchases of that act, and
asserts each pivot story node fired and each act quest completed. For passive
income, advance time with `tick` and assert the resource grew. For a `failWhen`
quest, cover both branches. Pattern follows
`apps/hello-world/src/__tests__/helloWorld.e2e.test.ts`.

The i18n test is identical in shape across games — copy and adapt the import.

### 11. Validate before declaring done

Run, in order, and fix anything that breaks:

```bash
pnpm install                                    # only if you added a new app folder
pnpm --filter <gameId> typecheck
pnpm --filter <gameId> test
pnpm --filter <gameId> build                    # confirms PWA assembles
```

If `validateGameDefinition` errors mention "missing translation key", the
reference locale `fr.ts` is incomplete — add the missing keys, don't loosen
the validator.

### 12. End-of-task summary

Tell the user, briefly:
- The beat sheet (acts × beats) and which beats mapped to which entities (table form)
- Entity counts vs. the sizing floors of step 3
- Any narrative ambiguities you resolved (and what you assumed/invented)
- The exact commands to play it (`pnpm --filter <gameId> dev`)

## Anti-patterns to refuse

- Storing user-facing text directly on a `GameDefinition` field (always use a `LocalizedKey`).
- Mutating engine internals from a game module (the engine is a black box).
- Adding new fields to `GameDefinition`/`GameState` to fit a beat — extend the
  engine in `packages/engine` separately, with tests, before the game uses it.
- Skipping the i18n test or relaxing `validateGameDefinition`.
- Inventing condition or effect kinds — only the discriminated-union variants
  declared in `packages/engine/src/types/{condition,effect}.ts` exist.
- Copy-pasting `hello-world`'s narrative content. Start from the user's trame.
- Shipping below the sizing floors of step 3 without the user explicitly opting out.
- One-sentence bodies on pivot/reward story nodes.
- Setting a flag that no condition ever reads.
- A scenario with zero passive income (`tickRate`) past act 1 — that's a demo, not a game.

## Quick checklist (use as you go)

- [ ] Confirmed game id, mode, trame, theme, locales
- [ ] Expanded the trame into a beat sheet (acts, ≥ 6 beats/act, beat types mixed)
- [ ] Sizing floors met: ≥ 3 acts + prologue/epilogue, ≥ 20 story nodes, ≥ 8 quests, ≥ 6 resources, ≥ 8 actions, ≥ 12 upgrades
- [ ] ≥ 2 repeatable upgrades, ≥ 2 passive-income (`tickRate`) upgrades, ≥ 1 cooldown action, ≥ 2 side quests
- [ ] Every flag set is read by at least one condition (callbacks wired)
- [ ] Pivot/reward nodes are 2–4 sentences; recurring named character(s); each act ends on a foreshadow
- [ ] Cost curve ≈ ×4–6 per tier; no act clears in under ~5 min of simulated play
- [ ] All user-facing fields are `LocalizedKey`s following the naming convention
- [ ] Every key exists in `fr.ts` (reference)
- [ ] `en.ts` stub provided (or user explicitly opted out)
- [ ] Theme tokens cover all 8 colors / 3 fonts / 3 radii / 5 spacings
- [ ] Manifest in `vite.config.ts` updated (name, lang, theme_color, background_color)
- [ ] e2e test covers every act (and both branches of any `failWhen` quest)
- [ ] `typecheck`, `test`, `build` all green for `apps/<gameId>`
