
# DealerOption

D111: one dealer a technician serves (dealer picker).

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`monitoringCenterId` | string
`isPrimary` | boolean
`isCurrent` | boolean

## Example

```typescript
import type { DealerOption } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "monitoringCenterId": null,
  "isPrimary": null,
  "isCurrent": null,
} satisfies DealerOption

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DealerOption
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


