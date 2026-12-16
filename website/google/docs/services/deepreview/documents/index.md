--- 
title: documents
hide_title: false
hide_table_of_contents: false
keywords:
  - documents
  - deepreview
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the documents resource in the google deepreview service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>documents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="documents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.deepreview.documents" /></td></tr>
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
    <td>Identifier. Resource name in format `documents/&#123;document&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the document was initially created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display title or filename for the document.</td>
</tr>
<tr>
    <td><CopyableCode code="driveSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Reference to a Google Drive file to import. (id: DriveSource)</td>
</tr>
<tr>
    <td><CopyableCode code="latestReviewSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of the most recent review run for this document, if any. Populated by `GetDocument` and `ListDocuments`; unset on the document returned by `CreateDocument`, which has no reviews yet. (id: ReviewSummary)</td>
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
    <td>Identifier. Resource name in format `documents/&#123;document&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the document was initially created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display title or filename for the document.</td>
</tr>
<tr>
    <td><CopyableCode code="driveSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Reference to a Google Drive file to import. (id: DriveSource)</td>
</tr>
<tr>
    <td><CopyableCode code="latestReviewSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of the most recent review run for this document, if any. Populated by `GetDocument` and `ListDocuments`; unset on the document returned by `CreateDocument`, which has no reviews yet. (id: ReviewSummary)</td>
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
    <td><a href="#parameter-documents_id"><code>documents_id</code></a></td>
    <td></td>
    <td>Retrieves document metadata. The returned document includes its `latest_review_summary` when a review exists.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists documents for the authenticated caller with cursor pagination. Each returned document includes its `latest_review_summary` when a review exists.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-documents_id"><code>documents_id</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a document and its stored content. If `force` is set to `true`, any associated reviews are also deleted.</td>
</tr>
<tr>
    <td><a href="#estimate_review_cost"><CopyableCode code="estimate_review_cost" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-documentsId"><code>documentsId</code></a></td>
    <td></td>
    <td>Estimates what a review of a document would cost and how long it will take on the caller's Gemini API key. The USD cost range comes from what comparable past reviews with the same model, depth, and thinking level cost, adjusted to this document's size, repriced at the Gemini API's current list prices, and including explicit context cache creation and storage fees when supported. It covers one review run to completion and doesn't include retries after errors. Structural guidance (document token count, estimated model calls, explicit context caching support, and tier-split turnaround durations) is populated whenever the document can be measured, even when too few comparable past reviews exist to compute USD cost percentiles.</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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

Retrieves document metadata. The returned document includes its `latest_review_summary` when a review exists.

```sql
SELECT
name,
createTime,
displayName,
driveSource,
latestReviewSummary
FROM google.deepreview.documents
WHERE documents_id = '{{ documents_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists documents for the authenticated caller with cursor pagination. Each returned document includes its `latest_review_summary` when a review exists.

```sql
SELECT
name,
createTime,
displayName,
driveSource,
latestReviewSummary
FROM google.deepreview.documents
WHERE filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a document and its stored content. If `force` is set to `true`, any associated reviews are also deleted.

```sql
DELETE FROM google.deepreview.documents
WHERE documents_id = '{{ documents_id }}' --required
AND allow_missing = '{{ allow_missing }}'
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="estimate_review_cost"
    values={[
        { label: 'estimate_review_cost', value: 'estimate_review_cost' }
    ]}
>
<TabItem value="estimate_review_cost">

Estimates what a review of a document would cost and how long it will take on the caller's Gemini API key. The USD cost range comes from what comparable past reviews with the same model, depth, and thinking level cost, adjusted to this document's size, repriced at the Gemini API's current list prices, and including explicit context cache creation and storage fees when supported. It covers one review run to completion and doesn't include retries after errors. Structural guidance (document token count, estimated model calls, explicit context caching support, and tier-split turnaround durations) is populated whenever the document can be measured, even when too few comparable past reviews exist to compute USD cost percentiles.

```sql
EXEC google.deepreview.documents.estimate_review_cost 
@documentsId='{{ documentsId }}' --required 
@@json=
'{
"review": "{{ review }}"
}'
;
```
</TabItem>
</Tabs>
