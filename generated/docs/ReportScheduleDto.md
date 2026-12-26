
# ReportScheduleDto


## Properties

Name | Type
------------ | -------------
`id` | string
`definition` | [ReportScheduleInput](ReportScheduleInput.md)
`senderMonitoringCenterName` | string
`sides` | [Array&lt;ReportScheduleSideDto&gt;](ReportScheduleSideDto.md)
`nextRunAt` | Date
`runsAs` | string
`updatedAt` | Date
`lastRun` | [ReportScheduleRunDto](ReportScheduleRunDto.md)

## Example

```typescript
import type { ReportScheduleDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "definition": null,
  "senderMonitoringCenterName": null,
  "sides": null,
  "nextRunAt": null,
  "runsAs": null,
  "updatedAt": null,
  "lastRun": null,
} satisfies ReportScheduleDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


