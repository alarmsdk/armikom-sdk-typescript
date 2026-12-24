
# SidePanelUserUpdateRequest

Fields left out keep their value.

## Properties

Name | Type
------------ | -------------
`name` | string
`role` | [SidePanelUserRole](SidePanelUserRole.md)
`code` | string
`duressCode` | string
`enabled` | boolean
`partitions` | Array&lt;number&gt;

## Example

```typescript
import type { SidePanelUserUpdateRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "role": null,
  "code": null,
  "duressCode": null,
  "enabled": null,
  "partitions": null,
} satisfies SidePanelUserUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelUserUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


