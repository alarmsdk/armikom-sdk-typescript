
# OperatorActivityEventListResponse

What one operator did, oldest first (D120).

## Properties

Name | Type
------------ | -------------
`items` | [Array&lt;OperatorActivityEventItem&gt;](OperatorActivityEventItem.md)
`page` | number
`pageSize` | number
`hasNextPage` | boolean

## Example

```typescript
import type { OperatorActivityEventListResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "items": null,
  "page": null,
  "pageSize": null,
  "hasNextPage": null,
} satisfies OperatorActivityEventListResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OperatorActivityEventListResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


