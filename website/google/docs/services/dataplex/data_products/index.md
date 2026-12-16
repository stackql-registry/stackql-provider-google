--- 
title: data_products
hide_title: false
hide_table_of_contents: false
keywords:
  - data_products
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_products resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_products</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_products" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.data_products" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_products_get"
    values={[
        { label: 'projects_locations_data_products_get', value: 'projects_locations_data_products_get' },
        { label: 'projects_locations_data_products_list', value: 'projects_locations_data_products_list' }
    ]}
>
<TabItem value="projects_locations_data_products_get">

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
    <td>Identifier. Resource name of the data product. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/dataProducts/&#123;data_product_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="accessApprovalConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for access approval for the data product. (id: GoogleCloudDataplexV1DataProductAccessApprovalConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="accessGroups" /></td>
    <td><code>object</code></td>
    <td>Optional. Data product access groups by access group id as key. If data product is used only for packaging data assets, then access groups may be empty. However, if a data product is used for sharing data assets, then at least one access group must be specified.Example: &#123; "analyst": &#123; "id": "analyst", "displayName": "Analyst", "description": "Access group for analysts", "principal": &#123; "googleGroup": "analysts@example.com" &#125; &#125; &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="assetCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of data assets associated with this data product.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data product was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the data product.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. User-friendly display name of the data product.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string (byte)</code></td>
    <td>Optional. Base64 encoded image representing the data product. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the data product.Example: &#123; "environment": "production", "billing": "marketing-department" &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="ownerEmails" /></td>
    <td><code>array</code></td>
    <td>Required. Emails of the data product owners.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique ID for the data product. This ID will be different if the data product is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data product was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_products_list">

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
    <td>Identifier. Resource name of the data product. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/dataProducts/&#123;data_product_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="accessApprovalConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for access approval for the data product. (id: GoogleCloudDataplexV1DataProductAccessApprovalConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="accessGroups" /></td>
    <td><code>object</code></td>
    <td>Optional. Data product access groups by access group id as key. If data product is used only for packaging data assets, then access groups may be empty. However, if a data product is used for sharing data assets, then at least one access group must be specified.Example: &#123; "analyst": &#123; "id": "analyst", "displayName": "Analyst", "description": "Access group for analysts", "principal": &#123; "googleGroup": "analysts@example.com" &#125; &#125; &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="assetCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of data assets associated with this data product.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data product was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the data product.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. User-friendly display name of the data product.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string (byte)</code></td>
    <td>Optional. Base64 encoded image representing the data product. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the data product.Example: &#123; "environment": "production", "billing": "marketing-department" &#125; </td>
</tr>
<tr>
    <td><CopyableCode code="ownerEmails" /></td>
    <td><code>array</code></td>
    <td>Required. Emails of the data product owners.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique ID for the data product. This ID will be different if the data product is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the data product was last updated.</td>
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
    <td><a href="#projects_locations_data_products_get"><CopyableCode code="projects_locations_data_products_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a data product.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_list"><CopyableCode code="projects_locations_data_products_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists data products for a given project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_create"><CopyableCode code="projects_locations_data_products_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_product_id"><code>data_product_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a data product.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_patch"><CopyableCode code="projects_locations_data_products_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a data product.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_delete"><CopyableCode code="projects_locations_data_products_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_products_id"><code>data_products_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a data product. The deletion will fail if the data product is not empty (i.e. contains at least one data asset).</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_products_request_access"><CopyableCode code="projects_locations_data_products_request_access" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataProductsId"><code>dataProductsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Requests access to a data product. This will trigger an access approval workflow, and the requester will need to wait for the approval to be granted before they will be able to access the data product assets.</td>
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
<tr id="parameter-dataProductsId">
    <td><CopyableCode code="dataProductsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_products_id">
    <td><CopyableCode code="data_products_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataProductsId)</td>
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
<tr id="parameter-data_product_id">
    <td><CopyableCode code="data_product_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataProductId)</td>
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
    defaultValue="projects_locations_data_products_get"
    values={[
        { label: 'projects_locations_data_products_get', value: 'projects_locations_data_products_get' },
        { label: 'projects_locations_data_products_list', value: 'projects_locations_data_products_list' }
    ]}
>
<TabItem value="projects_locations_data_products_get">

Gets a data product.

```sql
SELECT
name,
accessApprovalConfig,
accessGroups,
assetCount,
createTime,
description,
displayName,
etag,
icon,
labels,
ownerEmails,
uid,
updateTime
FROM google.dataplex.data_products
WHERE locations_id = '{{ locations_id }}' -- required
AND data_products_id = '{{ data_products_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_products_list">

Lists data products for a given project.

```sql
SELECT
name,
accessApprovalConfig,
accessGroups,
assetCount,
createTime,
description,
displayName,
etag,
icon,
labels,
ownerEmails,
uid,
updateTime
FROM google.dataplex.data_products
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="projects_locations_data_products_create"
    values={[
        { label: 'projects_locations_data_products_create', value: 'projects_locations_data_products_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_products_create">

Creates a data product.

```sql
INSERT INTO google.dataplex.data_products (
data__accessApprovalConfig,
data__accessGroups,
data__description,
data__displayName,
data__etag,
data__icon,
data__labels,
data__name,
data__ownerEmails,
locations_id,
projectsId,
data_product_id,
validate_only
)
SELECT 
'{{ accessApprovalConfig }}',
'{{ accessGroups }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ icon }}',
'{{ labels }}',
'{{ name }}',
'{{ ownerEmails }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ data_product_id }}',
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
- name: data_products
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_products resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_products resource.
    - name: accessApprovalConfig
      description: |
        Optional. Configuration for access approval for the data product.
      value:
        approverEmails:
          - "{{ approverEmails }}"
    - name: accessGroups
      value: "{{ accessGroups }}"
      description: |
        Optional. Data product access groups by access group id as key. If data product is used only for packaging data assets, then access groups may be empty. However, if a data product is used for sharing data assets, then at least one access group must be specified.Example: { "analyst": { "id": "analyst", "displayName": "Analyst", "description": "Access group for analysts", "principal": { "googleGroup": "analysts@example.com" } } }
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the data product.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. User-friendly display name of the data product.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: icon
      value: "{{ icon }}"
      description: |
        Optional. Base64 encoded image representing the data product. Max Size: 3.0MiB Expected image dimensions are 512x512 pixels, however the API only performs validation on size of the encoded data. Note: For byte fields, the content of the fields are base64-encoded (which increases the size of the data by 33-36%) when using JSON on the wire.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the data product.Example: { "environment": "production", "billing": "marketing-department" }
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the data product. Format: projects/{project_id_or_number}/locations/{location_id}/dataProducts/{data_product_id}.
    - name: ownerEmails
      value:
        - "{{ ownerEmails }}"
      description: |
        Required. Emails of the data product owners.
    - name: data_product_id
      value: "{{ data_product_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_products_patch"
    values={[
        { label: 'projects_locations_data_products_patch', value: 'projects_locations_data_products_patch' }
    ]}
>
<TabItem value="projects_locations_data_products_patch">

Updates a data product.

```sql
UPDATE google.dataplex.data_products
SET 
data__accessApprovalConfig = '{{ accessApprovalConfig }}',
data__accessGroups = '{{ accessGroups }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__icon = '{{ icon }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__ownerEmails = '{{ ownerEmails }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_products_id = '{{ data_products_id }}' --required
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
    defaultValue="projects_locations_data_products_delete"
    values={[
        { label: 'projects_locations_data_products_delete', value: 'projects_locations_data_products_delete' }
    ]}
>
<TabItem value="projects_locations_data_products_delete">

Deletes a data product. The deletion will fail if the data product is not empty (i.e. contains at least one data asset).

```sql
DELETE FROM google.dataplex.data_products
WHERE locations_id = '{{ locations_id }}' --required
AND data_products_id = '{{ data_products_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_data_products_request_access"
    values={[
        { label: 'projects_locations_data_products_request_access', value: 'projects_locations_data_products_request_access' }
    ]}
>
<TabItem value="projects_locations_data_products_request_access">

Requests access to a data product. This will trigger an access approval workflow, and the requester will need to wait for the approval to be granted before they will be able to access the data product assets.

```sql
EXEC google.dataplex.data_products.projects_locations_data_products_request_access 
@locationsId='{{ locationsId }}' --required, 
@dataProductsId='{{ dataProductsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"changeRequest": "{{ changeRequest }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
