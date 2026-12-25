import { createContext, useContext, type ComponentType, type ReactNode } from 'react';
import { useRoutes, type RouteObject } from 'react-router';
import type { z } from 'zod';
import type {
  BlockComponent,
  BlockProps,
  Emit,
  EventMap,
  HostApi,
  NoEvents,
  RouteModule,
  RouteModuleProps,
} from '@shopframe/contracts';

export type RootProps = { host: HostApi; children: ReactNode };
export type RootComponent = ComponentType<RootProps>;

export class BlockConfigError extends Error {
  constructor(blockId: string, detail: string) {
    super(`Invalid config for ${blockId}: ${detail}`);
    this.name = 'BlockConfigError';
  }
}

const RouteEmitContext = createContext<Emit<EventMap> | null>(null);

export function RouteEmitProvider({ emit, children }: { emit: Emit<any>; children: ReactNode }) {
  return <RouteEmitContext.Provider value={emit}>{children}</RouteEmitContext.Provider>;
}

export function useRouteEmit<E extends EventMap>(): Emit<E> {
  const emit = useContext(RouteEmitContext);
  if (!emit) throw new Error('useRouteEmit must be used inside a route module');
  return emit as Emit<E>;
}

type MfeOptions = {
  name: string;
  Root: RootComponent;
  routes?: RouteObject[];
};

export function createMfe({ name, Root, routes = [] }: MfeOptions) {
  function block<E extends EventMap = NoEvents>() {
    return <S extends z.ZodType>(
      blockName: string,
      schema: S,
      Component: ComponentType<BlockProps<z.output<S>, E>>,
    ): BlockComponent<z.input<S>, E> => {
      const blockId = `${name}/${blockName}`;

      function Block({ host, config, emit }: BlockProps<z.input<S>, E>) {
        const parsed = schema.safeParse(config);
        if (!parsed.success) throw new BlockConfigError(blockId, parsed.error.message);

        return (
          <Root host={host}>
            <Component host={host} config={parsed.data as z.output<S>} emit={emit} />
          </Root>
        );
      }

      Block.displayName = blockId;
      return Block;
    };
  }

  function MfeRoutes() {
    return useRoutes(routes);
  }

  function routeModule<E extends EventMap = NoEvents>(): RouteModule<E> {
    return function RouteModuleRoot({ host, emit }: RouteModuleProps<E>) {
      return (
        <Root host={host}>
          <RouteEmitProvider emit={emit}>
            <MfeRoutes />
          </RouteEmitProvider>
        </Root>
      );
    };
  }

  return { name, block, routeModule };
}
