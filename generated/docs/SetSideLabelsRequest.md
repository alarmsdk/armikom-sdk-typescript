
# SetSideLabelsRequest

Replaces a subscriber\'s labels with exactly this set. An empty list removes them all.

## Properties

Name | Type
------------ | -------------
`labelIds` | Array&lt;string&gt;

## Example

```typescript
import type { SetSideLabelsRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "labelIds": null,
} satisfies SetSideLabelsRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SetSideLabelsRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


