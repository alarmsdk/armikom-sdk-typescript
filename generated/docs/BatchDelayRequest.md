
# BatchDelayRequest


## Properties

Name | Type
------------ | -------------
`signalCodes` | Array&lt;string&gt;
`delayMinutes` | number
`cutoffUtc` | Date
`brandId` | string
`modelId` | string
`dealerId` | string

## Example

```typescript
import type { BatchDelayRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "signalCodes": null,
  "delayMinutes": null,
  "cutoffUtc": null,
  "brandId": null,
  "modelId": null,
  "dealerId": null,
} satisfies BatchDelayRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as BatchDelayRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


