
# SideLabelsResponse

The labels of one subscriber, ordered by name.

## Properties

Name | Type
------------ | -------------
`labels` | [Array&lt;AssignedLabelItem&gt;](AssignedLabelItem.md)

## Example

```typescript
import type { SideLabelsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "labels": null,
} satisfies SideLabelsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideLabelsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


