
# DevicePanelListItem


## Properties

Name | Type
------------ | -------------
`serialNumber` | string
`variant` | [SidePanelDeviceVariant](SidePanelDeviceVariant.md)
`firmware` | string
`online` | boolean
`lastSeenAt` | Date
`onlineSince` | Date
`activeLink` | [SidePanelLinkKind](SidePanelLinkKind.md)
`mains` | boolean
`batteryPercent` | number
`troubles` | Array&lt;string&gt;
`handedOver` | boolean
`side` | [DevicePanelSideRef](DevicePanelSideRef.md)

## Example

```typescript
import type { DevicePanelListItem } from ''

// TODO: Update the object below with actual values
const example = {
  "serialNumber": null,
  "variant": null,
  "firmware": null,
  "online": null,
  "lastSeenAt": null,
  "onlineSince": null,
  "activeLink": null,
  "mains": null,
  "batteryPercent": null,
  "troubles": null,
  "handedOver": null,
  "side": null,
} satisfies DevicePanelListItem

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DevicePanelListItem
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


