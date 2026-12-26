
# ReportScheduleInput

What a scheduled report sends, to whom and when. Dates and times are local time of the installation.

## Properties

Name | Type
------------ | -------------
`name` | string
`active` | boolean
`senderMonitoringCenterId` | string
`period` | string
`periodEnd` | string
`frequency` | string
`startDate` | string
`sendTime` | string
`sideIds` | Array&lt;string&gt;
`filter` | [SideSearchParams](SideSearchParams.md)
`filterLabels` | { [key: string]: string | undefined; }
`alarmCategoryIds` | Array&lt;string&gt;
`signalNames` | Array&lt;string&gt;
`includeTestSignals` | boolean
`recipients` | Array&lt;string&gt;
`layout` | string
`recipientMode` | string
`language` | string

## Example

```typescript
import type { ReportScheduleInput } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "active": null,
  "senderMonitoringCenterId": null,
  "period": null,
  "periodEnd": null,
  "frequency": null,
  "startDate": null,
  "sendTime": null,
  "sideIds": null,
  "filter": null,
  "filterLabels": null,
  "alarmCategoryIds": null,
  "signalNames": null,
  "includeTestSignals": null,
  "recipients": null,
  "layout": null,
  "recipientMode": null,
  "language": null,
} satisfies ReportScheduleInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


