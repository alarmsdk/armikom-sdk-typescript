
# SideIvrItem

A per-subscriber IVR rule (`SideIVR`): whether the Armikom.IVR auto-dialer calls for alarms of one alarm category on this subscriber, in which time window, and how (D101).

## Properties

Name | Type
------------ | -------------
`id` | string
`alarmCategoryId` | string
`alarmCategoryName` | string
`alarmCategoryCallType` | number
`active` | boolean
`startTime` | string
`endTime` | string
`callType` | number

## Example

```typescript
import type { SideIvrItem } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "alarmCategoryId": null,
  "alarmCategoryName": null,
  "alarmCategoryCallType": null,
  "active": null,
  "startTime": null,
  "endTime": null,
  "callType": null,
} satisfies SideIvrItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideIvrItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


