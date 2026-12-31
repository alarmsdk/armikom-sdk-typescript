
# SideStatusMailSummary

The status mails of a bulk termination, counted in subscribers per audience.

## Properties

Name | Type
------------ | -------------
`customer` | [SideStatusMailAudience](SideStatusMailAudience.md)
`dealer` | [SideStatusMailAudience](SideStatusMailAudience.md)
`center` | [SideStatusMailAudience](SideStatusMailAudience.md)
`failedCount` | number

## Example

```typescript
import type { SideStatusMailSummary } from ''

// TODO: Update the object below with actual values
const example = {
  "customer": null,
  "dealer": null,
  "center": null,
  "failedCount": null,
} satisfies SideStatusMailSummary

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideStatusMailSummary
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


