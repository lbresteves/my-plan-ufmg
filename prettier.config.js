/** @type {import('prettier').Config} */
export default {
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 120,
  plugins: ['prettier-plugin-tailwindcss'],
  // Sort classes inside the helpers too, not only in className
  tailwindFunctions: ['cn', 'cva', 'styled'],
};
