import type { EventBus, EventMap } from '@shopframe/contracts';

export function createEventBus<E extends EventMap>(): EventBus<E> {
  const target = new EventTarget();

  return {
    emit(type, payload) {
      target.dispatchEvent(new CustomEvent(type, { detail: payload }));
    },
    on(type, handler) {
      const listener = (event: Event) => handler((event as CustomEvent<E[typeof type]>).detail);
      target.addEventListener(type, listener);
      return () => target.removeEventListener(type, listener);
    },
  };
}
