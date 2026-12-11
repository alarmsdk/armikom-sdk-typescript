
# SupportFramesResponse


## Properties

Name | Type
------------ | -------------
`state` | string
`endReason` | string
`frames` | [Array&lt;SupportFrameDto&gt;](SupportFrameDto.md)
`snapshotSeq` | number

## Example

```typescript
import type { SupportFramesResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "state": null,
  "endReason": null,
  "frames": null,
  "snapshotSeq": null,
} satisfies SupportFramesResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SupportFramesResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


