import type { ESTree, Token as SyntaxToken, Comment, Location } from "@oxlint/plugins";
type Token = SyntaxToken | Comment;
/** Test a closing brace without treating comment text as punctuation. */
export declare const isClosingBraceToken: (token: Token) => boolean;
/** Test a semicolon without treating comment text as punctuation. */
export declare const isSemicolonToken: (token: Token) => boolean;
/** Filter the optional final semicolon when identifying block-like statements. */
export declare const isNotSemicolonToken: (token: Token) => boolean;
/** Compare token/node boundaries, including attached comments. */
export declare const isTokenOnSameLine: (left: {
    loc: Location;
}, right: {
    loc: Location;
}) => boolean;
/** Recognize declarations and expressions used by the IIFE matcher. */
export declare const isFunction: (node: ESTree.Node) => boolean;
/** A statement is single-line when it starts and ends on the same line. */
export declare const isSingleLine: (node: ESTree.Node) => boolean;
/** Unwrap optional chaining before checking IIFE syntax. */
export declare const skipChainExpression: (node: ESTree.Node) => ESTree.Node;
export {};
/** Only a program or function-body expression can begin a directive prologue. */
