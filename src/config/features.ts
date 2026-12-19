/**
 * Single-source feature flags.
 * Flip any boolean to restore or hide the corresponding section without deleting code.
 */
export const FEATURE_FLAGS = {
  /** Engineering Sandbox (tile shuffle playground) — hidden to keep the page focused */
  SHOW_ENGINEERING_SANDBOX: false,
  /** Dead "CASE STUDY [SOON]" button on project cards */
  SHOW_CASE_STUDY_SOON: false,
  /** Faint bottom-right keyboard easter-egg hint in Contact */
  SHOW_EASTER_EGG_HINT: false,
  /** Sticky inline View Mode bar below the Hero (header RoleSelector still switches all 6 modes) */
  SHOW_MODE_BAR: false,
  /** Enable simulated Lighthouse widget inside Manager mode */
  SHOW_SIMULATED_PERFORMANCE: true,
} as const;
