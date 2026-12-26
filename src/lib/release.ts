// Latest release build info, fetched at build time from the R2 download host.
export interface ReleaseInfo {
  date: string | null;
  size: string | null;
}

function formatBytes(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  let v = n;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i += 1;
  }
  return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
}

function formatDate(d: Date): string {
  return (
    d.toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'UTC',
    }) + ' UTC'
  );
}

export async function latestBuildInfo(key: string): Promise<ReleaseInfo> {
  const url = `https://downloads.fodylabs.com/${key}`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return { date: null, size: null };
    const lastModified = res.headers.get('last-modified');
    const contentLength = res.headers.get('content-length');
    return {
      date: lastModified ? formatDate(new Date(lastModified)) : null,
      size: contentLength ? formatBytes(Number(contentLength)) : null,
    };
  } catch {
    return { date: null, size: null };
  }
}
