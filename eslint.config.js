import antfu from '@antfu/eslint-config';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default antfu({
  type: 'lib',
  typescript: true,
  jsonc: false,
  yaml: false,
  markdown: false,
  stylistic: {
    semi: true,
  },
  ignores: ['dist/'],
  rules: {
    'node/prefer-global/process': 'off',
  },
});
