export type FormState = {
  ok?: boolean;
  message?: string;
  error?: string;
  fields?: Record<string, string>;
  /** A one-time value to show the user, such as an invitation link or recovery codes. */
  reveal?: { label: string; values: string[]; note?: string };
  /** Changes on every submission so that repeated results are noticed. */
  stamp?: number;
};
export const INITIAL: FormState = {};
export type FormAction = (state: FormState, data: FormData) => Promise<FormState>;
