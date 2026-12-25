
# TrackingServiceMode

A period of work on a vehicle or its device. Its events are stored, marked as test, and do not become alarms.

## Properties

Name | Type
------------ | -------------
`active` | boolean
`startedAt` | Date
`until` | Date
`endedAt` | Date
`reason` | string
`startedBy` | [TrackingActor](TrackingActor.md)
`endedBy` | [TrackingActor](TrackingActor.md)

## Example

```typescript
import type { TrackingServiceMode } from ''

// TODO: Update the object below with actual values
const example = {
  "active": null,
  "startedAt": null,
  "until": null,
  "endedAt": null,
  "reason": null,
  "startedBy": null,
  "endedBy": null,
} satisfies TrackingServiceMode

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingServiceMode
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


