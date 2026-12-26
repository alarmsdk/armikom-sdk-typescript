
# ReportScheduleOptionsDto

What the definition form offers.

## Properties

Name | Type
------------ | -------------
`senders` | [Array&lt;ReportScheduleSenderDto&gt;](ReportScheduleSenderDto.md)
`alarmCategories` | [Array&lt;ReportScheduleCategoryDto&gt;](ReportScheduleCategoryDto.md)
`timeZone` | string
`maxRows` | number
`maxSubscriberSheets` | number
`maxRecipients` | number

## Example

```typescript
import type { ReportScheduleOptionsDto } from ''

// TODO: Update the object below with actual values
const example = {
  "senders": null,
  "alarmCategories": null,
  "timeZone": null,
  "maxRows": null,
  "maxSubscriberSheets": null,
  "maxRecipients": null,
} satisfies ReportScheduleOptionsDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleOptionsDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


