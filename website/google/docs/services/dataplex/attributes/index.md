--- 
title: attributes
hide_title: false
hide_table_of_contents: false
keywords:
  - attributes
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>attributes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="attributes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.attributes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_taxonomies_attributes_get"
    values={[
        { label: 'projects_locations_data_taxonomies_attributes_get', value: 'projects_locations_data_taxonomies_attributes_get' },
        { label: 'projects_locations_data_taxonomies_attributes_list', value: 'projects_locations_data_taxonomies_attributes_list' }
    ]}
>
<TabItem value="projects_locations_data_taxonomies_attributes_get">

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
    <td>Output only. The relative resource name of the dataAttribute, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/dataTaxonomies/&#123;dataTaxonomy&#125;/attributes/&#123;data_attribute_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="attributeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of child attributes present for this attribute.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttribute was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataAccessSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables). (id: GoogleCloudDataplexV1DataAccessSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the DataAttribute.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the DataAttribute.</td>
</tr>
<tr>
    <td><CopyableCode code="parentId" /></td>
    <td><code>string</code></td>
    <td>Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -&gt; b -&gt; c -&gt; d -&gt; e, depth = 4</td>
</tr>
<tr>
    <td><CopyableCode code="resourceAccessSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table). (id: GoogleCloudDataplexV1ResourceAccessSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttribute was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_taxonomies_attributes_list">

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
    <td>Output only. The relative resource name of the dataAttribute, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/dataTaxonomies/&#123;dataTaxonomy&#125;/attributes/&#123;data_attribute_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="attributeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of child attributes present for this attribute.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttribute was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataAccessSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables). (id: GoogleCloudDataplexV1DataAccessSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the DataAttribute.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the DataAttribute.</td>
</tr>
<tr>
    <td><CopyableCode code="parentId" /></td>
    <td><code>string</code></td>
    <td>Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -&gt; b -&gt; c -&gt; d -&gt; e, depth = 4</td>
</tr>
<tr>
    <td><CopyableCode code="resourceAccessSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table). (id: GoogleCloudDataplexV1ResourceAccessSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the DataAttribute. This ID will be different if the DataAttribute is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttribute was last updated.</td>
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
    <td><a href="#projects_locations_data_taxonomies_attributes_get"><CopyableCode code="projects_locations_data_taxonomies_attributes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_taxonomies_id"><code>data_taxonomies_id</code></a>, <a href="#parameter-attributes_id"><code>attributes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves a Data Attribute resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_taxonomies_attributes_list"><CopyableCode code="projects_locations_data_taxonomies_attributes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_taxonomies_id"><code>data_taxonomies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Data Attribute resources in a DataTaxonomy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_taxonomies_attributes_create"><CopyableCode code="projects_locations_data_taxonomies_attributes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_taxonomies_id"><code>data_taxonomies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_attribute_id"><code>data_attribute_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a DataAttribute resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_taxonomies_attributes_patch"><CopyableCode code="projects_locations_data_taxonomies_attributes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_taxonomies_id"><code>data_taxonomies_id</code></a>, <a href="#parameter-attributes_id"><code>attributes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a DataAttribute resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_taxonomies_attributes_delete"><CopyableCode code="projects_locations_data_taxonomies_attributes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_taxonomies_id"><code>data_taxonomies_id</code></a>, <a href="#parameter-attributes_id"><code>attributes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a Data Attribute resource.</td>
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
<tr id="parameter-attributes_id">
    <td><CopyableCode code="attributes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: attributesId)</td>
</tr>
<tr id="parameter-data_taxonomies_id">
    <td><CopyableCode code="data_taxonomies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataTaxonomiesId)</td>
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
<tr id="parameter-data_attribute_id">
    <td><CopyableCode code="data_attribute_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataAttributeId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_data_taxonomies_attributes_get"
    values={[
        { label: 'projects_locations_data_taxonomies_attributes_get', value: 'projects_locations_data_taxonomies_attributes_get' },
        { label: 'projects_locations_data_taxonomies_attributes_list', value: 'projects_locations_data_taxonomies_attributes_list' }
    ]}
>
<TabItem value="projects_locations_data_taxonomies_attributes_get">

Retrieves a Data Attribute resource.

```sql
SELECT
name,
attributeCount,
createTime,
dataAccessSpec,
description,
displayName,
etag,
labels,
parentId,
resourceAccessSpec,
uid,
updateTime
FROM google.dataplex.attributes
WHERE locations_id = '{{ locations_id }}' -- required
AND data_taxonomies_id = '{{ data_taxonomies_id }}' -- required
AND attributes_id = '{{ attributes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_taxonomies_attributes_list">

Lists Data Attribute resources in a DataTaxonomy.

```sql
SELECT
name,
attributeCount,
createTime,
dataAccessSpec,
description,
displayName,
etag,
labels,
parentId,
resourceAccessSpec,
uid,
updateTime
FROM google.dataplex.attributes
WHERE locations_id = '{{ locations_id }}' -- required
AND data_taxonomies_id = '{{ data_taxonomies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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
    defaultValue="projects_locations_data_taxonomies_attributes_create"
    values={[
        { label: 'projects_locations_data_taxonomies_attributes_create', value: 'projects_locations_data_taxonomies_attributes_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_taxonomies_attributes_create">

Create a DataAttribute resource.

```sql
INSERT INTO google.dataplex.attributes (
data__dataAccessSpec,
data__description,
data__displayName,
data__etag,
data__labels,
data__parentId,
data__resourceAccessSpec,
locations_id,
data_taxonomies_id,
projectsId,
data_attribute_id,
validate_only
)
SELECT 
'{{ dataAccessSpec }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ labels }}',
'{{ parentId }}',
'{{ resourceAccessSpec }}',
'{{ locations_id }}',
'{{ data_taxonomies_id }}',
'{{ projectsId }}',
'{{ data_attribute_id }}',
'{{ validate_only }}'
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
- name: attributes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the attributes resource.
    - name: data_taxonomies_id
      value: "{{ data_taxonomies_id }}"
      description: Required parameter for the attributes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the attributes resource.
    - name: dataAccessSpec
      description: |
        Optional. Specified when applied to data stored on the resource (eg: rows, columns in BigQuery Tables).
      value:
        readers:
          - "{{ readers }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the DataAttribute.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the DataAttribute.
    - name: parentId
      value: "{{ parentId }}"
      description: |
        Optional. The ID of the parent DataAttribute resource, should belong to the same data taxonomy. Circular dependency in parent chain is not valid. Maximum depth of the hierarchy allowed is 4. a -> b -> c -> d -> e, depth = 4
    - name: resourceAccessSpec
      description: |
        Optional. Specified when applied to a resource (eg: Cloud Storage bucket, BigQuery dataset, BigQuery table).
      value:
        owners:
          - "{{ owners }}"
        readers:
          - "{{ readers }}"
        writers:
          - "{{ writers }}"
    - name: data_attribute_id
      value: "{{ data_attribute_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_taxonomies_attributes_patch"
    values={[
        { label: 'projects_locations_data_taxonomies_attributes_patch', value: 'projects_locations_data_taxonomies_attributes_patch' }
    ]}
>
<TabItem value="projects_locations_data_taxonomies_attributes_patch">

Updates a DataAttribute resource.

```sql
UPDATE google.dataplex.attributes
SET 
data__dataAccessSpec = '{{ dataAccessSpec }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__parentId = '{{ parentId }}',
data__resourceAccessSpec = '{{ resourceAccessSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_taxonomies_id = '{{ data_taxonomies_id }}' --required
AND attributes_id = '{{ attributes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_data_taxonomies_attributes_delete"
    values={[
        { label: 'projects_locations_data_taxonomies_attributes_delete', value: 'projects_locations_data_taxonomies_attributes_delete' }
    ]}
>
<TabItem value="projects_locations_data_taxonomies_attributes_delete">

Deletes a Data Attribute resource.

```sql
DELETE FROM google.dataplex.attributes
WHERE locations_id = '{{ locations_id }}' --required
AND data_taxonomies_id = '{{ data_taxonomies_id }}' --required
AND attributes_id = '{{ attributes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
