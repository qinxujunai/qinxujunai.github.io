// Only a restricted Bilibili video page is eligible for a metadata check.
// An accessible metadata record confirms the publication, not playback.
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
export const pending = 'Bilibili status unconfirmed';
export async function probe(address, get = fetch, wait = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  const video = /^https:\/\/www\.bilibili\.com\/video\/(BV[A-Za-z0-9]{10})\/?$/.exec(address)?.[1];
  let failure;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const signal = AbortSignal.timeout(18000);
      let current = new URL(address);
      for (let depth = 0; depth <= 5; depth++) {
        if (current.protocol !== 'https:' || current.username || current.password) return 'invalid redirect';
        const r = await get(current, {redirect:'manual', signal, headers:{'user-agent':UA, range:'bytes=0-1023'}});
        await r.body?.cancel();
        if (r.ok) return r.status;
        if ([301,302,303,307,308].includes(r.status)) {
          const location = r.headers.get('location');
          if (!location || depth === 5) return 'invalid redirect';
          current = new URL(location, current);
          continue;
        }
        if (r.status === 412 && video && current.href === address) {
          const api = await get('https://api.bilibili.com/x/web-interface/view?bvid=' + video,
            { signal, redirect: 'error', headers: { 'user-agent':UA } }).catch(() => null);
          if (api?.status === 404 || api?.status === 410) return api.status;
          const record = api?.ok ? await api.json().catch(() => null) : null;
          if (record?.code === 0 && record.data?.bvid === video) {
            if (record.data.state === 0 && record.data.duration > 0) return 'published (metadata after HTTP 412)';
            if (Number.isInteger(record.data.state) && record.data.state !== 0) return 'video unavailable';
          }
          if ([-404,62002,62012].includes(record?.code)) return 'video unavailable';
          return pending;
        }
        if (r.status !== 429 && r.status < 500) return r.status;
        failure = r.status;
        break;
      }
    } catch (e) { failure = e.name; }
    if (attempt < 2) await wait(2000 * (attempt + 1));
  }
  return failure;
}
export function verified(result) {
  return typeof result === 'number' ? result >= 200 && result < 300 : result === 'published (metadata after HTTP 412)';
}
