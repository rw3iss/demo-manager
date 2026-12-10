import { useEffect, useState } from 'preact/hooks';
import styles from './PublicHome.module.scss';
import { Spinner } from '@/components/ui/Spinner';
import { formatRelativeTime } from '@/lib/format';
import { api } from '@/services/api';
import type { PublicProjectView } from '@/services/types';

/** Public landing: one card per live project; each opens its current version in a new tab. */
export function PublicHome() {
  const [projects, setProjects] = useState<PublicProjectView[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.listPublicProjects()
      .then(setProjects)
      .catch((e: Error) => setError(e.message || 'Could not load demos.'));
  }, []);

  return (
    <div class={styles.page}>
      <header class={styles.header}>
        <h1 class={styles.title}>Demos</h1>
        <p class={styles.subtitle}>
          {projects ? `${projects.length} project${projects.length === 1 ? '' : 's'}` : 'Loading…'}
        </p>
      </header>

      {!projects && !error && <Spinner label="Loading demos" />}
      {error && <p class={styles.error}>{error}</p>}
      {projects && projects.length === 0 && <p class={styles.empty}>No demos are published yet.</p>}

      {projects && projects.length > 0 && (
        <div class={styles.grid}>
          {projects.map((p) => (
            <a key={p.slug} class={styles.card} href={p.url} target="_blank" rel="noopener">
              <div class={styles.titleRow}>
                <h2 class={styles.name}>{p.name}</h2>
                <span class={styles.badge}>v{p.version}</span>
              </div>
              {p.description && <p class={styles.desc}>{p.description}</p>}
              <div class={styles.foot}>
                <span class={styles.meta}>
                  {p.versionName ? `${p.versionName} · ` : ''}
                  {formatRelativeTime(p.updatedAt)}
                </span>
                <span class={styles.open}>Open ↗</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
