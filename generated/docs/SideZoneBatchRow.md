
# SideZoneBatchRow

One zone row. Every field is a patch: left out keeps the stored value (on a create: empty). `zoneType` is 0..5; `zoneNo` must be unique per subscriber in the final state.

## Properties

Name | Type
------------ | -------------
`id` | string
`zoneNo` | number
`name` | string
`event` | string
`restore` | string
`zoneType` | number

## Example

```typescript
import type { SideZoneBatchRow } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "zoneNo": null,
  "name": null,
  "event": null,
  "restore": null,
  "zoneType": null,
} satisfies SideZoneBatchRow

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideZoneBatchRow
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


