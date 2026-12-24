
# OnboardingOtpRequest

D112: `POST /v1/onboarding/request-otp`.

## Properties

Name | Type
------------ | -------------
`name` | string
`phone` | string

## Example

```typescript
import type { OnboardingOtpRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "phone": null,
} satisfies OnboardingOtpRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OnboardingOtpRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


