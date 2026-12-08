import type { Rule } from '../../harness/normalise/rule.ts';

/** The reset token column is random. */
const rules: Rule[] = [
  {
    claim: 'token',
    placeholder: 'reset_token',
    match: (value) => /^[0-9a-f]{64}$/.test(value),
  },
];

export default rules;
