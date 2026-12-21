
# SideContactBatchRow

One contact row. Every field is a patch: left out keeps the stored value (on a create: empty), `null` clears it. `name` is required on a create and cannot be cleared. A caller without `sides:secrets` that sends `password: null` keeps the stored code (D76). Field policy (D77) applies as on the single-contact update: a read-only field may not be sent at all, also on a create row.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`phone1` | string
`phone2` | string
`phone3` | string
`password` | string
`note` | string

## Example

```typescript
import type { SideContactBatchRow } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "phone1": null,
  "phone2": null,
  "phone3": null,
  "password": null,
  "note": null,
} satisfies SideContactBatchRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideContactBatchRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


