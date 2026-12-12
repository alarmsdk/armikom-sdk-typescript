
# SupportTicketSummary


## Properties

Name | Type
------------ | -------------
`id` | string
`status` | string
`title` | string
`priority` | string
`operatorId` | string
`operatorName` | string
`monitoringCenterId` | string
`createdAt` | Date
`submittedAt` | Date
`closedAt` | Date
`closedBy` | string
`durationMs` | number
`hasAudio` | boolean
`totalBytes` | number
`chunkCount` | number
`description` | string

## Example

```typescript
import type { SupportTicketSummary } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "status": null,
  "title": null,
  "priority": null,
  "operatorId": null,
  "operatorName": null,
  "monitoringCenterId": null,
  "createdAt": null,
  "submittedAt": null,
  "closedAt": null,
  "closedBy": null,
  "durationMs": null,
  "hasAudio": null,
  "totalBytes": null,
  "chunkCount": null,
  "description": null,
} satisfies SupportTicketSummary

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SupportTicketSummary
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


