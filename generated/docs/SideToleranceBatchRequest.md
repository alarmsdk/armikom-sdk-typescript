
# SideToleranceBatchRequest

Bulk change of the working-hours tolerances (late opening, late closing, early opening) on the existing timetable days of selected subscribers. Opening and closing times are never written.

## Properties

Name | Type
------------ | -------------
`sideIds` | Array&lt;string&gt;
`filter` | [SideBatchFilterRequest](SideBatchFilterRequest.md)
`expectedCount` | number
`days` | Array&lt;number&gt;
`openingLate` | [SideToleranceChange](SideToleranceChange.md)
`closingLate` | [SideToleranceChange](SideToleranceChange.md)
`openingEarly` | [SideToleranceChange](SideToleranceChange.md)
`overwriteExisting` | boolean

## Example

```typescript
import type { SideToleranceBatchRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "sideIds": null,
  "filter": null,
  "expectedCount": null,
  "days": null,
  "openingLate": null,
  "closingLate": null,
  "openingEarly": null,
  "overwriteExisting": null,
} satisfies SideToleranceBatchRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideToleranceBatchRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


