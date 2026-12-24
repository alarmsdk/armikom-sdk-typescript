
# OnboardingBrandItem

D112: `GET /v1/onboarding/brands`.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`logoUrl` | string

## Example

```typescript
import type { OnboardingBrandItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "logoUrl": null,
} satisfies OnboardingBrandItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OnboardingBrandItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


