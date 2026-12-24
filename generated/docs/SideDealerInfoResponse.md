
# SideDealerInfoResponse

The dealer (installer) that serves a subscriber, as the mobile app shows it.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`fullName` | string
`address` | string
`contact1` | string
`contact2` | string
`mail1` | string
`mail2` | string
`mail3` | string
`taxNo` | string
`taxOffice` | string
`onCallServiceNumber` | string
`active` | boolean
`logo` | string
`cityId` | string
`cityName` | string
`districtId` | string
`districtName` | string
`regionId` | string
`regionName` | string
`monitoringCenterId` | string
`monitoringCenterName` | string
`relatedDealer` | [SideDealerBriefItem](SideDealerBriefItem.md)

## Example

```typescript
import type { SideDealerInfoResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "fullName": null,
  "address": null,
  "contact1": null,
  "contact2": null,
  "mail1": null,
  "mail2": null,
  "mail3": null,
  "taxNo": null,
  "taxOffice": null,
  "onCallServiceNumber": null,
  "active": null,
  "logo": null,
  "cityId": null,
  "cityName": null,
  "districtId": null,
  "districtName": null,
  "regionId": null,
  "regionName": null,
  "monitoringCenterId": null,
  "monitoringCenterName": null,
  "relatedDealer": null,
} satisfies SideDealerInfoResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideDealerInfoResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


