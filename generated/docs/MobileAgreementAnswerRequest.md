
# MobileAgreementAnswerRequest

D112: body of `POST /v1/mobile/agreements/{id}/accept|decline`.

## Properties

Name | Type
------------ | -------------
`version` | number
`deviceId` | string
`platform` | string
`appVersion` | string

## Example

```typescript
import type { MobileAgreementAnswerRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "version": null,
  "deviceId": null,
  "platform": null,
  "appVersion": null,
} satisfies MobileAgreementAnswerRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MobileAgreementAnswerRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


