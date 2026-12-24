
# TrackingGroup

A group of vehicles or of zones.

## Properties

Name | Type
------------ | -------------
`id` | string
`sideId` | string
`type` | string
`name` | string
`color` | string
`memberIds` | Array&lt;string&gt;
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { TrackingGroup } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sideId": null,
  "type": null,
  "name": null,
  "color": null,
  "memberIds": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies TrackingGroup

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TrackingGroup
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


