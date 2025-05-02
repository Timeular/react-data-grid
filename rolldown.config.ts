// @ts-check
import { isAbsolute } from 'node:path';
import wyw from '@wyw-in-js/rollup';
import { defineConfig } from 'rolldown';

import pkg from './package.json' with { type: 'json' };

export default defineConfig({
  input: './src/index.ts',
  output: {
    dir: 'lib',
    entryFileNames: 'bundle.js',
    cssEntryFileNames: 'styles.css',
    sourcemap: true,
    format: 'cjs'
  },
  jsx: 'react',
  platform: 'browser',
  external: (id) => !id.startsWith('.') && !isAbsolute(id),
  plugins: [
    // @ts-expect-error
    wyw({
      preprocessor: 'none',
      classNameSlug(hash: string) {
        // We add the package version as suffix to avoid style conflicts
        // between multiple versions of RDG on the same page.
        return `${hash}${pkg.version.replaceAll('.', '-')}`;
      }
    })
  ]
});
