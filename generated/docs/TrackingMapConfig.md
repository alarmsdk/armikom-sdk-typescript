
# TrackingMapConfig

Answer of `GET /v1/tracking/map/config`: what a client needs to draw a map. No vehicle and no place of a subscriber is in it.

## Properties

Name | Type
------------ | -------------
`available` | boolean
`styleUrl` | string
`styleDarkUrl` | string
`styleWallUrl` | string
`extent` | Array&lt;number&gt;
`attribution` | string
`geocoderEnabled` | boolean
`geocoderHealthy` | boolean
`routingEnabled` | boolean
`routingHealthy` | boolean
`externalSource` | [TrackingExternalMapSource](TrackingExternalMapSource.md)

## Example

```typescript
import type { TrackingMapConfig } from ''

// TODO: Update the object below with actual values
const example = {
  "available": null,
  "styleUrl": null,
  "styleDarkUrl": null,
  "styleWallUrl": null,
  "extent": null,
  "attribution": null,
  "geocoderEnabled": null,
  "geocoderHealthy": null,
  "routingEnabled": null,
  "routingHealthy": null,
  "externalSource": null,
} satisfies TrackingMapConfig

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingMapConfig
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


