'use client';

import { useState, useMemo } from 'react';
import { Model } from '@prisma/client';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

type SortConfig = {
  key: keyof Model;
  direction: 'asc' | 'desc';
} | null;

export default function LeaderboardTable({ initialModels }: { initialModels: Model[] }) {
  const [models] = useState<Model[]>(initialModels);
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);
  console.log(models);


  const sortedModels = useMemo(() => {
    const sortableModels = [...models];
    if (sortConfig !== null) {
      sortableModels.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        // Handle null values (always put them at the bottom for asc, or top for desc depending on preference,
        // but typically nulls go to the bottom)
        if (aValue === null && bValue === null) return 0;
        if (aValue === null) return 1;
        if (bValue === null) return -1;

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableModels;
  }, [models, sortConfig]);

  const requestSort = (key: keyof Model) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: keyof Model) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="w-4 h-4 opacity-30 group-hover:opacity-100 transition-opacity" />;
    }
    if (sortConfig.direction === 'asc') {
      return <ArrowUp className="w-4 h-4 text-blue-400" />;
    }
    return <ArrowDown className="w-4 h-4 text-blue-400" />;
  };

  return (
    <div className="glass-panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-white/5">
              <th className="px-6 py-4 font-semibold text-sm cursor-pointer group" onClick={() => requestSort('name')}>
                <div className="flex items-center gap-2">Model {getSortIcon('name')}</div>
              </th>
              <th className="px-6 py-4 font-semibold text-sm cursor-pointer group" onClick={() => requestSort('provider')}>
                <div className="flex items-center gap-2">Provider {getSortIcon('provider')}</div>
              </th>
              <th className="px-6 py-4 font-semibold text-sm cursor-pointer group" onClick={() => requestSort('accuracy')}>
                <div className="flex items-center gap-2">Accuracy {getSortIcon('accuracy')}</div>
              </th>
              <th className="px-6 py-4 font-semibold text-sm cursor-pointer group" onClick={() => requestSort('latencyMs')}>
                <div className="flex items-center gap-2">Latency (ms) {getSortIcon('latencyMs')}</div>
              </th>
              <th className="px-6 py-4 font-semibold text-sm cursor-pointer group" onClick={() => requestSort('costPer1k')}>
                <div className="flex items-center gap-2">Cost / 1k (USD) {getSortIcon('costPer1k')}</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {sortedModels.map((model) => (
              <tr key={model.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-white">{model.name}</td>
                <td className="px-6 py-4 text-sm text-gray-300">{model.provider}</td>
                <td className="px-6 py-4 text-sm">
                  {model.accuracy !== null ? (
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-md">
                      {model.accuracy.toFixed(3)}
                    </span>
                  ) : (
                    <span className="text-gray-500 italic">n/a</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm">
                  {model.latencyMs !== null ? (
                    <span className={`${model.latencyMs < 200 ? 'text-emerald-400' : model.latencyMs > 500 ? 'text-amber-400' : 'text-gray-300'}`}>
                      {model.latencyMs}
                    </span>
                  ) : (
                    <span className="text-gray-500 italic">n/a</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-300">
                  {model.costPer1k !== null ? (
                    `$${model.costPer1k.toFixed(2)}`
                  ) : (
                    <span className="text-gray-500 italic">n/a</span>
                  )}
                </td>
              </tr>
            ))}
            {sortedModels.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                  No models available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
