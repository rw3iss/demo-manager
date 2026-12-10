import styles from './ViewToggle.module.scss';
import { cx } from '@/lib/cx';

/** Header icon-button bar for page view options. For now: one "full view" toggle. */
export function ViewToggle({ full, onToggle }: { full: boolean; onToggle: () => void }) {
  const label = full ? 'Default view' : 'Full view';
  return (
    <div class={styles.bar} role="toolbar" aria-label="View">
      <button
        type="button"
        class={cx(styles.btn, full && styles.on)}
        aria-pressed={full}
        aria-label={label}
        title={label}
        onClick={onToggle}
      >
        {/* Edge bars with arrows: they point out (expand) in default view and
            flip to point in (collapse) in full view. */}
        <svg class={styles.icon} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M3 5 V19 M21 5 V19" />
          <path d="M7.5 12 H16.5" />
          <path class={styles.arrow} d="M10 8.5 L6.5 12 L10 15.5" />
          <path class={styles.arrow} d="M14 8.5 L17.5 12 L14 15.5" />
        </svg>
      </button>
    </div>
  );
}
