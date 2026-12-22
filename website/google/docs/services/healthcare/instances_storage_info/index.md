--- 
title: instances_storage_info
hide_title: false
hide_table_of_contents: false
keywords:
  - instances_storage_info
  - healthcare
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instances_storage_info resource in the google healthcare service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instances_storage_info</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instances_storage_info" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.healthcare.instances_storage_info" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_storage_info"
    values={[
        { label: 'get_storage_info', value: 'get_storage_info' }
    ]}
>
<TabItem value="get_storage_info">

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
    <td><CopyableCode code="blobStorageInfo" /></td>
    <td><code>object</code></td>
    <td>Info about the data stored in blob storage for the resource. (id: BlobStorageInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="referencedResource" /></td>
    <td><code>string</code></td>
    <td>The resource whose storage info is returned. For example: `projects/&#123;projectID&#125;/locations/&#123;locationID&#125;/datasets/&#123;datasetID&#125;/dicomStores/&#123;dicomStoreID&#125;/dicomWeb/studies/&#123;studyUID&#125;/series/&#123;seriesUID&#125;/instances/&#123;instanceUID&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="structuredStorageInfo" /></td>
    <td><code>object</code></td>
    <td>Info about the data stored in structured storage for the resource. (id: StructuredStorageInfo)</td>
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
    <td><a href="#get_storage_info"><CopyableCode code="get_storage_info" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-dicom_stores_id"><code>dicom_stores_id</code></a>, <a href="#parameter-studies_id"><code>studies_id</code></a>, <a href="#parameter-series_id"><code>series_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>GetStorageInfo returns the storage info of the specified resource.</td>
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
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
</tr>
<tr id="parameter-dicom_stores_id">
    <td><CopyableCode code="dicom_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dicomStoresId)</td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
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
<tr id="parameter-series_id">
    <td><CopyableCode code="series_id" /></td>
    <td><code>string</code></td>
    <td> (wire: seriesId)</td>
</tr>
<tr id="parameter-studies_id">
    <td><CopyableCode code="studies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: studiesId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_storage_info"
    values={[
        { label: 'get_storage_info', value: 'get_storage_info' }
    ]}
>
<TabItem value="get_storage_info">

GetStorageInfo returns the storage info of the specified resource.

```sql
SELECT
blobStorageInfo,
referencedResource,
structuredStorageInfo
FROM google.healthcare.instances_storage_info
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND dicom_stores_id = '{{ dicom_stores_id }}' -- required
AND studies_id = '{{ studies_id }}' -- required
AND series_id = '{{ series_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
