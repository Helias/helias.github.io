import { useCallback, useState } from 'react';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function replaceQueryParam(param: string, value: string | null): void {
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set(param, value);
  } else {
    url.searchParams.delete(param);
  }
  window.history.replaceState(window.history.state, '', url);
}

/**
 * Selection state mirrored in the `?<param>=<slug>` query parameter, so a link to the page
 * reopens the same item. A query parameter rather than a hash, because hashes already drive the
 * section anchors and the About tabs.
 *
 * `prev`/`next` step through `navItems` (the list as the user sees it) and are undefined at its
 * ends. An item opened by a link that `navItems` hides is navigated within the full `items`.
 */
export function useDeepLinkedItem<T>(
  param: string,
  items: readonly T[],
  getTitle: (item: T) => string,
  navItems: readonly T[] = items,
) {
  const [selected, setSelected] = useState<T | null>(() => {
    const slug = new URLSearchParams(window.location.search).get(param);
    return items.find((item) => slugify(getTitle(item)) === slug) ?? null;
  });

  const open = useCallback(
    (item: T) => {
      setSelected(item);
      replaceQueryParam(param, slugify(getTitle(item)));
    },
    [param, getTitle],
  );

  const close = useCallback(() => {
    setSelected(null);
    replaceQueryParam(param, null);
  }, [param]);

  const list = selected !== null && navItems.includes(selected) ? navItems : items;
  const index = selected === null ? -1 : list.indexOf(selected);
  const prev = index > 0 ? () => open(list[index - 1]) : undefined;
  const next = index >= 0 && index < list.length - 1 ? () => open(list[index + 1]) : undefined;

  return { selected, open, close, prev, next };
}
