
# UpdateFcmTokenResponse

D112: the answer to `PUT /v1/auth/devices/current/fcm-token`.

## Properties

Name | Type
------------ | -------------
`created` | boolean

## Example

```typescript
import type { UpdateFcmTokenResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "created": null,
} satisfies UpdateFcmTokenResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateFcmTokenResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


