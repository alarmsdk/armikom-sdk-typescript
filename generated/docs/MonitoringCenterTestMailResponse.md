
# MonitoringCenterTestMailResponse

The SMTP server accepted the mail. Failures are problem responses with a `TEST_MAIL.*` code; the server\'s own error text is in `params.serverMessage`, the host:port in `params.server`.

## Properties

Name | Type
------------ | -------------
`success` | boolean
`server` | string
`message` | string

## Example

```typescript
import type { MonitoringCenterTestMailResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "success": null,
  "server": null,
  "message": null,
} satisfies MonitoringCenterTestMailResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MonitoringCenterTestMailResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


