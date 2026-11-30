
# SideLabelBatchRequest

Adds labels to, and removes labels from, many subscribers at once.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`add` | Array&lt;string&gt;
`remove` | Array&lt;string&gt;

## Example

```typescript
import type { SideLabelBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "add": null,
  "remove": null,
} satisfies SideLabelBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideLabelBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


