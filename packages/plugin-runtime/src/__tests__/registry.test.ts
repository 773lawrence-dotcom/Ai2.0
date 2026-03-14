import { PluginRegistry } from '../registry';
import type { PluginManifest } from '../manifest';

const samplePlugin: PluginManifest = {
  id: 'com.example.weather',
  name: 'Weather Plugin',
  version: '1.0.0',
  description: 'Fetches weather data',
  author: 'Test Author',
  endpoint: 'https://api.example.com/weather',
  auth: 'bearer',
  tags: ['weather', 'data'],
  actions: [
    {
      id: 'get-weather',
      description: 'Get current weather',
      parameters: [
        {
          name: 'city',
          in: 'query',
          required: true,
          schema: { type: 'string' },
          description: 'City name',
        },
      ],
      outputSchema: { type: 'object' },
    },
  ],
};

describe('PluginRegistry', () => {
  let registry: PluginRegistry;

  beforeEach(() => {
    registry = new PluginRegistry();
  });

  it('registers a plugin', () => {
    registry.register(samplePlugin);
    expect(registry.has('com.example.weather')).toBe(true);
  });

  it('retrieves a registered plugin', () => {
    registry.register(samplePlugin);
    const found = registry.get('com.example.weather');
    expect(found?.name).toBe('Weather Plugin');
  });

  it('throws when registering duplicate plugin', () => {
    registry.register(samplePlugin);
    expect(() => registry.register(samplePlugin)).toThrow('already registered');
  });

  it('lists all registered plugins', () => {
    registry.register(samplePlugin);
    expect(registry.list()).toHaveLength(1);
  });

  it('unregisters a plugin', () => {
    registry.register(samplePlugin);
    const result = registry.unregister('com.example.weather');
    expect(result).toBe(true);
    expect(registry.has('com.example.weather')).toBe(false);
  });

  it('returns false when unregistering non-existent plugin', () => {
    expect(registry.unregister('does-not-exist')).toBe(false);
  });

  it('finds plugins by tag', () => {
    registry.register(samplePlugin);
    const found = registry.findByTag('weather');
    expect(found).toHaveLength(1);
    expect(registry.findByTag('nonexistent')).toHaveLength(0);
  });

  it('clears all plugins', () => {
    registry.register(samplePlugin);
    registry.clear();
    expect(registry.list()).toHaveLength(0);
  });
});
