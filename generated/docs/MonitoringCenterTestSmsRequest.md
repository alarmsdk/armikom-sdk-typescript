
# MonitoringCenterTestSmsRequest

`POST /v1/admin/monitoring-centers/{id}/test-sms`: one SMS through the centre\'s             <em>saved</em> SMS provider settings (save first, then test).

## Properties

Name | Type
------------ | -------------
`phone` | string
`message` | string

## Example

```typescript
import type { MonitoringCenterTestSmsRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "phone": null,
  "message": null,
} satisfies MonitoringCenterTestSmsRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MonitoringCenterTestSmsRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


