import { getPaddingLineSequences, paddingTypes } from "./padding-types.js";
import { statementTypes } from "./statement-types.js";
const statementContainers = new Set([
    "BlockStatement",
    "Program",
    "StaticBlock",
    "SwitchCase",
    "SwitchStatement",
    "TSInterfaceBody",
    "TSModuleBlock",
    "TSTypeLiteral",
]);
// Statement types are names; anything else is a selector object.
function isSelectorOption(matcher) {
    return matcher instanceof Object;
}
function matchesStatement(node, type, selectorMatches, sourceCode) {
    let statement = node;
    while (statement.type === "LabeledStatement")
        statement = statement.body;
    if (Array.isArray(type))
        return type.some((item) => matchesStatement(statement, item, selectorMatches, sourceCode));
    if (isSelectorOption(type))
        return selectorMatches.get(type.selector)?.has(statement) ?? false;
    return statementTypes[type].test(statement, sourceCode);
}
// The last matching configuration wins.
function getPaddingType(options, prevNode, nextNode, selectorMatches, sourceCode) {
    for (const configure of options.toReversed()) {
        if (matchesStatement(prevNode, configure.prev, selectorMatches, sourceCode) &&
            matchesStatement(nextNode, configure.next, selectorMatches, sourceCode)) {
            return paddingTypes[configure.blankLine];
        }
    }
    return paddingTypes.any;
}
function collectSelectors(option, selectors) {
    if (Array.isArray(option)) {
        for (const item of option)
            collectSelectors(item, selectors);
        return;
    }
    if (isSelectorOption(option))
        selectors.add(option.selector);
}
const meta = {
    type: "layout",
    docs: {
        description: "Require or disallow padding lines between statements",
    },
    fixable: "whitespace",
    hasSuggestions: false,
    schema: [],
    messages: {
        expectedBlankLine: "Expected blank line before this statement.",
    },
};
/** Build a padding-line rule from caller-owned, typed options. */
export default function createPaddingLineRule(options) {
    const selectors = new Set();
    for (const configure of options) {
        collectSelectors(configure.prev, selectors);
        collectSelectors(configure.next, selectors);
    }
    return {
        meta,
        create(context) {
            const sourceCode = context.sourceCode;
            const selectorMatches = new Map(Array.from(selectors, (selector) => [selector, new Set()]));
            const pendingPairs = [];
            let scopeInfo = null;
            function enterScope() {
                scopeInfo = { upper: scopeInfo, prevNode: null };
            }
            function exitScope() {
                if (scopeInfo)
                    scopeInfo = scopeInfo.upper;
            }
            // Pair each statement with the previous statement in the same container.
            function verify(node) {
                if (!node.parent || !statementContainers.has(node.parent.type))
                    return;
                if (scopeInfo === null)
                    throw new Error("Padding rule invariant: statement outside a scope");
                const prevNode = scopeInfo.prevNode;
                if (prevNode)
                    pendingPairs.push({ prevNode, nextNode: node });
                scopeInfo.prevNode = node;
            }
            // Selector matches are complete only after the whole program is visited.
            function verifyPendingPairs() {
                for (const { prevNode, nextNode } of pendingPairs) {
                    const type = getPaddingType(options, prevNode, nextNode, selectorMatches, sourceCode);
                    const paddingLines = getPaddingLineSequences(prevNode, nextNode, sourceCode);
                    type.verify(context, prevNode, nextNode, paddingLines);
                }
            }
            function verifyThenEnterScope(node) {
                verify(node);
                enterScope();
            }
            const selectorMatchListeners = Object.fromEntries(Array.from(selectorMatches, ([selector, matches]) => [
                selector,
                (node) => {
                    matches.add(node);
                },
            ]));
            return {
                Program: enterScope,
                "Program:exit": () => {
                    verifyPendingPairs();
                    exitScope();
                },
                BlockStatement: enterScope,
                "BlockStatement:exit": exitScope,
                SwitchStatement: enterScope,
                "SwitchStatement:exit": exitScope,
                SwitchCase: verifyThenEnterScope,
                "SwitchCase:exit": exitScope,
                StaticBlock: enterScope,
                "StaticBlock:exit": exitScope,
                TSInterfaceBody: enterScope,
                "TSInterfaceBody:exit": exitScope,
                TSModuleBlock: enterScope,
                "TSModuleBlock:exit": exitScope,
                TSTypeLiteral: enterScope,
                "TSTypeLiteral:exit": exitScope,
                TSDeclareFunction: verifyThenEnterScope,
                "TSDeclareFunction:exit": exitScope,
                TSMethodSignature: verifyThenEnterScope,
                "TSMethodSignature:exit": exitScope,
                ":statement": verify,
                ...selectorMatchListeners,
            };
        },
    };
}
