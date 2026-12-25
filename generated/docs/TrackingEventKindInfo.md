
# TrackingEventKindInfo

How one kind of event is handled.

## Properties

Name | Type
------------ | -------------
`kind` | string
`code` | string
`send` | boolean
`defaultHandling` | string
`maxAgeSeconds` | number
`cooldownSeconds` | number

## Example

```typescript
import type { TrackingEventKindInfo } from ''

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "code": null,
  "send": null,
  "defaultHandling": null,
  "maxAgeSeconds": null,
  "cooldownSeconds": null,
} satisfies TrackingEventKindInfo

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingEventKindInfo
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


