'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { HealthStatusResponse } from '@/types/api';

export function HealthStatus() {
  const [data, setData] = useState<HealthStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api
      .get<HealthStatusResponse>('/health')
      .then((res) => {
        if (active) {
          setData(res);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setData(null);
          setError(err instanceof Error ? err.message : 'Backend connection failed.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-base font-semibold text-slate-900">Backend Connection</h1>

      <div className="mt-4 text-sm">
        {loading && <p className="text-slate-500">Checking connection...</p>}

        {!loading && error && (
          <div className="rounded-md bg-red-50 p-3 text-red-700">
            <p className="font-medium">Disconnected</p>
            <p className="mt-1 text-xs">{error}</p>
          </div>
        )}

        {!loading && data && (
          <div className="rounded-md bg-emerald-50 p-3 text-emerald-800">
            <p className="font-medium">Connected</p>
            <p className="mt-1 text-xs">
              API: {data.status} | Database: {data.database}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
