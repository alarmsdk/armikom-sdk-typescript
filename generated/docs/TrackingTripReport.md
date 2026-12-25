
# TrackingTripReport


## Properties

Name | Type
------------ | -------------
`from` | Date
`to` | Date
`timeZone` | string
`items` | [Array&lt;TrackingTripReportRow&gt;](TrackingTripReportRow.md)
`hasMore` | boolean
`cursor` | string

## Example

```typescript
import type { TrackingTripReport } from ''

// TODO: Update the object below with actual values
const example = {
  "from": null,
  "to": null,
  "timeZone": null,
  "items": null,
  "hasMore": null,
  "cursor": null,
} satisfies TrackingTripReport

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingTripReport
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


