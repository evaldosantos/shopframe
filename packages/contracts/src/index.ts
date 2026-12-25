import type { ComponentType } from 'react';

export type EventMap = Record<string, unknown>;
export type NoEvents = Record<never, never>;

export interface EventBus<E extends EventMap> {
  emit<K extends keyof E & string>(type: K, payload: E[K]): void;
  on<K extends keyof E & string>(type: K, handler: (payload: E[K]) => void): () => void;
}

export interface HostUser {
  id: string;
  name: string;
}

export interface HostApi<E extends EventMap = NoEvents> {
  navigate(to: string): void;
  getUser(): HostUser | null;
  events: EventBus<E>;
}

export type Emit<E extends EventMap> = <K extends keyof E & string>(type: K, payload: E[K]) => void;

export interface BlockProps<C = Record<string, never>, E extends EventMap = NoEvents> {
  host: HostApi;
  config: C;
  emit: Emit<E>;
}

export type BlockComponent<C = any, E extends EventMap = any> = ComponentType<BlockProps<C, E>> & {
  readonly __api?: { config: C; events: E };
};

export interface RouteModuleProps<E extends EventMap = NoEvents> {
  host: HostApi;
  emit: Emit<E>;
}

export type RouteModule<E extends EventMap = any> = ComponentType<RouteModuleProps<E>> & {
  readonly __api?: { events: E };
};

export type ConfigOf<B> = B extends { readonly __api?: { config: infer C } } ? C : never;
export type EventsOf<B> = B extends { readonly __api?: { events: infer E } } ? E : never;

export type Handlers<E extends EventMap, H = HostApi> = {
  [K in keyof E]?: (payload: E[K], host: H) => void;
};

export type MfeInit<C extends EventMap = NoEvents> = (host: HostApi<C>) => () => void;
