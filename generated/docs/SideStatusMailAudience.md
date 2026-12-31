
# SideStatusMailAudience


## Properties

Name | Type
------------ | -------------
`templateActive` | boolean
`sideCount` | number
`noRecipientCount` | number
`smtpMissingCount` | number
`disabledCount` | number

## Example

```typescript
import type { SideStatusMailAudience } from ''

// TODO: Update the object below with actual values
const example = {
  "templateActive": null,
  "sideCount": null,
  "noRecipientCount": null,
  "smtpMissingCount": null,
  "disabledCount": null,
} satisfies SideStatusMailAudience

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SideStatusMailAudience
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


