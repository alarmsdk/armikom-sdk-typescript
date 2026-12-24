
# SidePanelZoneResponse


## Properties

Name | Type
------------ | -------------
`id` | string
`zoneNo` | number
`name` | string
`bypassed` | boolean
`zoneType` | string
`zoneTypeCode` | string
`detectorType` | string
`state` | [SidePanelZoneStateResponse](SidePanelZoneStateResponse.md)

## Example

```typescript
import type { SidePanelZoneResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "zoneNo": null,
  "name": null,
  "bypassed": null,
  "zoneType": null,
  "zoneTypeCode": null,
  "detectorType": null,
  "state": null,
} satisfies SidePanelZoneResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelZoneResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


