
# SideToleranceBatchSkips


## Properties

Name | Type
------------ | -------------
`noTimetableDays` | number
`closedDays` | number
`noOpeningTimeDays` | number
`noClosingTimeDays` | number
`existingValueDays` | number
`sidesWithoutTimetable` | number

## Example

```typescript
import type { SideToleranceBatchSkips } from ''

// TODO: Update the object below with actual values
const example = {
  "noTimetableDays": null,
  "closedDays": null,
  "noOpeningTimeDays": null,
  "noClosingTimeDays": null,
  "existingValueDays": null,
  "sidesWithoutTimetable": null,
} satisfies SideToleranceBatchSkips

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideToleranceBatchSkips
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


