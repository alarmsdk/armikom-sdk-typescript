
# OnboardingModelItem

D112: `GET /v1/onboarding/brands/{brandId}/models`.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`brandId` | string
`photoUrl` | string

## Example

```typescript
import type { OnboardingModelItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "brandId": null,
  "photoUrl": null,
} satisfies OnboardingModelItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OnboardingModelItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


