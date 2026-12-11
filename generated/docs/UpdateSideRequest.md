
# UpdateSideRequest


## Properties

Name | Type
------------ | -------------
`name` | string
`address` | string
`phone1` | string
`phone2` | string
`sysPhone` | string
`mobilePhone` | string
`comment` | string
`serialNumber` | string
`safePassword` | string
`identityNo` | string
`policeStationNo` | string
`taxOffice` | string
`taxNo` | string
`latitude` | string
`longitude` | string
`timeZone` | string
`armType` | string
`timeoutDurationMinutes` | number
`gprsTimeoutMinutes` | number
`gprs` | boolean
`gprsModule` | number
`ebsModulePort` | number
`enableRemoteManagement` | boolean
`mobileNotification` | boolean
`onlyDaytimeCall` | boolean
`receiverId` | string
`customerId` | string
`dealerId` | string
`installerId` | string
`brandId` | string
`modelId` | string
`protocolId` | string
`cityId` | string
`districtId` | string
`regionId` | string
`accountTypeId` | string
`businessSectorId` | string
`communicationTypeId` | string
`sideTypeId` | string
`installDate` | Date
`startDate` | Date
`endDate` | Date

## Example

```typescript
import type { UpdateSideRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "address": null,
  "phone1": null,
  "phone2": null,
  "sysPhone": null,
  "mobilePhone": null,
  "comment": null,
  "serialNumber": null,
  "safePassword": null,
  "identityNo": null,
  "policeStationNo": null,
  "taxOffice": null,
  "taxNo": null,
  "latitude": null,
  "longitude": null,
  "timeZone": null,
  "armType": null,
  "timeoutDurationMinutes": null,
  "gprsTimeoutMinutes": null,
  "gprs": null,
  "gprsModule": null,
  "ebsModulePort": null,
  "enableRemoteManagement": null,
  "mobileNotification": null,
  "onlyDaytimeCall": null,
  "receiverId": null,
  "customerId": null,
  "dealerId": null,
  "installerId": null,
  "brandId": null,
  "modelId": null,
  "protocolId": null,
  "cityId": null,
  "districtId": null,
  "regionId": null,
  "accountTypeId": null,
  "businessSectorId": null,
  "communicationTypeId": null,
  "sideTypeId": null,
  "installDate": null,
  "startDate": null,
  "endDate": null,
} satisfies UpdateSideRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateSideRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


