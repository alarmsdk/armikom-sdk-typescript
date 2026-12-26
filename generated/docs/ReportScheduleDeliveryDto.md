
# ReportScheduleDeliveryDto


## Properties

Name | Type
------------ | -------------
`recipient` | string
`subscriber` | string
`status` | string
`attempts` | number
`sentAt` | Date
`nextAttemptAt` | Date
`error` | string

## Example

```typescript
import type { ReportScheduleDeliveryDto } from ''

// TODO: Update the object below with actual values
const example = {
  "recipient": null,
  "subscriber": null,
  "status": null,
  "attempts": null,
  "sentAt": null,
  "nextAttemptAt": null,
  "error": null,
} satisfies ReportScheduleDeliveryDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportScheduleDeliveryDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


