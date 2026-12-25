
# TrackingExternalMapSource

Optional outside raster or satellite source. Off by default. When it is on, the browser talks to that server and tells it which part of the map the user looks at.

## Properties

Name | Type
------------ | -------------
`enabled` | boolean
`name` | string
`tileUrl` | string
`attribution` | string
`maxZoom` | number

## Example

```typescript
import type { TrackingExternalMapSource } from ''

// TODO: Update the object below with actual values
const example = {
  "enabled": null,
  "name": null,
  "tileUrl": null,
  "attribution": null,
  "maxZoom": null,
} satisfies TrackingExternalMapSource

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingExternalMapSource
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


