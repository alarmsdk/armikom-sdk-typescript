
# SwitchDealerRequest

D111: `POST /v1/auth/switch-dealer`.

## Properties

Name | Type
------------ | -------------
`dealerId` | string
`refreshToken` | string

## Example

```typescript
import type { SwitchDealerRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "dealerId": null,
  "refreshToken": null,
} satisfies SwitchDealerRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SwitchDealerRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


