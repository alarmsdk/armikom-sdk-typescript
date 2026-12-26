
# OperatorSessionItem

One working session: an operator\'s sign-ins joined while the silence between them is short, so unlocking the console or a second browser does not start another row.

## Properties

Name | Type
------------ | -------------
`operatorId` | string
`operatorName` | string
`startedAt` | Date
`endedAt` | Date
`endKind` | string
`durationSeconds` | number
`signInCount` | number
`alarmsCompleted` | number
`subscriberChanges` | number
`messagesSent` | number
`idleSeconds` | number
`breakSeconds` | number

## Example

```typescript
import type { OperatorSessionItem } from ''

// TODO: Update the object below with actual values
const example = {
  "operatorId": null,
  "operatorName": null,
  "startedAt": null,
  "endedAt": null,
  "endKind": null,
  "durationSeconds": null,
  "signInCount": null,
  "alarmsCompleted": null,
  "subscriberChanges": null,
  "messagesSent": null,
  "idleSeconds": null,
  "breakSeconds": null,
} satisfies OperatorSessionItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OperatorSessionItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


