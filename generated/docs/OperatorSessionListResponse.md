
# OperatorSessionListResponse

Working sessions of operators, newest first (D120).

## Properties

Name | Type
------------ | -------------
`from` | Date
`to` | Date
`items` | [Array&lt;OperatorSessionItem&gt;](OperatorSessionItem.md)
`totalCount` | number
`operators` | [Array&lt;OperatorActivityPerson&gt;](OperatorActivityPerson.md)

## Example

```typescript
import type { OperatorSessionListResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "from": null,
  "to": null,
  "items": null,
  "totalCount": null,
  "operators": null,
} satisfies OperatorSessionListResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OperatorSessionListResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


