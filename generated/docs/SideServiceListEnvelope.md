
# SideServiceListEnvelope


## Properties

Name | Type
------------ | -------------
`items` | [Array&lt;SideServiceResponse&gt;](SideServiceResponse.md)
`hasMore` | boolean
`totalCount` | number
`cursor` | string

## Example

```typescript
import type { SideServiceListEnvelope } from ''

// TODO: Update the object below with actual values
const example = {
  "items": null,
  "hasMore": null,
  "totalCount": null,
  "cursor": null,
} satisfies SideServiceListEnvelope

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideServiceListEnvelope
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


