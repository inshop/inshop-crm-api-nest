export interface Rule {
  /** The one value the rule rewrites: a JSON body field, header or column name. */
  claim: string;
  /** The name inside the placeholder, as in <name:1>. */
  placeholder: string;
  /** When given, only a value it accepts is rewritten. */
  match?: (value: string) => boolean;
}
