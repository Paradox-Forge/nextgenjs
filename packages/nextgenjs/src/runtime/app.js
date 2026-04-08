export function createApp() {
    const plugins = new Set();
    const registry = new Map();
    const app = {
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
        resolve(key) {
            return registry.get(key);
        }
    };
    return app;
}
//# sourceMappingURL=app.js.map