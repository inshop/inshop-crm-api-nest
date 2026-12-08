import type { Rule } from '../../harness/normalise/rule.ts';

/** The admin's origin differs per target (its port or host), so a capture keeps a placeholder. */
const rules: Rule[] = [{ claim: 'origin', placeholder: 'admin_origin' }];

export default rules;
