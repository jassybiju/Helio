import type { Bind, MapToResolvedValueInjectOptions } from "inversify";

export function bindClass<T, Args extends unknown[]>(
  bind: Bind,
  implementation: new (...args: NoInfer<Args>) => T,
  ...dependencies: MapToResolvedValueInjectOptions<Args>
): void {
  bind(implementation).toResolvedValue<Args>(
    (...args) => new implementation(...args),
    dependencies
  );
}
