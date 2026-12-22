--- 
title: adaptive_mt_files
hide_title: false
hide_table_of_contents: false
keywords:
  - adaptive_mt_files
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the adaptive_mt_files resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>adaptive_mt_files</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="adaptive_mt_files" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.adaptive_mt_files" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_adaptive_mt_datasets_adaptive_mt_files_get"
    values={[
        { label: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_get', value: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_get' },
        { label: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_list', value: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_list' }
    ]}
>
<TabItem value="projects_locations_adaptive_mt_datasets_adaptive_mt_files_get">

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
    <td>Identifier. The resource name of the file, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/adaptiveMtDatasets/&#123;dataset&#125;/adaptiveMtFiles/&#123;file&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this file was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The file's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="entryCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of entries that the file contains.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this file was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_adaptive_mt_datasets_adaptive_mt_files_list">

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
    <td>Identifier. The resource name of the file, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/adaptiveMtDatasets/&#123;dataset&#125;/adaptiveMtFiles/&#123;file&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this file was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The file's display name.</td>
</tr>
<tr>
    <td><CopyableCode code="entryCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of entries that the file contains.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this file was last updated.</td>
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
    <td><a href="#projects_locations_adaptive_mt_datasets_adaptive_mt_files_get"><CopyableCode code="projects_locations_adaptive_mt_datasets_adaptive_mt_files_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-adaptive_mt_datasets_id"><code>adaptive_mt_datasets_id</code></a>, <a href="#parameter-adaptive_mt_files_id"><code>adaptive_mt_files_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets and AdaptiveMtFile</td>
</tr>
<tr>
    <td><a href="#projects_locations_adaptive_mt_datasets_adaptive_mt_files_list"><CopyableCode code="projects_locations_adaptive_mt_datasets_adaptive_mt_files_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-adaptive_mt_datasets_id"><code>adaptive_mt_datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all AdaptiveMtFiles associated to an AdaptiveMtDataset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete"><CopyableCode code="projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-adaptive_mt_datasets_id"><code>adaptive_mt_datasets_id</code></a>, <a href="#parameter-adaptive_mt_files_id"><code>adaptive_mt_files_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an AdaptiveMtFile along with its sentences.</td>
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
<tr id="parameter-adaptive_mt_datasets_id">
    <td><CopyableCode code="adaptive_mt_datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: adaptiveMtDatasetsId)</td>
</tr>
<tr id="parameter-adaptive_mt_files_id">
    <td><CopyableCode code="adaptive_mt_files_id" /></td>
    <td><code>string</code></td>
    <td> (wire: adaptiveMtFilesId)</td>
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
    defaultValue="projects_locations_adaptive_mt_datasets_adaptive_mt_files_get"
    values={[
        { label: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_get', value: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_get' },
        { label: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_list', value: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_list' }
    ]}
>
<TabItem value="projects_locations_adaptive_mt_datasets_adaptive_mt_files_get">

Gets and AdaptiveMtFile

```sql
SELECT
name,
createTime,
displayName,
entryCount,
updateTime
FROM google.translate.adaptive_mt_files
WHERE locations_id = '{{ locations_id }}' -- required
AND adaptive_mt_datasets_id = '{{ adaptive_mt_datasets_id }}' -- required
AND adaptive_mt_files_id = '{{ adaptive_mt_files_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_adaptive_mt_datasets_adaptive_mt_files_list">

Lists all AdaptiveMtFiles associated to an AdaptiveMtDataset.

```sql
SELECT
name,
createTime,
displayName,
entryCount,
updateTime
FROM google.translate.adaptive_mt_files
WHERE locations_id = '{{ locations_id }}' -- required
AND adaptive_mt_datasets_id = '{{ adaptive_mt_datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete"
    values={[
        { label: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete', value: 'projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete' }
    ]}
>
<TabItem value="projects_locations_adaptive_mt_datasets_adaptive_mt_files_delete">

Deletes an AdaptiveMtFile along with its sentences.

```sql
DELETE FROM google.translate.adaptive_mt_files
WHERE locations_id = '{{ locations_id }}' --required
AND adaptive_mt_datasets_id = '{{ adaptive_mt_datasets_id }}' --required
AND adaptive_mt_files_id = '{{ adaptive_mt_files_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
