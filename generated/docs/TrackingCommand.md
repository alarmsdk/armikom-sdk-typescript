
# TrackingCommand


## Properties

Name | Type
------------ | -------------
`id` | string
`idempotencyKey` | string
`assetId` | string
`kind` | string
`status` | string
`_final` | boolean
`reason` | string
`refusedCode` | string
`refusedReason` | string
`detail` | string
`requestedBy` | [TrackingActor](TrackingActor.md)
`requestedAt` | Date
`expiresAt` | Date
`sentAt` | Date
`completedAt` | Date
`confirmedAt` | Date

## Example

```typescript
import type { TrackingCommand } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "idempotencyKey": null,
  "assetId": null,
  "kind": null,
  "status": null,
  "_final": null,
  "reason": null,
  "refusedCode": null,
  "refusedReason": null,
  "detail": null,
  "requestedBy": null,
  "requestedAt": null,
  "expiresAt": null,
  "sentAt": null,
  "completedAt": null,
  "confirmedAt": null,
} satisfies TrackingCommand

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingCommand
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


