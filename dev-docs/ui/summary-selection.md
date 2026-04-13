
# Summary Selection Component

## Network Operations

The following network operations occur in this file:

### `updateSummary` function

- Called when the user clicks the "Save Edited Stuff" button (`updateSummaryObject` event handler)
- Sends a request to update the summary data for a specific entry ID, date, and route ID
- The updated summary object is passed as an argument to the function

### `createRecordForSummary` function

- Called when the user clicks the "Save Edited Stuff" button (`updateSummaryObject` event handler) and there is no existing entry ID
- Sends a request to create a new record for the summary data, providing the date, route ID, and the updated summary object

### `updateSummaryWithAttachment` function

- Called when the user successfully uploads an image using the `UploadButton` component
- Sends a request to update the summary object with the newly uploaded image URL
- The updated summary object is passed as an argument to the function

### `searchForSummary` function

- Called when the user submits the search form or when the component mounts with initial search parameters
- Sends a GET request to the `/api/search-shift` endpoint, passing the selected date and route ID as query parameters
- The response from the server is expected to contain the summary data, which is then used to update the component's state

These network operations are performed using the `fetch` function to send HTTP requests to the server. The URLs and request methods are constructed based on the specific operation being performed.

The `updateSummary`, `createRecordForSummary`, and `updateSummaryWithAttachment` functions are imported from the `'#/network-fns/SummaryNetworkFns'` module, which likely contains the implementation details of these network requests.

Overall, this file demonstrates how the component interacts with the server to retrieve, create, and update summary data based on user actions and inputs.

## Preview

The preview is not based on the `summaryObject` as initially thought. Instead, the preview is likely shown using the URLs within the `objectSummary`.

## Other Notes

- `updateSummaryWithAttachment(entryID, updatedObject);` works because it's not updating the `summaryObject`.
