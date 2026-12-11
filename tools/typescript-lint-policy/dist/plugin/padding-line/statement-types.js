import { isClosingBraceToken, isFunction, isNotSemicolonToken, isSingleLine, skipChainExpression, } from "./padding-line-ast.js";
// Matches a node type whose first token is the given keyword.
function newKeywordTester(type, keyword) {
    return {
        test(node, sourceCode) {
            const isSameKeyword = sourceCode.getFirstToken(node)?.value === keyword;
            const isSameType = Array.isArray(type)
                ? type.includes(node.type)
                : type === node.type;
            return isSameKeyword && isSameType;
        },
    };
}
function multiline(tester) {
    return {
        test: (node, sourceCode) => tester.test(node, sourceCode) && !isSingleLine(node),
    };
}
function isIIFEStatement(node) {
    if (node.type === "ExpressionStatement") {
        let expression = skipChainExpression(node.expression);
        if (expression.type === "UnaryExpression")
            expression = skipChainExpression(expression.argument);
        if (expression.type === "CallExpression") {
            let callee = expression.callee;
            while (callee.type === "SequenceExpression") {
                const lastExpression = callee.expressions.at(-1);
                if (lastExpression === undefined)
                    throw new Error("Padding rule invariant: sequence expression is empty");
                callee = lastExpression;
            }
            return isFunction(callee);
        }
    }
    return false;
}
// A statement whose last token closes a block, plus do-while blocks and IIFEs.
function isBlockLikeStatement(node, sourceCode) {
    if (node.type === "DoWhileStatement" && node.body.type === "BlockStatement") {
        return true;
    }
    // JSCS#disallowPaddingNewLinesAfterBlocks treats IIFEs as blocks.
    if (isIIFEStatement(node))
        return true;
    const lastToken = sourceCode.getLastToken(node, isNotSemicolonToken);
    const belongingNode = lastToken && isClosingBraceToken(lastToken)
        ? sourceCode.getNodeByRangeIndex(lastToken.range[0])
        : null;
    return (!!belongingNode &&
        (belongingNode.type === "BlockStatement" ||
            belongingNode.type === "SwitchStatement"));
}
/** Statement matchers keyed by the names a padding configuration uses. */
export const statementTypes = {
    "*": { test: () => true },
    "block-like": { test: isBlockLikeStatement },
    class: newKeywordTester("ClassDeclaration", "class"),
    do: newKeywordTester("DoWhileStatement", "do"),
    for: newKeywordTester(["ForStatement", "ForInStatement", "ForOfStatement"], "for"),
    function: { test: (node) => node.type === "FunctionDeclaration" },
    if: newKeywordTester("IfStatement", "if"),
    import: newKeywordTester("ImportDeclaration", "import"),
    interface: newKeywordTester("TSInterfaceDeclaration", "interface"),
    "multiline-const": multiline(newKeywordTester("VariableDeclaration", "const")),
    "multiline-let": multiline(newKeywordTester("VariableDeclaration", "let")),
    "multiline-using": multiline({
        test: (node) => node.type === "VariableDeclaration" &&
            (node.kind === "using" || node.kind === "await using"),
    }),
    "multiline-var": multiline(newKeywordTester("VariableDeclaration", "var")),
    return: newKeywordTester("ReturnStatement", "return"),
    switch: newKeywordTester("SwitchStatement", "switch"),
    try: newKeywordTester("TryStatement", "try"),
    type: newKeywordTester("TSTypeAliasDeclaration", "type"),
    while: newKeywordTester(["WhileStatement", "DoWhileStatement"], "while"),
};
