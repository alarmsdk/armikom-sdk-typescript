
# FirebaseTokenResponse

D112: `GET /v1/auth/firebase-token`.

## Properties

Name | Type
------------ | -------------
`firebaseToken` | string
`firebase` | [MobileFirebaseConfig](MobileFirebaseConfig.md)

## Example

```typescript
import type { FirebaseTokenResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "firebaseToken": null,
  "firebase": null,
} satisfies FirebaseTokenResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FirebaseTokenResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


