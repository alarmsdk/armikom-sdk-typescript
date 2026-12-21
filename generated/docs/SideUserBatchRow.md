
# SideUserBatchRow

One user row. Every field is a patch: left out keeps the stored value (on a create: empty). `name` is required on a create and cannot be cleared; `userNo` must be unique per subscriber in the final state.

## Properties

Name | Type
------------ | -------------
`id` | string
`userNo` | number
`name` | string
`watchword` | string

## Example

```typescript
import type { SideUserBatchRow } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "userNo": null,
  "name": null,
  "watchword": null,
} satisfies SideUserBatchRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideUserBatchRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


