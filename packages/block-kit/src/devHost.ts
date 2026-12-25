import type { EventMap, HostApi, HostUser, NoEvents } from '@shopframe/contracts';
import { createEventBus } from './eventBus';

type DevHostOptions = {
  navigate?: (to: string) => void;
  user?: HostUser | null;
};

export function createDevHost<E extends EventMap = NoEvents>({
  navigate,
  user = { id: 'dev', name: 'Dev user' },
}: DevHostOptions = {}): HostApi<E> {
  return {
    navigate: navigate ?? ((to) => console.info('[dev host] navigate', to)),
    getUser: () => user,
    events: createEventBus<E>(),
  };
}
