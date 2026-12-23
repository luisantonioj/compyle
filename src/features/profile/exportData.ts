import type { UserData } from '../../types';

export function buildExport(data: UserData, now = new Date()) {
  return {
    filename: `compyle-export-${now.toISOString().slice(0, 10)}.json`,
    content: JSON.stringify({ app: 'compyle', exportedAt: now.toISOString(), data }, null, 2),
  };
}

export function downloadExport(data: UserData) {
  const { filename, content } = buildExport(data);
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
