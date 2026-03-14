import type { PluginManifest } from './manifest';

/**
 * In-memory plugin registry.
 * Stores and retrieves plugin manifests, enabling discovery and execution routing.
 */
export class PluginRegistry {
  private plugins: Map<string, PluginManifest> = new Map();

  /**
   * Register a plugin manifest.
   * Throws if a plugin with the same id already exists.
   */
  register(manifest: PluginManifest): void {
    if (this.plugins.has(manifest.id)) {
      throw new Error(`Plugin "${manifest.id}" is already registered.`);
    }
    this.plugins.set(manifest.id, manifest);
  }

  /**
   * Unregister a plugin by id.
   * Returns true if removed, false if not found.
   */
  unregister(id: string): boolean {
    return this.plugins.delete(id);
  }

  /**
   * Retrieve a plugin manifest by id.
   */
  get(id: string): PluginManifest | undefined {
    return this.plugins.get(id);
  }

  /**
   * List all registered plugins.
   */
  list(): PluginManifest[] {
    return Array.from(this.plugins.values());
  }

  /**
   * Find plugins by tag.
   */
  findByTag(tag: string): PluginManifest[] {
    return this.list().filter((p) => p.tags?.includes(tag));
  }

  /**
   * Check whether a plugin is registered.
   */
  has(id: string): boolean {
    return this.plugins.has(id);
  }

  /**
   * Clear all registered plugins (useful for testing).
   */
  clear(): void {
    this.plugins.clear();
  }
}
