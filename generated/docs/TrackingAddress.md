
# TrackingAddress

A place on the map with its address. It belongs to no vehicle.

## Properties

Name | Type
------------ | -------------
`label` | string
`lat` | number
`lon` | number
`street` | string
`houseNumber` | string
`district` | string
`city` | string
`postcode` | string
`country` | string

## Example

```typescript
import type { TrackingAddress } from ''

// TODO: Update the object below with actual values
const example = {
  "label": null,
  "lat": null,
  "lon": null,
  "street": null,
  "houseNumber": null,
  "district": null,
  "city": null,
  "postcode": null,
  "country": null,
} satisfies TrackingAddress

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingAddress
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


