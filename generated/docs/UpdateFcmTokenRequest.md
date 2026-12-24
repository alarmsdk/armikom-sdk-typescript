
# UpdateFcmTokenRequest

D112: `PUT /v1/auth/devices/current/fcm-token`.

## Properties

Name | Type
------------ | -------------
`fcmToken` | string
`deviceId` | string
`platform` | string
`osVersion` | string
`appVersion` | string

## Example

```typescript
import type { UpdateFcmTokenRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "fcmToken": null,
  "deviceId": null,
  "platform": null,
  "osVersion": null,
  "appVersion": null,
} satisfies UpdateFcmTokenRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateFcmTokenRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


