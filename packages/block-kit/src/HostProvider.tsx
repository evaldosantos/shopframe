import { createContext, useContext, type ReactNode } from 'react';
import type { EventMap, HostApi, NoEvents } from '@shopframe/contracts';

const HostContext = createContext<HostApi<any> | null>(null);

export function HostProvider({ host, children }: { host: HostApi<any>; children: ReactNode }) {
  return <HostContext.Provider value={host}>{children}</HostContext.Provider>;
}

export function useHost<E extends EventMap = NoEvents>(): HostApi<E> {
  const host = useContext(HostContext);
  if (!host) throw new Error('useHost must be used inside a Root');
  return host as HostApi<E>;
}
