
# SideNoPoolDetail

Shared subscriber number pool: monitoring centres that answer one another\'s subscribers share one number range, and a number held in any member centre is taken in all of them. A centre joins a pool through its `sideNoPoolId`; a centre in no pool checks only its own numbers.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`sideNoStart` | number
`sideNoEnd` | number
`monitoringCenters` | [Array&lt;SideNoPoolMember&gt;](SideNoPoolMember.md)

## Example

```typescript
import type { SideNoPoolDetail } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "sideNoStart": null,
  "sideNoEnd": null,
  "monitoringCenters": null,
} satisfies SideNoPoolDetail

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideNoPoolDetail
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


