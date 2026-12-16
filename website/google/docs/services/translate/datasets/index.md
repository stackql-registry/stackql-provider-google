--- 
title: datasets
hide_title: false
hide_table_of_contents: false
keywords:
  - datasets
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datasets resource in the google translate service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.datasets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_datasets_get"
    values={[
        { label: 'projects_locations_datasets_get', value: 'projects_locations_datasets_get' },
        { label: 'projects_locations_datasets_list', value: 'projects_locations_datasets_list' }
    ]}
>
<TabItem value="projects_locations_datasets_get">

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
    <td>The resource name of the dataset, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.</td>
</tr>
<tr>
    <td><CopyableCode code="exampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of examples in the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLanguageCode" /></td>
    <td><code>string</code></td>
    <td>The BCP-47 language code of the source language.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLanguageCode" /></td>
    <td><code>string</code></td>
    <td>The BCP-47 language code of the target language.</td>
</tr>
<tr>
    <td><CopyableCode code="testExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of test examples (sentence pairs).</td>
</tr>
<tr>
    <td><CopyableCode code="trainExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of training examples (sentence pairs).</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this dataset was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validateExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of validation examples (sentence pairs).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_datasets_list">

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
    <td>The resource name of the dataset, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.</td>
</tr>
<tr>
    <td><CopyableCode code="exampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of examples in the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLanguageCode" /></td>
    <td><code>string</code></td>
    <td>The BCP-47 language code of the source language.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLanguageCode" /></td>
    <td><code>string</code></td>
    <td>The BCP-47 language code of the target language.</td>
</tr>
<tr>
    <td><CopyableCode code="testExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of test examples (sentence pairs).</td>
</tr>
<tr>
    <td><CopyableCode code="trainExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of training examples (sentence pairs).</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this dataset was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validateExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of validation examples (sentence pairs).</td>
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
    <td><a href="#projects_locations_datasets_get"><CopyableCode code="projects_locations_datasets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Dataset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_list"><CopyableCode code="projects_locations_datasets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists datasets.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_create"><CopyableCode code="projects_locations_datasets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Dataset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_delete"><CopyableCode code="projects_locations_datasets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a dataset and all of its contents.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_export_data"><CopyableCode code="projects_locations_datasets_export_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Exports dataset's data to the provided output location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_datasets_import_data"><CopyableCode code="projects_locations_datasets_import_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Import sentence pairs into translation Dataset.</td>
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
    defaultValue="projects_locations_datasets_get"
    values={[
        { label: 'projects_locations_datasets_get', value: 'projects_locations_datasets_get' },
        { label: 'projects_locations_datasets_list', value: 'projects_locations_datasets_list' }
    ]}
>
<TabItem value="projects_locations_datasets_get">

Gets a Dataset.

```sql
SELECT
name,
createTime,
displayName,
exampleCount,
sourceLanguageCode,
targetLanguageCode,
testExampleCount,
trainExampleCount,
updateTime,
validateExampleCount
FROM google.translate.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_datasets_list">

Lists datasets.

```sql
SELECT
name,
createTime,
displayName,
exampleCount,
sourceLanguageCode,
targetLanguageCode,
testExampleCount,
trainExampleCount,
updateTime,
validateExampleCount
FROM google.translate.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_datasets_create"
    values={[
        { label: 'projects_locations_datasets_create', value: 'projects_locations_datasets_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_datasets_create">

Creates a Dataset.

```sql
INSERT INTO google.translate.datasets (
data__displayName,
data__name,
data__sourceLanguageCode,
data__targetLanguageCode,
locations_id,
projectsId
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ sourceLanguageCode }}',
'{{ targetLanguageCode }}',
'{{ locations_id }}',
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
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the dataset, in form of \`projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}\`
    - name: sourceLanguageCode
      value: "{{ sourceLanguageCode }}"
      description: |
        The BCP-47 language code of the source language.
    - name: targetLanguageCode
      value: "{{ targetLanguageCode }}"
      description: |
        The BCP-47 language code of the target language.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_datasets_delete"
    values={[
        { label: 'projects_locations_datasets_delete', value: 'projects_locations_datasets_delete' }
    ]}
>
<TabItem value="projects_locations_datasets_delete">

Deletes a dataset and all of its contents.

```sql
DELETE FROM google.translate.datasets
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
    defaultValue="projects_locations_datasets_export_data"
    values={[
        { label: 'projects_locations_datasets_export_data', value: 'projects_locations_datasets_export_data' },
        { label: 'projects_locations_datasets_import_data', value: 'projects_locations_datasets_import_data' }
    ]}
>
<TabItem value="projects_locations_datasets_export_data">

Exports dataset's data to the provided output location.

```sql
EXEC google.translate.datasets.projects_locations_datasets_export_data 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"outputConfig": "{{ outputConfig }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_datasets_import_data">

Import sentence pairs into translation Dataset.

```sql
EXEC google.translate.datasets.projects_locations_datasets_import_data 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"inputConfig": "{{ inputConfig }}"
}'
;
```
</TabItem>
</Tabs>
