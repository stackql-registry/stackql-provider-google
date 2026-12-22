--- 
title: data_assets
hide_title: false
hide_table_of_contents: false
keywords:
  - data_assets
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_assets resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_assets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_assets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.data_assets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_products_data_assets_get"
    values={[
        { label: 'projects_locations_data_products_data_assets_get', value: 'projects_locations_data_products_data_assets_get' },
        { label: 'projects_locations_data_products_data_assets_list', value: 'projects_locations_data_products_data_assets_list' }
    ]}
>
<TabItem value="projects_locations_data_products_data_assets_get">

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
    <td>Identifier. Resource name of the data asset. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/dataProducts/&#123;data_product_id&#125;/dataAssets/&#123;data_asset_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="accessGroupConfigs" /></td>
    <td><code>object</code></td>
    <td>Optional. Access groups configurations for this data asset.The key is DataProduct.AccessGroup.id and the value is AccessGroupConfig.Example: &#123; "analyst": &#123; "iamRoles": ["roles/bigquery.dataViewer"] &#125; &#125; Currently, at most one IAM role is allowed per access group. For providing multiple predefined IAM roles, wrap them in a custom IAM role as per https://cloud.google.com/iam/docs/creating-custom-roles.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the data asset.Example: &#123; "environment": "production", "billing": "marketing-department" &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Full resource name of the cloud resource represented by the data asset. This must follow https://cloud.google.com/iam/docs/full-resource-names. Example: //bigquery.googleapis.com/projects/my_project_123/datasets/dataset_456/tables/table_789 Only BigQuery tables and datasets are currently supported. Data asset creator must have getIamPolicy and setIamPolicy permissions on the resource. Data asset creator must also have resource specific get permission, for instance, bigquery.tables.get for BigQuery tables.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the data asset. This ID will be different if the data asset is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data asset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_products_data_assets_list">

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
    <td>Identifier. Resource name of the data asset. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/dataProducts/&#123;data_product_id&#125;/dataAssets/&#123;data_asset_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="accessGroupConfigs" /></td>
    <td><code>object</code></td>
    <td>Optional. Access groups configurations for this data asset.The key is DataProduct.AccessGroup.id and the value is AccessGroupConfig.Example: &#123; "analyst": &#123; "iamRoles": ["roles/bigquery.dataViewer"] &#125; &#125; Currently, at most one IAM role is allowed per access group. For providing multiple predefined IAM roles, wrap them in a custom IAM role as per https://cloud.google.com/iam/docs/creating-custom-roles.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the data asset.Example: &#123; "environment": "production", "billing": "marketing-department" &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Full resource name of the cloud resource represented by the data asset. This must follow https://cloud.google.com/iam/docs/full-resource-names. Example: //bigquery.googleapis.com/projects/my_project_123/datasets/dataset_456/tables/table_789 Only BigQuery tables and datasets are currently supported. Data asset creator must have getIamPolicy and setIamPolicy permissions on the resource. Data asset creator must also have resource specific get permission, for instance, bigquery.tables.get for BigQuery tables.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the data asset. This ID will be different if the data asset is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data asset was last updated.</td>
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
    <td><a href="#projects_locations_data_products_data_assets_get"><CopyableCode code="projects_locations_data_products_data_assets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-data_assets_id"><code>data_assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a data asset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_data_assets_list"><CopyableCode code="projects_locations_data_products_data_assets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists data assets for a given data product.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_data_assets_create"><CopyableCode code="projects_locations_data_products_data_assets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_asset_id"><code>data_asset_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a data asset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_data_assets_patch"><CopyableCode code="projects_locations_data_products_data_assets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-data_assets_id"><code>data_assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a data asset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_data_assets_delete"><CopyableCode code="projects_locations_data_products_data_assets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-data_assets_id"><code>data_assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a data asset.</td>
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
<tr id="parameter-data_assets_id">
    <td><CopyableCode code="data_assets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataAssetsId)</td>
</tr>
<tr id="parameter-data_products_id">
    <td><CopyableCode code="data_products_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataProductsId)</td>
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
<tr id="parameter-data_asset_id">
    <td><CopyableCode code="data_asset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataAssetId)</td>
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
    defaultValue="projects_locations_data_products_data_assets_get"
    values={[
        { label: 'projects_locations_data_products_data_assets_get', value: 'projects_locations_data_products_data_assets_get' },
        { label: 'projects_locations_data_products_data_assets_list', value: 'projects_locations_data_products_data_assets_list' }
    ]}
>
<TabItem value="projects_locations_data_products_data_assets_get">

Gets a data asset.

```sql
SELECT
name,
accessGroupConfigs,
createTime,
etag,
labels,
resource,
uid,
updateTime
FROM google.dataplex.data_assets
WHERE locations_id = '{{ locations_id }}' -- required
AND data_products_id = '{{ data_products_id }}' -- required
AND data_assets_id = '{{ data_assets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_products_data_assets_list">

Lists data assets for a given data product.

```sql
SELECT
name,
accessGroupConfigs,
createTime,
etag,
labels,
resource,
uid,
updateTime
FROM google.dataplex.data_assets
WHERE locations_id = '{{ locations_id }}' -- required
AND data_products_id = '{{ data_products_id }}' -- required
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
    defaultValue="projects_locations_data_products_data_assets_create"
    values={[
        { label: 'projects_locations_data_products_data_assets_create', value: 'projects_locations_data_products_data_assets_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_products_data_assets_create">

Creates a data asset.

```sql
INSERT INTO google.dataplex.data_assets (
data__accessGroupConfigs,
data__etag,
data__labels,
data__name,
data__resource,
locations_id,
data_products_id,
projectsId,
data_asset_id,
validate_only
)
SELECT 
'{{ accessGroupConfigs }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ resource }}',
'{{ locations_id }}',
'{{ data_products_id }}',
'{{ projectsId }}',
'{{ data_asset_id }}',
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
- name: data_assets
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_assets resource.
    - name: data_products_id
      value: "{{ data_products_id }}"
      description: Required parameter for the data_assets resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_assets resource.
    - name: accessGroupConfigs
      value: "{{ accessGroupConfigs }}"
      description: |
        Optional. Access groups configurations for this data asset.The key is DataProduct.AccessGroup.id and the value is AccessGroupConfig.Example: { "analyst": { "iamRoles": ["roles/bigquery.dataViewer"] } } Currently, at most one IAM role is allowed per access group. For providing multiple predefined IAM roles, wrap them in a custom IAM role as per https://cloud.google.com/iam/docs/creating-custom-roles.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the data asset.Example: { "environment": "production", "billing": "marketing-department" }
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the data asset. Format: projects/{project_id_or_number}/locations/{location_id}/dataProducts/{data_product_id}/dataAssets/{data_asset_id}
    - name: resource
      value: "{{ resource }}"
      description: |
        Required. Immutable. Full resource name of the cloud resource represented by the data asset. This must follow https://cloud.google.com/iam/docs/full-resource-names. Example: //bigquery.googleapis.com/projects/my_project_123/datasets/dataset_456/tables/table_789 Only BigQuery tables and datasets are currently supported. Data asset creator must have getIamPolicy and setIamPolicy permissions on the resource. Data asset creator must also have resource specific get permission, for instance, bigquery.tables.get for BigQuery tables.
    - name: data_asset_id
      value: "{{ data_asset_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_products_data_assets_patch"
    values={[
        { label: 'projects_locations_data_products_data_assets_patch', value: 'projects_locations_data_products_data_assets_patch' }
    ]}
>
<TabItem value="projects_locations_data_products_data_assets_patch">

Updates a data asset.

```sql
UPDATE google.dataplex.data_assets
SET 
data__accessGroupConfigs = '{{ accessGroupConfigs }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__resource = '{{ resource }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_products_id = '{{ data_products_id }}' --required
AND data_assets_id = '{{ data_assets_id }}' --required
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
    defaultValue="projects_locations_data_products_data_assets_delete"
    values={[
        { label: 'projects_locations_data_products_data_assets_delete', value: 'projects_locations_data_products_data_assets_delete' }
    ]}
>
<TabItem value="projects_locations_data_products_data_assets_delete">

Deletes a data asset.

```sql
DELETE FROM google.dataplex.data_assets
WHERE locations_id = '{{ locations_id }}' --required
AND data_products_id = '{{ data_products_id }}' --required
AND data_assets_id = '{{ data_assets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
