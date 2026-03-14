# Plugin Manifest Reference

## Schema

A plugin manifest is a JSON object conforming to `PluginManifest` from `@ai2/plugin-runtime`.

```json
{
  "id": "com.example.weather",
  "name": "Weather Plugin",
  "version": "1.0.0",
  "description": "Fetches current weather data",
  "author": "Your Name",
  "endpoint": "https://api.example.com/weather",
  "auth": "bearer",
  "tags": ["weather", "data"],
  "actions": [
    {
      "id": "get-weather",
      "description": "Get current weather for a city",
      "parameters": [
        {
          "name": "city",
          "in": "query",
          "required": true,
          "schema": { "type": "string" },
          "description": "City name"
        }
      ],
      "outputSchema": {
        "type": "object",
        "properties": {
          "temperature": { "type": "number" },
          "condition": { "type": "string" }
        }
      }
    }
  ]
}
```

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✓ | Unique plugin identifier (reverse-domain format recommended) |
| `name` | string | ✓ | Display name |
| `version` | string | ✓ | Semver version |
| `description` | string | ✓ | Short description |
| `author` | string | ✓ | Plugin author |
| `endpoint` | string | ✓ | Base URL or module path |
| `auth` | enum | – | `none` \| `bearer` \| `apiKey` |
| `tags` | string[] | – | Discovery tags |
| `actions` | PluginAction[] | ✓ | Actions exposed by plugin |

## Registering a Plugin

```bash
curl -X POST http://localhost:3001/plugins \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d @manifest.json
```
