
# ReportScheduleRunDto


## Properties

Name | Type
------------ | -------------
`id` | string
`trigger` | string
`status` | string
`failureCode` | string
`periodStart` | Date
`periodEnd` | Date
`subscriberCount` | number
`rowCount` | number
`requestedBy` | string
`createdAt` | Date
`sentCount` | number
`failedCount` | number
`skippedCount` | number
`deliveryCount` | number
`deliveries` | [Array&lt;ReportScheduleDeliveryDto&gt;](ReportScheduleDeliveryDto.md)

## Example

```typescript
import type { ReportScheduleRunDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "trigger": null,
  "status": null,
  "failureCode": null,
  "periodStart": null,
  "periodEnd": null,
  "subscriberCount": null,
  "rowCount": null,
  "requestedBy": null,
  "createdAt": null,
  "sentCount": null,
  "failedCount": null,
  "skippedCount": null,
  "deliveryCount": null,
  "deliveries": null,
} satisfies ReportScheduleRunDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleRunDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


