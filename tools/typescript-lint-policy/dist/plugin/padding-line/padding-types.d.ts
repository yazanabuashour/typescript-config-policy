import type { Comment, ESTree, Context as RuleContext, SourceCode, Token as SyntaxToken } from "@oxlint/plugins";
type ASTNode = ESTree.Node;
type Token = SyntaxToken | Comment;
type PaddingLines = [Token, Token][];
declare function verifyForAny(): void;
declare function verifyForAlways(context: RuleContext, prevNode: ASTNode, nextNode: ASTNode, paddingLines: PaddingLines): void;
/** Blank-line policies, each with a `verify` that reports and fixes violations. */
export declare const paddingTypes: {
    any: {
        verify: typeof verifyForAny;
    };
    always: {
        verify: typeof verifyForAlways;
    };
};
/** Token pairs with at least one blank line between them; comments split runs. */
export declare function getPaddingLineSequences(prevNode: ASTNode, nextNode: ASTNode, sourceCode: SourceCode): PaddingLines;
export {};
