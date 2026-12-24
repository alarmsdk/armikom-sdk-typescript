
# OnboardingCompleteResponse

The new account is signed in: the same tokens as `POST /v1/auth/login` (type=mobile), plus the pending subscriber that was created.

## Properties

Name | Type
------------ | -------------
`accessToken` | string
`refreshToken` | string
`expiresAt` | Date
`user` | [UserInfo](UserInfo.md)
`firebaseToken` | string
`firebase` | [MobileFirebaseConfig](MobileFirebaseConfig.md)
`sideId` | string

## Example

```typescript
import type { OnboardingCompleteResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "accessToken": null,
  "refreshToken": null,
  "expiresAt": null,
  "user": null,
  "firebaseToken": null,
  "firebase": null,
  "sideId": null,
} satisfies OnboardingCompleteResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OnboardingCompleteResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


