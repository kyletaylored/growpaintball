// Choice lists shared by the content schemas and the forms.
export const wayToPlayValues = ['recreational', 'woodsball', 'tournament'] as const;
// Color themes. Woodsball uses `scenario`, the castle look.
export const themeValues = ['recreational', 'scenario', 'tournament'] as const;
export const audienceValues = ['newcomers', 'first_day', 'parents', 'donors', 'fields'] as const;
export const gearCategoryValues = ['mask', 'marker', 'air', 'pack', 'clothing', 'other'] as const;
export const conditionValues = ['new', 'good', 'worn', 'needs_repair'] as const;
export const contactTopicValues = ['general', 'field', 'sponsor', 'group', 'volunteer', 'press'] as const;
// The calls the paper referee can act out. Each has a pose in `referee.ts`.
export const refereeCallValues = ['hello', 'rules', 'ready', 'start', 'safe', 'out', 'over'] as const;
export type RefereeCall = (typeof refereeCallValues)[number];
