// Choice lists shared by the content schemas and the forms.
export const wayToPlayValues = ['recreational', 'woodsball', 'tournament'] as const;
// Color themes. Woodsball uses `scenario`, the castle look.
export const themeValues = ['recreational', 'scenario', 'tournament'] as const;
// Small pictures for cards. Each has a file in `src/assets/icons/`.
export const iconValues = [
  'barrel_cover', 'book', 'calendar', 'chair', 'chat', 'check', 'clothes', 'coins',
  'eye', 'flag', 'handshake', 'heart', 'map_pin', 'mask', 'package', 'people',
  'question', 'rules', 'shield', 'smile', 'speed', 'splat', 'sprout', 'stop',
  'ticket', 'trophy', 'wave',
] as const;
export type IconName = (typeof iconValues)[number];
// Who and what stands in a page opening. The pieces are in `casts.ts`.
export const castValues = ['woods', 'castle', 'arena'] as const;
export type CastName = (typeof castValues)[number];
export const audienceValues = ['newcomers', 'first_day', 'parents', 'donors', 'fields', 'discover'] as const;
export const gearCategoryValues = ['mask', 'marker', 'air', 'pack', 'clothing', 'other'] as const;
export const conditionValues = ['new', 'good', 'worn', 'needs_repair'] as const;
export const contactTopicValues = ['general', 'field', 'sponsor', 'group', 'event', 'volunteer', 'press'] as const;
export const eventTypeValues = ['discover_day', 'open_play', 'scenario_game', 'tournament'] as const;
export type EventType = (typeof eventTypeValues)[number];
export const eventTypeNames: Record<EventType, string> = { discover_day: 'Discover Paintball', open_play: 'Open play', scenario_game: 'Scenario game', tournament: 'Tournament' };
// Only how many and how old the youngest is: never a child's name or birthday.
export const groupSizeValues = ['just_me', '2', '3', '4', '5', '6_or_more'] as const;
export const youngestAgeValues = ['under_10', '10_to_12', '13_to_17', '18_or_older'] as const;
// The calls the paper referee can act out. Each has a pose in `referee.ts`.
export const refereeCallValues = ['hello', 'rules', 'ready', 'start', 'safe', 'out', 'over'] as const;
export type RefereeCall = (typeof refereeCallValues)[number];
