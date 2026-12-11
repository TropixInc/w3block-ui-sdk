// Module hooks for `check-package.mjs`. The bundle imports host packages the
// way a bundler resolves them (`next/link`); Node's ESM resolver wants the file
// extension when the package has no `exports` map (`next/link.js`).
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    const isBarePackagePath = /^[^./]/.test(specifier) && !/\.[cm]?js$/.test(specifier);
    if (error?.code !== 'ERR_MODULE_NOT_FOUND' || !isBarePackagePath) throw error;
    return nextResolve(`${specifier}.js`, context);
  }
}
