
# OnboardingCompleteRequest

D112: `POST /v1/onboarding/complete`.

## Properties

Name | Type
------------ | -------------
`name` | string
`phone` | string
`verificationToken` | string
`brandId` | string
`modelId` | string
`fcmToken` | string
`deviceId` | string
`deviceName` | string
`deviceType` | string
`platform` | string
`osVersion` | string
`appVersion` | string

## Example

```typescript
import type { OnboardingCompleteRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "phone": null,
  "verificationToken": null,
  "brandId": null,
  "modelId": null,
  "fcmToken": null,
  "deviceId": null,
  "deviceName": null,
  "deviceType": null,
  "platform": null,
  "osVersion": null,
  "appVersion": null,
} satisfies OnboardingCompleteRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OnboardingCompleteRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


