import type { ESTree } from "@oxlint/plugins";
export declare function isStringLiteral(node: ESTree.Node | null | undefined): node is ESTree.StringLiteral;
export declare function isTagMember(node: ESTree.Node | null | undefined): node is ESTree.MemberExpression;
export declare function tagMemberFromComparison(node: ESTree.BinaryExpression): ESTree.MemberExpression | undefined;
/** Every nested function, including declarations, owns its own branches. */
export declare function isInsideBroadEffectHandler(node: ESTree.Node): boolean;
export declare function isReasonTagMember(node: ESTree.MemberExpression): boolean;
export declare function propertyName(property: ESTree.ObjectProperty): string | undefined;
export declare function isMatchPatternObject(node: ESTree.ObjectExpression): boolean;
