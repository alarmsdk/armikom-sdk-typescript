
# SaveSideNoPoolRequest

Create (all fields required) or PATCH (null = unchanged) of a number pool.

## Properties

Name | Type
------------ | -------------
`name` | string
`sideNoStart` | number
`sideNoEnd` | number

## Example

```typescript
import type { SaveSideNoPoolRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "sideNoStart": null,
  "sideNoEnd": null,
} satisfies SaveSideNoPoolRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SaveSideNoPoolRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


