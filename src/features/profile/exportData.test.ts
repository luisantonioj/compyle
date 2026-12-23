import { expect, it } from 'vitest';
import { useAppStore } from '../../store/appStore';
import { buildExport } from './exportData';

it('exports every collection as readable JSON', () => {
  const data = useAppStore.getState().yleData;
  const { filename, content } = buildExport(data, new Date('2026-01-02T03:04:05Z'));

  expect(filename).toBe('compyle-export-2026-01-02.json');
  expect(JSON.parse(content)).toEqual({
    app: 'compyle',
    exportedAt: '2026-01-02T03:04:05.000Z',
    data: JSON.parse(JSON.stringify(data)),
  });
});
