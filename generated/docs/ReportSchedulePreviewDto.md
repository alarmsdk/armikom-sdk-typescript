
# ReportSchedulePreviewDto


## Properties

Name | Type
------------ | -------------
`periodStart` | Date
`periodEnd` | Date
`nextRunAt` | Date
`subscriberCount` | number
`rowCount` | number
`maxRows` | number
`sheetPerSubscriber` | boolean
`subscribersWithoutEmail` | number
`rows` | [Array&lt;ReportScheduleRowDto&gt;](ReportScheduleRowDto.md)

## Example

```typescript
import type { ReportSchedulePreviewDto } from ''

// TODO: Update the object below with actual values
const example = {
  "periodStart": null,
  "periodEnd": null,
  "nextRunAt": null,
  "subscriberCount": null,
  "rowCount": null,
  "maxRows": null,
  "sheetPerSubscriber": null,
  "subscribersWithoutEmail": null,
  "rows": null,
} satisfies ReportSchedulePreviewDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportSchedulePreviewDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


