type Constructor<T = unknown> = new (...args: unknown[]) => T;
type Factory<T = unknown> = () => T;

class DIContainer {
  private services = new Map<symbol, Constructor | Factory>();
  private instances = new Map<symbol, unknown>();

  register<T>(token: symbol, implementation: Constructor<T>): void {
    this.services.set(token, implementation);
  }

  registerFactory<T>(token: symbol, factory: Factory<T>): void {
    this.services.set(token, factory);
  }

  registerSingleton<T>(token: symbol, implementation: Constructor<T>): void {
    this.register(token, implementation);
  }

  resolve<T>(token: symbol): T {
    if (this.instances.has(token)) {
      return this.instances.get(token) as T;
    }

    const implementation = this.services.get(token);

    if (!implementation) {
      throw new Error(`No implementation found for ${token.toString()}`);
    }

    if (typeof implementation === 'function' && implementation.length === 0) {
      const instance = (implementation as Factory<T>)();
      return instance;
    }

    const instance = new (implementation as Constructor<T>)();
    this.instances.set(token, instance);

    return instance;
  }

  resolveWithArgs<T>(token: symbol, ...args: unknown[]): T {
    const implementation = this.services.get(token);

    if (!implementation) {
      throw new Error(`No implementation found for ${token.toString()}`);
    }

    return new (implementation as Constructor<T>)(...args);
  }

  clear(): void {
    this.instances.clear();
  }
}

export const container = new DIContainer();
