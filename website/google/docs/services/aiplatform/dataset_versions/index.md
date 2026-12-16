--- 
title: dataset_versions
hide_title: false
hide_table_of_contents: false
keywords:
  - dataset_versions
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dataset_versions resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dataset_versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dataset_versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.dataset_versions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'datasets_dataset_versions_get', value: 'datasets_dataset_versions_get' },
        { label: 'datasets_dataset_versions_list', value: 'datasets_dataset_versions_list' }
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
    <td>Output only. Identifier. The resource name of the DatasetVersion. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;/datasetVersions/&#123;dataset_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDatasetName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the associated BigQuery dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-defined name of the DatasetVersion. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Output only. Additional information about the DatasetVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Output only. Reference to the public base model last used by the dataset version. Only set for prompt dataset versions.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was last updated.</td>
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
    <td>Output only. Identifier. The resource name of the DatasetVersion. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;/datasetVersions/&#123;dataset_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDatasetName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the associated BigQuery dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-defined name of the DatasetVersion. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Output only. Additional information about the DatasetVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Output only. Reference to the public base model last used by the dataset version. Only set for prompt dataset versions.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="datasets_dataset_versions_get">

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
    <td>Output only. Identifier. The resource name of the DatasetVersion. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;/datasetVersions/&#123;dataset_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDatasetName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the associated BigQuery dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-defined name of the DatasetVersion. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Output only. Additional information about the DatasetVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Output only. Reference to the public base model last used by the dataset version. Only set for prompt dataset versions.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="datasets_dataset_versions_list">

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
    <td>Output only. Identifier. The resource name of the DatasetVersion. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;/datasetVersions/&#123;dataset_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDatasetName" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the associated BigQuery dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-defined name of the DatasetVersion. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Output only. Additional information about the DatasetVersion.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Output only. Reference to the public base model last used by the dataset version. Only set for prompt dataset versions.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this DatasetVersion was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Gets a Dataset version.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists DatasetVersions in a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_get"><CopyableCode code="datasets_dataset_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a></td>
    <td><a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Gets a Dataset version.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_list"><CopyableCode code="datasets_dataset_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists DatasetVersions in a Dataset.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create a version from a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_create"><CopyableCode code="datasets_dataset_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a></td>
    <td></td>
    <td>Create a version from a Dataset.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a DatasetVersion.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_patch"><CopyableCode code="datasets_dataset_versions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a DatasetVersion.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Dataset version.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_delete"><CopyableCode code="datasets_dataset_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dataset_versions_id"><code>dataset_versions_id</code></a></td>
    <td></td>
    <td>Deletes a Dataset version.</td>
</tr>
<tr>
    <td><a href="#datasets_dataset_versions_restore"><CopyableCode code="datasets_dataset_versions_restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-datasetVersionsId"><code>datasetVersionsId</code></a></td>
    <td></td>
    <td>Restores a dataset version.</td>
</tr>
<tr>
    <td><a href="#restore"><CopyableCode code="restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-datasetVersionsId"><code>datasetVersionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restores a dataset version.</td>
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
<tr id="parameter-datasetVersionsId">
    <td><CopyableCode code="datasetVersionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-dataset_versions_id">
    <td><CopyableCode code="dataset_versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetVersionsId)</td>
</tr>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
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
        { label: 'list', value: 'list' },
        { label: 'datasets_dataset_versions_get', value: 'datasets_dataset_versions_get' },
        { label: 'datasets_dataset_versions_list', value: 'datasets_dataset_versions_list' }
    ]}
>
<TabItem value="get">

Gets a Dataset version.

```sql
SELECT
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.aiplatform.dataset_versions
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND dataset_versions_id = '{{ dataset_versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="list">

Lists DatasetVersions in a Dataset.

```sql
SELECT
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.aiplatform.dataset_versions
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="datasets_dataset_versions_get">

Gets a Dataset version.

```sql
SELECT
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.aiplatform.dataset_versions
WHERE datasets_id = '{{ datasets_id }}' -- required
AND dataset_versions_id = '{{ dataset_versions_id }}' -- required
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="datasets_dataset_versions_list">

Lists DatasetVersions in a Dataset.

```sql
SELECT
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.aiplatform.dataset_versions
WHERE datasets_id = '{{ datasets_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'datasets_dataset_versions_create', value: 'datasets_dataset_versions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a version from a Dataset.

```sql
INSERT INTO google.aiplatform.dataset_versions (
data__displayName,
data__etag,
locations_id,
datasets_id,
projectsId
)
SELECT 
'{{ displayName }}',
'{{ etag }}',
'{{ locations_id }}',
'{{ datasets_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="datasets_dataset_versions_create">

Create a version from a Dataset.

```sql
INSERT INTO google.aiplatform.dataset_versions (
data__displayName,
data__etag,
datasets_id
)
SELECT 
'{{ displayName }}',
'{{ etag }}',
'{{ datasets_id }}'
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
- name: dataset_versions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the dataset_versions resource.
    - name: datasets_id
      value: "{{ datasets_id }}"
      description: Required parameter for the dataset_versions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the dataset_versions resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The user-defined name of the DatasetVersion. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'datasets_dataset_versions_patch', value: 'datasets_dataset_versions_patch' }
    ]}
>
<TabItem value="patch">

Updates a DatasetVersion.

```sql
UPDATE google.aiplatform.dataset_versions
SET 
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND dataset_versions_id = '{{ dataset_versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime;
```
</TabItem>
<TabItem value="datasets_dataset_versions_patch">

Updates a DatasetVersion.

```sql
UPDATE google.aiplatform.dataset_versions
SET 
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}'
WHERE 
datasets_id = '{{ datasets_id }}' --required
AND dataset_versions_id = '{{ dataset_versions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigQueryDatasetName,
createTime,
displayName,
etag,
metadata,
modelReference,
satisfiesPzi,
satisfiesPzs,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'datasets_dataset_versions_delete', value: 'datasets_dataset_versions_delete' }
    ]}
>
<TabItem value="delete">

Deletes a Dataset version.

```sql
DELETE FROM google.aiplatform.dataset_versions
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND dataset_versions_id = '{{ dataset_versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="datasets_dataset_versions_delete">

Deletes a Dataset version.

```sql
DELETE FROM google.aiplatform.dataset_versions
WHERE datasets_id = '{{ datasets_id }}' --required
AND dataset_versions_id = '{{ dataset_versions_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="datasets_dataset_versions_restore"
    values={[
        { label: 'datasets_dataset_versions_restore', value: 'datasets_dataset_versions_restore' },
        { label: 'restore', value: 'restore' }
    ]}
>
<TabItem value="datasets_dataset_versions_restore">

Restores a dataset version.

```sql
EXEC google.aiplatform.dataset_versions.datasets_dataset_versions_restore 
@datasetsId='{{ datasetsId }}' --required, 
@datasetVersionsId='{{ datasetVersionsId }}' --required 
;
```
</TabItem>
<TabItem value="restore">

Restores a dataset version.

```sql
EXEC google.aiplatform.dataset_versions.restore 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@datasetVersionsId='{{ datasetVersionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
