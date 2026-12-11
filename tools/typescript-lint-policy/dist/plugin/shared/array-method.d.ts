import type { ESTree, SourceCode, Variable } from "@oxlint/plugins";
/** Resolve a local binding by scope, not by identifier spelling. */
export declare function resolveArrayBinding(sourceCode: SourceCode, node: ESTree.Node): Variable | null;
/** Read static method names, including computed string literals, without evaluating expressions. */
export declare function arrayMethodTarget(node: ESTree.Node): {
    readonly name: string;
    readonly object: ESTree.Node;
} | null;
/** Recognize local array evidence; unknown receivers and iterator pipelines are deliberately excluded. */
export declare function isKnownArrayExpression(sourceCode: SourceCode, node: ESTree.Node, visited?: Set<Variable>): boolean;
