import type { CreateRule } from "@oxlint/plugins";
import { paddingTypes } from "./padding-types.ts";
import type { StatementType } from "./statement-types.ts";
interface SelectorOption {
    selector: string;
}
type StatementMatcher = StatementType | SelectorOption;
type StatementOption = StatementMatcher | StatementMatcher[];
interface PaddingConfiguration {
    blankLine: keyof typeof paddingTypes;
    prev: StatementOption;
    next: StatementOption;
}
/** Padding configurations; for each statement pair, the last match wins. */
export type RuleOptions = readonly PaddingConfiguration[];
/** Build a padding-line rule from caller-owned, typed options. */
export default function createPaddingLineRule(options: RuleOptions): CreateRule;
export {};
