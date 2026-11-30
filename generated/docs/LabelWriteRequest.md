
# LabelWriteRequest

Body of a label create or update.

## Properties

Name | Type
------------ | -------------
`entityKind` | string
`key` | string
`name` | string
`description` | string

## Example

```typescript
import type { LabelWriteRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "entityKind": null,
  "key": null,
  "name": null,
  "description": null,
} satisfies LabelWriteRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as LabelWriteRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


