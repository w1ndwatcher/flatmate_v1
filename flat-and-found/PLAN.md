# Flat & Found — Phase 1 plan

## Context
Flat & Found is a swipe-based app for finding flatmates and rooms in India, built with Expo Router and Supabase, Android first. The repo is still the Expo SDK 58 starter: npm, `src/app/` with the starter's `index`/`explore` screens and NativeTabs, no tests and no ESLint config. The goal is a Phase 1 app ready for the Play Store, built in small milestones you can each test on your phone. We build the UI with fake data first, then connect Supabase.

**Decisions made**
- OTP: Supabase's free **test phone numbers** (fixed OTP) until just before launch. Choosing a paid SMS provider (MSG91, Twilio, etc.) and DLT registration comes at the release milestone, and I'll ask you first.
- **Gender + flatmate-gender preference** (male / female / any) is added. It is a strict filter, not part of the score.
- **Lifestyle answers** say what I do and, in some, what I accept. They never hide anyone: a broken strict choice scores 0 for that topic and the profile clearly shows the conflict. Rules are in the matching skill.
- Places: all states, plus **a few metros with their main areas** in a static file in the app (`src/data/places.ts`).
- Nearby: **rough GPS rounded to about 1 km**, stored in a private table. Only the server uses it, to sort the feed. Other users see only the area name.
- Project rules (skills): colours #E8A2A2 / #A0C3D2 / #EAE0DA plus white and black, with black text. Tabs are Discover, Matches and Profile. Seekers are paired with listers, and only within the same state. Score weights: budget 30, location 25, cleaning 15, sleep 10, smoking 5, drinking 5, food 5, pets 5. Row Level Security on every table. No phone numbers, exact addresses or coordinates are ever shown.
- Light theme only for Phase 1 (the brand colours are light). Set `userInterfaceStyle: "light"` in app.json.

## Costs (free unless marked)
- Supabase free tier: 500 MB database, 1 GB storage, Realtime and Edge Functions. Free projects **pause after about 7 days of no activity**, and you can resume them from the dashboard.
- EAS Build free tier has a limited number of builds a month, which is enough here. Expo Go is free.
- 💰 **Google Play developer account: $25, one-time** (needed at the release milestone).
- 💰 **SMS OTP provider + DLT registration**: paid, per SMS. Decided at the release milestone.
- Privacy policy and account-deletion web page (Play requires both): free hosting such as GitHub Pages.

## Navigation (Expo Router, `src/app/`)
```
_layout.tsx                 Root Stack; guards: signed-out → (auth), no profile → (onboarding), else (tabs)
(auth)/welcome.tsx          Illustration, headline, highlights + "Continue with phone"
(auth)/phone.tsx            +91 phone input
(auth)/verify.tsx           6-digit OTP
(onboarding)/age-terms.tsx  Date of birth (blocks under 18) + accept Terms
(onboarding)/role.tsx       Radio: "I have a place" / "I'm looking"
(onboarding)/basics.tsx     Name, gender, short bio, optional profile photo
(onboarding)/location.tsx   Location permission + state / city / area dropdowns
(onboarding)/preferences.tsx Budget slider (seeker) or rent (lister) in ₹; flatmate gender;
                            sleep, tidiness, smoking, drinking, food, pets dropdowns
(onboarding)/photos.tsx     Listers only: 1 to 4 place photos (at least one required)
(tabs)/_layout.tsx          NativeTabs: Discover, Matches, Profile (labelled expo-symbols icons)
(tabs)/discover/index.tsx   Swipe deck + Pass/Like buttons
(tabs)/matches/index.tsx    Match list (last message preview)
(tabs)/matches/[matchId].tsx Chat (header menu: View profile, Unmatch, Block)
(tabs)/profile/index.tsx    My profile preview
(tabs)/profile/edit.tsx     Edit basics / preferences / photos (reuses onboarding forms)
(tabs)/profile/settings.tsx Blocked users, Terms, Log out, Delete account
user/[id].tsx               Full profile detail (modal), lifestyle conflicts + Report / Block
match.tsx                   "It's a match!" modal: Start chat / Keep looking
report/[id].tsx             Report form sheet: reason chips + optional note
terms.tsx                   Terms & privacy text
```
Replace the starter `index.tsx`, `explore.tsx` and `app-tabs.tsx`. Use `Stack.Protected` for the guards, after checking it against the SDK 58 Expo Router docs before coding.

## Code outside routes
- `src/constants/theme.ts`: brand colours, spacing and radius tokens (replaces the starter colours).
- `src/components/`: `SwipeCard`, `SwipeDeck` (Reanimated + Gesture Handler, reduce-motion aware), `ScoreBadge`, `ChipSelect`, `Dropdown`, `BudgetSlider` (prefer `@expo/ui` Picker/Slider, which is already installed), `PhotoGrid`, `EmptyState`, `ErrorState`.
- `src/data/places.ts`: states → cities → areas. `src/data/options.ts`: dropdown values.
- `src/lib/score.ts`: `compatibilityScore(me, other, distanceBucket)`, which returns 0–100 plus a breakdown. **One function, with unit tests** (`score-test.ts`). The lifestyle part, `scoreLifestyle`, exists already; budget and location are added in milestone 3.
- `src/api/`: a single data interface (`auth`, `profiles`, `feed`, `swipes`, `matches`, `messages`, `safety`). It has `fake/` and `supabase/` versions behind one switch, so screens don't change when we connect Supabase.
- `src/data/fake.ts`: about 15 fake Indian profiles with placeholder images.
- `src/lib/supabase.ts`: client with the anon key only, from `EXPO_PUBLIC_` env. Never the service role key.

## Database (Supabase, every change as a file in `supabase/migrations/`, RLS on all tables)
| Table | Key columns | RLS |
|---|---|---|
| `profiles` | `id` (= auth.users.id), name, dob (check 18+), gender, role (`lister`/`seeker`), bio, avatar_path, state, city, area, budget_min, budget_max (seeker), rent (lister), flatmate_gender_pref, sleep, cleaning, smoking, drinking, diet, pets, terms_accepted_at, created_at | Owner can insert/update their own row. Other users read profile fields only through the feed/match functions. **No phone column.** |
| `private_locations` | user_id PK, `geog` (PostGIS point, rounded to ~1 km), updated_at | Owner can only insert/update. Nobody can select it, not even the owner. |
| `place_photos` | id, user_id, storage_path, position 0–3 (unique per user) | Owner writes; signed-in users read. A trigger caps each user at 4. |
| `swipes` | swiper_id, target_id, direction (`like`/`pass`), created_at; PK (swiper, target) | Insert as yourself only; read your own. |
| `matches` | id, user_a < user_b, created_at, unmatched_at | Readable only by the two users. Created by a trigger on a mutual like. Unmatch sets `unmatched_at`. |
| `messages` | id, match_id, sender_id, body (length limit), created_at | Read/insert only by the two matched users, while the match is active and neither has blocked the other. |
| `blocks` | blocker_id, blocked_id, created_at | Owner manages their own. Blocking also unmatches. |
| `reports` | id, reporter_id, reported_id, reason, details, created_at | Insert only. Admin reads later. |

- **Lifestyle column values**: sleep `early_same`/`late_same`/`early_any`/`late_any`/`flexible`; cleaning `spotless`/`tidy`/`relaxed`; smoking `no_strict`/`no_ok`/`outside`/`smoker`; drinking `no_strict`/`no_ok`/`occasional`/`often`; diet `veg_strict`/`veg_ok`/`egg`/`nonveg`/`vegan`; pets `have`/`love`/`some`/`none`.
- **Storage**: buckets `avatars` and `place-photos`, with paths `{user_id}/…`. Owner writes; signed-in users read. Images are resized and re-encoded with `expo-image-manipulator` before upload. This strips GPS EXIF data and keeps storage use low.
- **`get_discover_feed(limit)`** (SQL, security definer): returns profiles in the same state with the opposite role, where both gender preferences fit. It excludes you, users blocked in either direction and anyone already swiped. It sorts nearest first and returns only a **distance bucket** (<2 / <5 / <10 / 10+ km), never coordinates or exact km. The client computes the score with `score.ts`.
- **Edge Function `delete-account`**: the service role key lives only on the server. It deletes the auth user, which cascades through all rows and removes their storage files.
- Phone numbers stay only in `auth.users`.

## Milestones (each one ends with a check on your phone)
1. **Clean base**: theme colours, light mode, three labelled tabs with placeholder screens, Jest (`jest-expo`) + `npm test`, ESLint via `npx expo lint`. *Phone: open in Expo Go, switch tabs.*
2. **Onboarding UI (fake)**: welcome → phone → OTP (fake code 123456) → DOB/terms → role → basics → location dropdowns → preferences → photos (listers only, at least one, picker, kept on the phone). *Phone: an under-18 date is blocked; a seeker skips photos; the rupee slider works.*
3. **Score + swipe deck (fake)**: `score.ts` with tests; the card follows your finger and tilts, Like/Pass labels fade in, flies off past ⅓ of the width or on a flick, otherwise springs back; tap the photo sides; View profile (lifestyle conflicts shown clearly); buttons; seeker card layout; empty and loading states. *Phone: swipe through the fake profiles, turn on reduce motion and check.*
4. **Match + chat UI (fake)**: some fake profiles "like you back" → match modal → Matches list → chat with fake replies. *Phone: Start chat / Keep looking.*
5. **Profile + safety UI (fake)**: edit profile, settings, report sheet, block (hides the user), unmatch, delete-account confirmation. *Phone: a blocked user disappears from Discover and Matches.*
6. **Supabase setup + real login**: free project, `npx supabase` CLI, migrations + RLS pushed, test phone numbers, session kept after restart, guarded routes. *Phone: log in with a test number, close the app, reopen it, still logged in.*
7. **Real profiles, location, photos**: save onboarding to Supabase, rounded location, compressed photo upload. *Phone: edit the profile on one phone and see it in the Supabase dashboard; check that photos have no GPS data.*
8. **Real feed, swipes, matches**: feed RPC + match trigger. *Two phones (or phone + emulator) with two test numbers: like each other → match modal on both.*
9. **Real chat + safety**: Realtime messages, block/report/unmatch for real, delete-account Edge Function. *Two phones: chat live; after a block, neither can message.*
10. **Release prep**: app icon/splash, privacy policy + deletion page, Play Data safety form, `eas build` preview APK → Play internal testing. 💰 Before this: confirm the $25 Play account and the SMS provider choice.

Libraries to add when needed (always with `npx expo install`): `@supabase/supabase-js`, session storage per Supabase's current Expo guide, `expo-location`, `expo-image-picker`, `expo-image-manipulator`, `jest-expo`. Read the SDK 58 docs before each one. If any isn't in Expo Go, switch to a free EAS development build at that milestone.

## Verification (every milestone)
- `npx tsc --noEmit`, `npx expo lint`, `npm test` (the score tests from milestone 3 on).
- Run `npx expo start` and test on an Android phone with Expo Go (or a dev build), using the phone checklist above.
- From milestone 6 on: check RLS by trying to read another user's messages or location from the app as a different user. It must fail.
- Commit after each milestone passes.
