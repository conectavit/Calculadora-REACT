import { useEffect, useState } from 'react';

function parse() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = hash.split('?');
  return { page: path || 'visao-geral', params: Object.fromEntries(new URLSearchParams(query)) };
}

export function navigate(page, params = {}) {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== '' && v !== null));
  const qs = new URLSearchParams(clean).toString();
  window.location.hash = `/${page}${qs ? '?' + qs : ''}`;
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      document.querySelector('.main')?.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
