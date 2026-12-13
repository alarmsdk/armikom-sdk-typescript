
# MonitoringCenterTestSmsResponse

The SMS left the provider without an error. Failures are problem responses with a `TEST_SMS.*` code; the provider\'s own error text is in `params.providerMessage`.

## Properties

Name | Type
------------ | -------------
`success` | boolean
`provider` | string
`message` | string

## Example

```typescript
import type { MonitoringCenterTestSmsResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "success": null,
  "provider": null,
  "message": null,
} satisfies MonitoringCenterTestSmsResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MonitoringCenterTestSmsResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


