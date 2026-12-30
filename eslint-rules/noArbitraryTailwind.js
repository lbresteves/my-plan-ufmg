// Flags arbitrary Tailwind values with a fixed color or size: bg-[#173A58], p-[13px].
// Variant selectors such as [&_svg]:size-4 or aria-invalid: are allowed.
const ARBITRARY_VALUE = /-\[(#[0-9a-fA-F]{3,8}|\d+(\.\d+)?(px|rem|em))\]/;

export default {
  meta: {
    type: 'problem',
    messages: { arbitrary: 'No arbitrary Tailwind values ({{ value }}). Use a semantic token.' },
    schema: [],
  },
  create(context) {
    const check = (node, text) => {
      const match = typeof text === 'string' && text.match(ARBITRARY_VALUE);
      if (match) context.report({ node, messageId: 'arbitrary', data: { value: match[0] } });
    };
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value.raw),
    };
  },
};
