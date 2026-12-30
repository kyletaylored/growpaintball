// The one place forms are sent from, and the definition of what each form holds.
// Nothing is sent until PUBLIC_INTAKE_URL is set when the site is built.
import { conditionValues, contactTopicValues, gearCategoryValues, groupSizeValues, youngestAgeValues } from './options';

export interface FormFieldSpec {
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea' | 'select' | 'file' | 'checkbox';
  required: boolean;
  options?: { value: string; label: string }[];
  hint?: string;
  autocomplete?: 'name' | 'email' | 'address-level2';
}

export interface FormSpec {
  submitLabel: string;
  /** Shown only after the receiver has accepted the form. */
  success: string;
  fields: FormFieldSpec[];
}

export const photoLimits = { min: 1, max: 6, maxBytes: 10 * 1024 * 1024 };

const sentence = (value: string) => {
  const words = value.replaceAll('_', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};
const choices = (values: readonly string[]) => values.map((value) => ({ value, label: sentence(value) }));

const name: FormFieldSpec = { name: 'name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' };
const email: FormFieldSpec = { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' };

export const forms = {
  interest: {
    submitLabel: 'Tell me when this opens',
    success: 'Thanks. We’ll email you when support opens.',
    fields: [email],
  },
  contact: {
    submitLabel: 'Send message',
    success: 'Thanks. Your message has been received.',
    fields: [
      { name: 'topic', label: 'Topic', type: 'select', required: true, options: choices(contactTopicValues) },
      name,
      email,
      { name: 'message', label: 'Message', type: 'textarea', required: true },
    ],
  },
  discover: {
    submitLabel: 'Tell me about days near me',
    success: 'Thanks. We’ll email you when there’s a Discover Paintball day near you.',
    fields: [email, { name: 'city_state', label: 'City and state', type: 'text', required: true, autocomplete: 'address-level2' }],
  },
  // Sent with the event's and field's slugs, so the service can pass each sign-up to the right field.
  event_signup: {
    submitLabel: 'Save my spot',
    success: 'Thanks. Your sign-up has been received. The field will email you what to do next.',
    fields: [
      name,
      email,
      { name: 'group_size', label: 'Group size', type: 'select', required: true, options: choices(groupSizeValues) },
      { name: 'youngest_age', label: 'Age group of the youngest player', type: 'select', required: true, options: choices(youngestAgeValues) },
      { name: 'note', label: 'Anything the field should know?', type: 'textarea', required: false, hint: 'For example, “I’m coming alone and feeling nervous.” Please leave out children’s names and medical details.' },
      { name: 'confirm_adult', label: 'I’m 18 or older. Any children in my group will have a parent or guardian with them.', type: 'checkbox', required: true },
      { name: 'confirm_share', label: 'Share these answers with the field that hosts this day.', type: 'checkbox', required: true },
    ],
  },
  donation: {
    submitLabel: 'Send for review',
    success: 'Thanks. We’ve received your details. Please don’t ship anything yet; we’ll reply first.',
    fields: [
      name,
      email,
      { name: 'city_state', label: 'City and state', type: 'text', required: true, autocomplete: 'address-level2' },
      { name: 'item_type', label: 'Item type', type: 'select', required: true, options: choices(gearCategoryValues) },
      { name: 'brand_model', label: 'Brand and model', type: 'text', required: true },
      { name: 'condition', label: 'Condition', type: 'select', required: true, options: choices(conditionValues) },
      { name: 'description', label: 'Description', type: 'textarea', required: true, hint: 'Tell us what works and what doesn’t.' },
      { name: 'photos', label: 'Photos', type: 'file', required: true, hint: 'One to six pictures, up to 10 MB each.' },
      { name: 'confirm_owner_adult', label: 'I own this gear and I’m 18 or older.', type: 'checkbox', required: true },
    ],
  },
} satisfies Record<string, FormSpec>;

export type FormName = keyof typeof forms;

export const intakeUrl: string = import.meta.env.PUBLIC_INTAKE_URL ?? '';
export const formsAreOpen = intakeUrl !== '';

/** Returns a message for each field that needs fixing, keyed by field name. */
export function checkForm(form: FormName, data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of forms[form].fields as FormFieldSpec[]) {
    if (field.type === 'file') {
      const files = data.getAll(field.name).filter((f): f is File => f instanceof File && f.size > 0);
      if (files.length < photoLimits.min) errors[field.name] = 'Add at least one photo.';
      else if (files.length > photoLimits.max) errors[field.name] = `Choose no more than ${photoLimits.max} photos.`;
      else if (files.some((f) => !f.type.startsWith('image/'))) errors[field.name] = 'Choose picture files only.';
      else if (files.some((f) => f.size > photoLimits.maxBytes)) errors[field.name] = 'Each photo must be 10 MB or smaller.';
      continue;
    }
    const value = String(data.get(field.name) ?? '').trim();
    if (!value) {
      if (field.required) {
        errors[field.name] =
          field.type === 'checkbox' ? 'Tick this box to continue.'
          : field.type === 'select' ? `Choose ${/^[aeiou]/i.test(field.label) ? 'an' : 'a'} ${field.label.toLowerCase()}.`
          : field.type === 'email' ? 'Enter your email address.'
          : `Fill in ${field.label.toLowerCase()}.`;
      }
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = 'Enter a full email address, such as sam@example.com.';
    }
  }
  return errors;
}

export type SubmitResult = 'closed' | 'sent' | 'failed';

/** Posts the fields as multipart form data, with the form's name in "form". */
export async function submitForm(form: FormName, data: FormData): Promise<SubmitResult> {
  if (!formsAreOpen) return 'closed';
  data.set('form', form);
  try {
    const response = await fetch(intakeUrl, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      // A redirect would drop the fields and could still answer 200.
      redirect: 'error',
      // Generous, because six photos can be slow to upload.
      signal: AbortSignal.timeout(5 * 60 * 1000),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
