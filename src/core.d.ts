// core 2.0.1 ships declarations beside its .cjs entry without a types field.
declare module '@sutton-signwriting/core' {
  export { convert, fsw } from '@sutton-signwriting/core/core';
}
