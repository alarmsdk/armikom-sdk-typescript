
# MonitoringCenterTestMailRequest

Body of `POST /v1/admin/monitoring-centers/{id}/test-mail` (D109): one e-mail through the centre\'s saved SMTP settings (MailHost/MailPort/MailSsl/MailUser), the same path alarm mails take.

## Properties

Name | Type
------------ | -------------
`to` | string

## Example

```typescript
import type { MonitoringCenterTestMailRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "to": null,
} satisfies MonitoringCenterTestMailRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MonitoringCenterTestMailRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


