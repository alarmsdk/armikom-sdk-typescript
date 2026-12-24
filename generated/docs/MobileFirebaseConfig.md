
# MobileFirebaseConfig

D112: client config of a monitoring centre\'s Firebase project, for `Firebase.initializeApp`. Same field names as Api.Customer\'s `FirebaseConfigurationResponse`.

## Properties

Name | Type
------------ | -------------
`apiKey` | string
`androidAppId` | string
`iosAppId` | string
`messagingSenderId` | string
`projectId` | string
`storageBucket` | string
`databaseURL` | string

## Example

```typescript
import type { MobileFirebaseConfig } from ''

// TODO: Update the object below with actual values
const example = {
  "apiKey": null,
  "androidAppId": null,
  "iosAppId": null,
  "messagingSenderId": null,
  "projectId": null,
  "storageBucket": null,
  "databaseURL": null,
} satisfies MobileFirebaseConfig

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MobileFirebaseConfig
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


