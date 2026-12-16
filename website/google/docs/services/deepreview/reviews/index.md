--- 
title: reviews
hide_title: false
hide_table_of_contents: false
keywords:
  - reviews
  - deepreview
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the reviews resource in the google deepreview service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>reviews</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="reviews" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.deepreview.reviews" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name in format `documents/&#123;document&#125;/reviews/&#123;review&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this review attempt was initiated.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the review reached a terminal state.</td>
</tr>
<tr>
    <td><CopyableCode code="progressPercent" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Estimated completion progress percentage of the review in [0, 100].</td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>object</code></td>
    <td>Output only. Review output (markdown, errors, and future modalities). (id: Result)</td>
</tr>
<tr>
    <td><CopyableCode code="runConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Run configuration parameters used for this review. (id: DeepReviewRunConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the worker started evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current review lifecycle state. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name in format `documents/&#123;document&#125;/reviews/&#123;review&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this review attempt was initiated.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the review reached a terminal state.</td>
</tr>
<tr>
    <td><CopyableCode code="progressPercent" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Estimated completion progress percentage of the review in [0, 100].</td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>object</code></td>
    <td>Output only. Review output (markdown, errors, and future modalities). (id: Result)</td>
</tr>
<tr>
    <td><CopyableCode code="runConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Run configuration parameters used for this review. (id: DeepReviewRunConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the worker started evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current review lifecycle state. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-documents_id"><code>documents_id</code></a>, <a href="#parameter-reviews_id"><code>reviews_id</code></a></td>
    <td></td>
    <td>Retrieves a specific review execution result.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-documents_id"><code>documents_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all review execution runs for a document.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-documents_id"><code>documents_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-review_id"><code>review_id</code></a></td>
    <td>Creates and initiates an asynchronous multi-agent review for a document. Returns a google.longrunning.Operation. When the operation completes, the `response` field contains a `Review` and the `metadata` field contains `CreateReviewMetadata`.</td>
</tr>
<tr>
    <td><a href="#operations_documents_reviews_get"><CopyableCode code="operations_documents_reviews_get" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-documentsId"><code>documentsId</code></a>, <a href="#parameter-reviewsId"><code>reviewsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-documentsId">
    <td><CopyableCode code="documentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-documents_id">
    <td><CopyableCode code="documents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: documentsId)</td>
</tr>
<tr id="parameter-reviewsId">
    <td><CopyableCode code="reviewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-reviews_id">
    <td><CopyableCode code="reviews_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reviewsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-review_id">
    <td><CopyableCode code="review_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reviewId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Retrieves a specific review execution result.

```sql
SELECT
name,
createTime,
endTime,
progressPercent,
result,
runConfig,
startTime,
state
FROM google.deepreview.reviews
WHERE documents_id = '{{ documents_id }}' -- required
AND reviews_id = '{{ reviews_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all review execution runs for a document.

```sql
SELECT
name,
createTime,
endTime,
progressPercent,
result,
runConfig,
startTime,
state
FROM google.deepreview.reviews
WHERE documents_id = '{{ documents_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates and initiates an asynchronous multi-agent review for a document. Returns a google.longrunning.Operation. When the operation completes, the `response` field contains a `Review` and the `metadata` field contains `CreateReviewMetadata`.

```sql
INSERT INTO google.deepreview.reviews (
data__name,
data__runConfig,
documents_id,
request_id,
review_id
)
SELECT 
'{{ name }}',
'{{ runConfig }}',
'{{ documents_id }}',
'{{ request_id }}',
'{{ review_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: reviews
  props:
    - name: documents_id
      value: "{{ documents_id }}"
      description: Required parameter for the reviews resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name in format \`documents/{document}/reviews/{review}\`.
    - name: runConfig
      description: |
        Optional. Run configuration parameters used for this review.
      value:
        geminiApiKey: "{{ geminiApiKey }}"
        geminiApiKeySet: {{ geminiApiKeySet }}
        model: "{{ model }}"
        thinkingLevel: "{{ thinkingLevel }}"
        topology: "{{ topology }}"
        userPrompt: "{{ userPrompt }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: review_id
      value: "{{ review_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="operations_documents_reviews_get"
    values={[
        { label: 'operations_documents_reviews_get', value: 'operations_documents_reviews_get' }
    ]}
>
<TabItem value="operations_documents_reviews_get">

Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.

```sql
EXEC google.deepreview.reviews.operations_documents_reviews_get 
@documentsId='{{ documentsId }}' --required, 
@reviewsId='{{ reviewsId }}' --required
;
```
</TabItem>
</Tabs>
