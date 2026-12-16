import { useEffect } from 'react';

export function useRouteMeta(title, description) {
  useEffect(() => {
    if (title) {
      document.title = `${title} — Ansul.exe`;
    }
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
