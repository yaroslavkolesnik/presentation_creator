/**
 * transitions.mjs — the transition names marp-cli actually understands.
 *
 * Shared by assemble.mjs (which writes the directive) and preset-check.mjs
 * (which validates what a preset declares).
 *
 * This list is **measured, not recalled.** It came from rendering one probe
 * deck in which every slide declared a different candidate transition, then
 * reading back which `@keyframes marp-*-transition-__builtin__<name>` rules
 * marp-cli actually emitted. Verified against marp-cli v4.5.0 / marp-core
 * v4.4.0.
 *
 * Two findings from that probe worth keeping:
 *
 *   `slide-up` and `slide-down` do not exist, despite reading like siblings
 *   of `slide`.
 *
 *   An unknown name is **silently ignored** — no warning, no error, the deck
 *   simply has no transition. That is the same class of quiet failure as a
 *   clipped slide, which is why assemble.mjs refuses a name that is not here
 *   rather than passing it through.
 *
 * To re-derive after a marp-cli upgrade, see references/motion.md.
 */

export const TRANSITIONS = [
  'cover', 'coverflow', 'cube', 'drop', 'explode',
  'fade', 'fade-out', 'fall', 'flip', 'glow',
  'implode', 'in-out', 'iris-in', 'iris-out', 'melt',
  'overlap', 'pivot', 'pull', 'push', 'reveal',
  'rotate', 'slide', 'star', 'swap', 'swipe',
  'swoosh', 'wipe', 'wiper', 'zoom',
];

/** `none` is not a marp transition — it is how a preset opts out of motion. */
export const isValidTransition = (name) => name === 'none' || TRANSITIONS.includes(name);
