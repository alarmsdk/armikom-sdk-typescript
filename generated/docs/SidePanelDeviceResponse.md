
# SidePanelDeviceResponse

The panel as the monitoring centre last saw it.

## Properties

Name | Type
------------ | -------------
`serialNumber` | string
`variant` | [SidePanelDeviceVariant](SidePanelDeviceVariant.md)
`boardRevision` | string
`firmware` | string
`firmwareBuild` | string
`radioFirmware` | string
`modemFirmware` | string
`imei` | string
`iccid` | string
`online` | boolean
`lastSeenAt` | Date
`onlineSince` | Date
`settingsRevision` | number
`stateAt` | Date
`partitions` | [Array&lt;SidePanelPartitionStateResponse&gt;](SidePanelPartitionStateResponse.md)
`power` | [SidePanelPowerResponse](SidePanelPowerResponse.md)
`links` | [Array&lt;SidePanelLinkResponse&gt;](SidePanelLinkResponse.md)
`troubles` | Array&lt;string&gt;
`sirenOn` | boolean
`walkTest` | boolean
`pairing` | boolean
`pairingRemainingSeconds` | number
`pendingEvents` | number
`uptimeSeconds` | number
`access` | [SidePanelAccessResponse](SidePanelAccessResponse.md)
`permissions` | [SidePanelDevicePermissionsResponse](SidePanelDevicePermissionsResponse.md)

## Example

```typescript
import type { SidePanelDeviceResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "serialNumber": null,
  "variant": null,
  "boardRevision": null,
  "firmware": null,
  "firmwareBuild": null,
  "radioFirmware": null,
  "modemFirmware": null,
  "imei": null,
  "iccid": null,
  "online": null,
  "lastSeenAt": null,
  "onlineSince": null,
  "settingsRevision": null,
  "stateAt": null,
  "partitions": null,
  "power": null,
  "links": null,
  "troubles": null,
  "sirenOn": null,
  "walkTest": null,
  "pairing": null,
  "pairingRemainingSeconds": null,
  "pendingEvents": null,
  "uptimeSeconds": null,
  "access": null,
  "permissions": null,
} satisfies SidePanelDeviceResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SidePanelDeviceResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


