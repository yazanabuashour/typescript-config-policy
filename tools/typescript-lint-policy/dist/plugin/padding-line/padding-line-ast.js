/** Test a closing brace without treating comment text as punctuation. */
export const isClosingBraceToken = (token) => token.type === "Punctuator" && token.value === "}";
/** Test a semicolon without treating comment text as punctuation. */
export const isSemicolonToken = (token) => token.type === "Punctuator" && token.value === ";";
/** Filter the optional final semicolon when identifying block-like statements. */
export const isNotSemicolonToken = (token) => !isSemicolonToken(token);
/** Compare token/node boundaries, including attached comments. */
export const isTokenOnSameLine = (left, right) => left.loc.end.line === right.loc.start.line;
/** Recognize declarations and expressions used by the IIFE matcher. */
export const isFunction = (node) => node.type === "FunctionDeclaration" ||
    node.type === "FunctionExpression" ||
    node.type === "ArrowFunctionExpression";
/** A statement is single-line when it starts and ends on the same line. */
export const isSingleLine = (node) => node.loc.start.line === node.loc.end.line;
/** Unwrap optional chaining before checking IIFE syntax. */
export const skipChainExpression = (node) => node.type === "ChainExpression" ? node.expression : node;
/** Only a program or function-body expression can begin a directive prologue. */
