
# SideSubResourceBatchResponse

Result of a contacts / users / zones batch save.

## Properties

Name | Type
------------ | -------------
`createdIds` | Array&lt;string&gt;
`updated` | number
`deleted` | number

## Example

```typescript
import type { SideSubResourceBatchResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "createdIds": null,
  "updated": null,
  "deleted": null,
} satisfies SideSubResourceBatchResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideSubResourceBatchResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


