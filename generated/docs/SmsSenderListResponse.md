
# SmsSenderListResponse


## Properties

Name | Type
------------ | -------------
`items` | [Array&lt;SmsSenderItem&gt;](SmsSenderItem.md)
`maxTextLength` | number
`maxPhones` | number

## Example

```typescript
import type { SmsSenderListResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "items": null,
  "maxTextLength": null,
  "maxPhones": null,
} satisfies SmsSenderListResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SmsSenderListResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


