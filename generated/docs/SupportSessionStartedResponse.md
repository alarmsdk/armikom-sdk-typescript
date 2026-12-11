
# SupportSessionStartedResponse

What the operator who asked for support gets: the code to read out.

## Properties

Name | Type
------------ | -------------
`sessionId` | string
`code` | string
`codeExpiresAt` | Date

## Example

```typescript
import type { SupportSessionStartedResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "sessionId": null,
  "code": null,
  "codeExpiresAt": null,
} satisfies SupportSessionStartedResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SupportSessionStartedResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


