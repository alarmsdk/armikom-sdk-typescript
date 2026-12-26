
# ReportScheduleRowDto


## Properties

Name | Type
------------ | -------------
`sideId` | string
`sideNo` | number
`partNo` | number
`sideName` | string
`signalDateTime` | Date
`signalDescription` | string
`eventCode` | string
`zone` | string
`alarmCategoryName` | string

## Example

```typescript
import type { ReportScheduleRowDto } from ''

// TODO: Update the object below with actual values
const example = {
  "sideId": null,
  "sideNo": null,
  "partNo": null,
  "sideName": null,
  "signalDateTime": null,
  "signalDescription": null,
  "eventCode": null,
  "zone": null,
  "alarmCategoryName": null,
} satisfies ReportScheduleRowDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleRowDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


