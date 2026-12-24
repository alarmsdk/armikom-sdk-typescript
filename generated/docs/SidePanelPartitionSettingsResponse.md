
# SidePanelPartitionSettingsResponse


## Properties

Name | Type
------------ | -------------
`partitionNo` | number
`name` | string
`entryDelaySeconds` | number
`exitDelaySeconds` | number

## Example

```typescript
import type { SidePanelPartitionSettingsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "partitionNo": null,
  "name": null,
  "entryDelaySeconds": null,
  "exitDelaySeconds": null,
} satisfies SidePanelPartitionSettingsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelPartitionSettingsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


