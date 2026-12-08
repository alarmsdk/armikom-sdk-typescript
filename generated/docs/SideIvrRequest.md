
# SideIvrRequest

Body of `POST` and `PUT /v1/sides/{sideId}/ivr-rules`. Full replacement on PUT.

## Properties

Name | Type
------------ | -------------
`alarmCategoryId` | string
`active` | boolean
`startTime` | string
`endTime` | string
`callType` | number

## Example

```typescript
import type { SideIvrRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "alarmCategoryId": null,
  "active": null,
  "startTime": null,
  "endTime": null,
  "callType": null,
} satisfies SideIvrRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideIvrRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


