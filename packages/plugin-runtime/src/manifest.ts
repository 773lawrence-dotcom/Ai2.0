/**
 * Plugin Manifest Schema
 *
 * OpenAPI-inspired JSON schema for describing an AI2 platform plugin.
 */

/** JSON Schema-compatible type descriptor */
export interface JSONSchemaProperty {
  type: 'string' | 'number' | 'integer' | 'boolean' | 'object' | 'array' | 'null';
  description?: string;
  enum?: unknown[];
  items?: JSONSchemaProperty;
  properties?: Record<string, JSONSchemaProperty>;
  required?: string[];
  default?: unknown;
}

/** A single parameter definition */
export interface PluginParameter {
  name: string;
  in: 'query' | 'body' | 'header' | 'path';
  required: boolean;
  schema: JSONSchemaProperty;
  description?: string;
}

/** A single action exposed by the plugin */
export interface PluginAction {
  /** Unique action identifier within the plugin */
  id: string;
  /** Short human-readable description */
  description: string;
  /** Input parameters */
  parameters: PluginParameter[];
  /** Expected output schema */
  outputSchema?: JSONSchemaProperty;
}

/** Full plugin manifest */
export interface PluginManifest {
  /** Unique plugin identifier (e.g. "com.example.weather") */
  id: string;
  /** Display name */
  name: string;
  /** Semver version string */
  version: string;
  /** Short description */
  description: string;
  /** Plugin author */
  author: string;
  /** Base URL or module path for execution */
  endpoint: string;
  /** Authentication type required */
  auth?: 'none' | 'bearer' | 'apiKey';
  /** Actions exposed by this plugin */
  actions: PluginAction[];
  /** Optional tags for discovery */
  tags?: string[];
}
