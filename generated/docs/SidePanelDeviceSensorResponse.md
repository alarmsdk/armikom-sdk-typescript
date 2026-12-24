
# SidePanelDeviceSensorResponse


## Properties

Name | Type
------------ | -------------
`sensorNo` | number
`hardwareId` | string
`kind` | string
`name` | string
`manufacturer` | string
`model` | string
`zoneNo` | number
`userNo` | number
`enabled` | boolean
`online` | boolean
`batteryPercent` | number
`lowBattery` | boolean
`signalDbm` | number
`linkQuality` | number
`lastSeenAt` | Date
`temperature` | number
`open` | boolean
`tamper` | boolean
`walkTestPassed` | boolean

## Example

```typescript
import type { SidePanelDeviceSensorResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "sensorNo": null,
  "hardwareId": null,
  "kind": null,
  "name": null,
  "manufacturer": null,
  "model": null,
  "zoneNo": null,
  "userNo": null,
  "enabled": null,
  "online": null,
  "batteryPercent": null,
  "lowBattery": null,
  "signalDbm": null,
  "linkQuality": null,
  "lastSeenAt": null,
  "temperature": null,
  "open": null,
  "tamper": null,
  "walkTestPassed": null,
} satisfies SidePanelDeviceSensorResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelDeviceSensorResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


