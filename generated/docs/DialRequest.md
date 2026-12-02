
# DialRequest


## Properties

Name | Type
------------ | -------------
`phoneNumber` | string
`sideId` | string
`signalEventId` | string
`contactName` | string
`monitoringCenterId` | string
`mode` | string

## Example

```typescript
import type { DialRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "phoneNumber": null,
  "sideId": null,
  "signalEventId": null,
  "contactName": null,
  "monitoringCenterId": null,
  "mode": null,
} satisfies DialRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DialRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


