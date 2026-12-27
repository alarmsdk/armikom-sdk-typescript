
# SideGeocodeBatchItem


## Properties

Name | Type
------------ | -------------
`sideId` | string
`sideNo` | number
`partNo` | number
`name` | string
`address` | string
`districtName` | string
`cityName` | string
`status` | string
`latitude` | string
`longitude` | string
`formattedAddress` | string

## Example

```typescript
import type { SideGeocodeBatchItem } from ''

// TODO: Update the object below with actual values
const example = {
  "sideId": null,
  "sideNo": null,
  "partNo": null,
  "name": null,
  "address": null,
  "districtName": null,
  "cityName": null,
  "status": null,
  "latitude": null,
  "longitude": null,
  "formattedAddress": null,
} satisfies SideGeocodeBatchItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideGeocodeBatchItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


