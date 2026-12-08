// Build every «يصير» logo asset (svg/) and the three board pages (boards/*.html).
// Run from ai-school/:  node brand/selected/logo/tools/build.mjs
// Then: node brand/selected/logo/tools/export.mjs (PNG exports + real-size test), then render the boards (see LOGO.md).
import path from 'node:path';
import { files, warnings } from './assets.mjs';
import { buildBoards } from './boards.mjs';
buildBoards();
console.log('svg files:', Object.keys(files).length + 1, '(incl. construction)');
console.log('warnings:', warnings.length ? [...new Set(warnings)] : 'none');
