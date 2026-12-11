import { definePlugin } from "@oxlint/plugins";
import { namespaceNodeImportsRule } from "./rules/namespace-node-imports.js";
import { noArrayFilterMapRule } from "./rules/no-array-filter-map.js";
import { noChainedTypeAssertionsRule } from "./rules/no-chained-type-assertions.js";
import { noConditionalEmptyObjectSpreadRule } from "./rules/no-conditional-empty-object-spread.js";
import { noGlobalProcessRuntimeRule } from "./rules/no-global-process-runtime.js";
import { noInlineSchemaCompileRule } from "./rules/no-inline-schema-compile.js";
import { noKnownValueWideningRule } from "./rules/no-known-value-widening.js";
import { noManualEffectRuntimeInTestsRule } from "./rules/no-manual-effect-runtime-in-tests.js";
import { noModuleMockingRule } from "./rules/no-module-mocking.js";
import { noMultilineCommentsRule } from "./rules/no-multiline-comments.js";
import { noObjectParametersRule } from "./rules/no-object-parameters.js";
import { noReduceAccumulatorCopyRule } from "./rules/no-reduce-accumulator-copy.js";
import { noReflectApplyRule } from "./rules/no-reflect-apply.js";
import { noReflectGetRule } from "./rules/no-reflect-get.js";
import { noRuntimeTypeofRule } from "./rules/no-runtime-typeof.js";
import { noForbiddenTermInSymbolNamesRule } from "./rules/no-shape-in-symbol-names.js";
import { noUnknownParametersRule } from "./rules/no-unknown-parameters.js";
import { noUnknownReturnsRule } from "./rules/no-unknown-returns.js";
import { noUnknownTypeAliasesRule } from "./rules/no-unknown-type-aliases.js";
import { noUnsafeDictionaryTypeRule } from "./rules/no-unsafe-dictionary-type.js";
import { noWidenThenAssertRule } from "./rules/no-widen-then-assert.js";
import { requireReadableSpacingRule } from "./rules/require-readable-spacing.js";
import { requireSafetyCommentForTypeAssertionRule } from "./rules/require-safety-comment-for-type-assertion.js";
/** Rule IDs are consumer waiver names; keep them stable. */
const projectRulesPlugin = definePlugin({
    meta: { name: "project" },
    rules: {
        "namespace-node-imports": namespaceNodeImportsRule,
        "no-array-filter-map": noArrayFilterMapRule,
        "no-chained-type-assertions": noChainedTypeAssertionsRule,
        "no-conditional-empty-object-spread": noConditionalEmptyObjectSpreadRule,
        "no-global-process-runtime": noGlobalProcessRuntimeRule,
        "no-inline-schema-compile": noInlineSchemaCompileRule,
        "no-known-value-widening": noKnownValueWideningRule,
        "no-manual-effect-runtime-in-tests": noManualEffectRuntimeInTestsRule,
        "no-module-mocking": noModuleMockingRule,
        "no-multiline-comments": noMultilineCommentsRule,
        "no-object-parameters": noObjectParametersRule,
        "no-reduce-accumulator-copy": noReduceAccumulatorCopyRule,
        "no-reflect-apply": noReflectApplyRule,
        "no-reflect-get": noReflectGetRule,
        "no-runtime-typeof": noRuntimeTypeofRule,
        "no-shape-in-symbol-names": noForbiddenTermInSymbolNamesRule,
        "no-unknown-parameters": noUnknownParametersRule,
        "no-unknown-returns": noUnknownReturnsRule,
        "no-unknown-type-aliases": noUnknownTypeAliasesRule,
        "no-unsafe-dictionary-type": noUnsafeDictionaryTypeRule,
        "no-widen-then-assert": noWidenThenAssertRule,
        "require-readable-spacing": requireReadableSpacingRule,
        "require-safety-comment-for-type-assertion": requireSafetyCommentForTypeAssertionRule,
    },
});
export default projectRulesPlugin;
