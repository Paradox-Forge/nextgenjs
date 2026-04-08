export interface Plugin {
  name: string;
  install(app: App): void;
}

export interface App {
  use(plugin: Plugin): App;
  provide<T>(key: string, value: T): App;
  resolve<T>(key: string): T | undefined;
}

export function createApp(): App {
  const plugins = new Set<string>();
  const registry = new Map<string, unknown>();

  const app: App = {
    use(plugin) {
      if (plugins.has(plugin.name)) {
        return app;
      }
      plugins.add(plugin.name);
      plugin.install(app);
      return app;
    },
    provide(key, value) {
      registry.set(key, value);
      return app;
    },
    resolve<T>(key: string) {
      return registry.get(key) as T | undefined;
    }
  };

  return app;
}
