import type { Rule } from '../../harness/normalise/rule.ts';

/** The reset token column and the mail body that carries the reset link are random. */
const rules: Rule[] = [
  {
    claim: 'token',
    placeholder: 'reset_token',
    match: (value) => /^[0-9a-f]{64}$/.test(value),
  },
  {
    claim: 'body',
    placeholder: 'reset_mail',
    match: (value) => value.includes('/token/login/'),
  },
];

export default rules;
