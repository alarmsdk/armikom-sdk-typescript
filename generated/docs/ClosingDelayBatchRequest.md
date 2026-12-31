
# ClosingDelayBatchRequest

Postpones the expected closing of many subscribers (same modes as the single call).

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`mode` | string
`delayTime` | number
`timeUnit` | string
`closingDate` | Date
`note` | string
`includeClosed` | boolean

## Example

```typescript
import type { ClosingDelayBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "mode": null,
  "delayTime": null,
  "timeUnit": null,
  "closingDate": null,
  "note": null,
  "includeClosed": null,
} satisfies ClosingDelayBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClosingDelayBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


