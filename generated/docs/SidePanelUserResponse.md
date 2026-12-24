
# SidePanelUserResponse


## Properties

Name | Type
------------ | -------------
`userNo` | number
`name` | string
`role` | [SidePanelUserRole](SidePanelUserRole.md)
`hasCode` | boolean
`hasDuressCode` | boolean
`enabled` | boolean
`partitions` | Array&lt;number&gt;

## Example

```typescript
import type { SidePanelUserResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "userNo": null,
  "name": null,
  "role": null,
  "hasCode": null,
  "hasDuressCode": null,
  "enabled": null,
  "partitions": null,
} satisfies SidePanelUserResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelUserResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


