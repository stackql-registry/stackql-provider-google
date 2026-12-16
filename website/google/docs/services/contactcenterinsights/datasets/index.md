--- 
title: datasets
hide_title: false
hide_table_of_contents: false
keywords:
  - datasets
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datasets resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>datasets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="datasets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.datasets" /></td></tr>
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
    <td>Immutable. Identifier. Resource name of the dataset. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Dataset create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Dataset description.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name for the dataaset</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Option TTL for the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Dataset usage type. (TYPE_UNSPECIFIED, EVAL, LIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Dataset update time.</td>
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
    <td>Immutable. Identifier. Resource name of the dataset. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Dataset create time.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Dataset description.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name for the dataaset</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. Option TTL for the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Dataset usage type. (TYPE_UNSPECIFIED, EVAL, LIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Dataset update time.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a dataset.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List datasets matching the input.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a></td>
    <td>Creates a dataset.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a dataset.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete a dataset.</td>
</tr>
<tr>
    <td><a href="#bulk_delete_feedback_labels"><CopyableCode code="bulk_delete_feedback_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete feedback labels in bulk using a filter.</td>
</tr>
<tr>
    <td><a href="#bulk_download_feedback_labels"><CopyableCode code="bulk_download_feedback_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Download feedback labels in bulk from an external source. Currently supports exporting Quality AI example conversations with transcripts and question bodies.</td>
</tr>
<tr>
    <td><a href="#bulk_upload_feedback_labels"><CopyableCode code="bulk_upload_feedback_labels" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Upload feedback labels from an external source in bulk. Currently supports labeling Quality AI example conversations.</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Export insights data to a destination defined in the request body.</td>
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
<tr id="parameter-datasetsId">
    <td><CopyableCode code="datasetsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-dataset_id">
    <td><CopyableCode code="dataset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets a dataset.

```sql
SELECT
name,
createTime,
description,
displayName,
satisfiesPzi,
satisfiesPzs,
ttl,
type,
updateTime
FROM google.contactcenterinsights.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List datasets matching the input.

```sql
SELECT
name,
createTime,
description,
displayName,
satisfiesPzi,
satisfiesPzs,
ttl,
type,
updateTime
FROM google.contactcenterinsights.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates a dataset.

```sql
INSERT INTO google.contactcenterinsights.datasets (
data__description,
data__displayName,
data__name,
data__ttl,
data__type,
locations_id,
projectsId,
dataset_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ name }}',
'{{ ttl }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ dataset_id }}'
RETURNING
name,
createTime,
description,
displayName,
satisfiesPzi,
satisfiesPzs,
ttl,
type,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: datasets
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the datasets resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the datasets resource.
    - name: description
      value: "{{ description }}"
      description: |
        Dataset description.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Display name for the dataaset
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. Resource name of the dataset. Format: projects/{project}/locations/{location}/datasets/{dataset}
    - name: ttl
      value: "{{ ttl }}"
      description: |
        Optional. Option TTL for the dataset.
    - name: type
      value: "{{ type }}"
      description: |
        Dataset usage type.
      valid_values: ['TYPE_UNSPECIFIED', 'EVAL', 'LIVE']
    - name: dataset_id
      value: "{{ dataset_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a dataset.

```sql
UPDATE google.contactcenterinsights.datasets
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__ttl = '{{ ttl }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
satisfiesPzi,
satisfiesPzs,
ttl,
type,
updateTime;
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

Delete a dataset.

```sql
DELETE FROM google.contactcenterinsights.datasets
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="bulk_delete_feedback_labels"
    values={[
        { label: 'bulk_delete_feedback_labels', value: 'bulk_delete_feedback_labels' },
        { label: 'bulk_download_feedback_labels', value: 'bulk_download_feedback_labels' },
        { label: 'bulk_upload_feedback_labels', value: 'bulk_upload_feedback_labels' },
        { label: 'export', value: 'export' }
    ]}
>
<TabItem value="bulk_delete_feedback_labels">

Delete feedback labels in bulk using a filter.

```sql
EXEC google.contactcenterinsights.datasets.bulk_delete_feedback_labels 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}", 
"parent": "{{ parent }}"
}'
;
```
</TabItem>
<TabItem value="bulk_download_feedback_labels">

Download feedback labels in bulk from an external source. Currently supports exporting Quality AI example conversations with transcripts and question bodies.

```sql
EXEC google.contactcenterinsights.datasets.bulk_download_feedback_labels 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"conversationFilter": "{{ conversationFilter }}", 
"feedbackLabelType": "{{ feedbackLabelType }}", 
"filter": "{{ filter }}", 
"gcsDestination": "{{ gcsDestination }}", 
"maxDownloadCount": {{ maxDownloadCount }}, 
"parent": "{{ parent }}", 
"sheetsDestination": "{{ sheetsDestination }}", 
"templateQaScorecardId": "{{ templateQaScorecardId }}"
}'
;
```
</TabItem>
<TabItem value="bulk_upload_feedback_labels">

Upload feedback labels from an external source in bulk. Currently supports labeling Quality AI example conversations.

```sql
EXEC google.contactcenterinsights.datasets.bulk_upload_feedback_labels 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"gcsSource": "{{ gcsSource }}", 
"sheetsSource": "{{ sheetsSource }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="export">

Export insights data to a destination defined in the request body.

```sql
EXEC google.contactcenterinsights.datasets.export 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"bigQueryDestination": "{{ bigQueryDestination }}", 
"exportSchemaVersion": "{{ exportSchemaVersion }}", 
"filter": "{{ filter }}", 
"kmsKey": "{{ kmsKey }}", 
"parent": "{{ parent }}", 
"writeDisposition": "{{ writeDisposition }}"
}'
;
```
</TabItem>
</Tabs>
