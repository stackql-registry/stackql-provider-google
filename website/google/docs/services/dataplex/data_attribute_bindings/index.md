--- 
title: data_attribute_bindings
hide_title: false
hide_table_of_contents: false
keywords:
  - data_attribute_bindings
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

Creates, updates, deletes, gets or lists a <code>data_attribute_bindings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_attribute_bindings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.data_attribute_bindings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_attribute_bindings_get"
    values={[
        { label: 'projects_locations_data_attribute_bindings_get', value: 'projects_locations_data_attribute_bindings_get' },
        { label: 'projects_locations_data_attribute_bindings_list', value: 'projects_locations_data_attribute_bindings_list' }
    ]}
>
<TabItem value="projects_locations_data_attribute_bindings_get">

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
    <td>Output only. The relative resource name of the Data Attribute Binding, of the form: projects/&#123;project_number&#125;/locations/&#123;location&#125;/dataAttributeBindings/&#123;data_attribute_binding_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of attributes to be associated with the resource, provided in the form: projects/&#123;project&#125;/locations/&#123;location&#125;/dataTaxonomies/&#123;dataTaxonomy&#125;/attributes/&#123;data_attribute_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttributeBinding was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the DataAttributeBinding.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the DataAttributeBinding.</td>
</tr>
<tr>
    <td><CopyableCode code="paths" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/entities/&#123;entity_id&#125; Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttributeBinding was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_attribute_bindings_list">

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
    <td>Output only. The relative resource name of the Data Attribute Binding, of the form: projects/&#123;project_number&#125;/locations/&#123;location&#125;/dataAttributeBindings/&#123;data_attribute_binding_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of attributes to be associated with the resource, provided in the form: projects/&#123;project&#125;/locations/&#123;location&#125;/dataTaxonomies/&#123;dataTaxonomy&#125;/attributes/&#123;data_attribute_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttributeBinding was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the DataAttributeBinding.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the DataAttributeBinding.</td>
</tr>
<tr>
    <td><CopyableCode code="paths" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/entities/&#123;entity_id&#125; Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the DataAttributeBinding. This ID will be different if the DataAttributeBinding is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the DataAttributeBinding was last updated.</td>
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
    <td><a href="#projects_locations_data_attribute_bindings_get"><CopyableCode code="projects_locations_data_attribute_bindings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_attribute_bindings_id"><code>data_attribute_bindings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves a DataAttributeBinding resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_attribute_bindings_list"><CopyableCode code="projects_locations_data_attribute_bindings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DataAttributeBinding resources in a project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_attribute_bindings_create"><CopyableCode code="projects_locations_data_attribute_bindings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_attribute_binding_id"><code>data_attribute_binding_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a DataAttributeBinding resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_attribute_bindings_patch"><CopyableCode code="projects_locations_data_attribute_bindings_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_attribute_bindings_id"><code>data_attribute_bindings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a DataAttributeBinding resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_attribute_bindings_delete"><CopyableCode code="projects_locations_data_attribute_bindings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_attribute_bindings_id"><code>data_attribute_bindings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a DataAttributeBinding resource. All attributes within the DataAttributeBinding must be deleted before the DataAttributeBinding can be deleted.</td>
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
<tr id="parameter-data_attribute_bindings_id">
    <td><CopyableCode code="data_attribute_bindings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataAttributeBindingsId)</td>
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
<tr id="parameter-data_attribute_binding_id">
    <td><CopyableCode code="data_attribute_binding_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataAttributeBindingId)</td>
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
    defaultValue="projects_locations_data_attribute_bindings_get"
    values={[
        { label: 'projects_locations_data_attribute_bindings_get', value: 'projects_locations_data_attribute_bindings_get' },
        { label: 'projects_locations_data_attribute_bindings_list', value: 'projects_locations_data_attribute_bindings_list' }
    ]}
>
<TabItem value="projects_locations_data_attribute_bindings_get">

Retrieves a DataAttributeBinding resource.

```sql
SELECT
name,
attributes,
createTime,
description,
displayName,
etag,
labels,
paths,
resource,
uid,
updateTime
FROM google.dataplex.data_attribute_bindings
WHERE locations_id = '{{ locations_id }}' -- required
AND data_attribute_bindings_id = '{{ data_attribute_bindings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_attribute_bindings_list">

Lists DataAttributeBinding resources in a project and location.

```sql
SELECT
name,
attributes,
createTime,
description,
displayName,
etag,
labels,
paths,
resource,
uid,
updateTime
FROM google.dataplex.data_attribute_bindings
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
    defaultValue="projects_locations_data_attribute_bindings_create"
    values={[
        { label: 'projects_locations_data_attribute_bindings_create', value: 'projects_locations_data_attribute_bindings_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_attribute_bindings_create">

Create a DataAttributeBinding resource.

```sql
INSERT INTO google.dataplex.data_attribute_bindings (
data__attributes,
data__description,
data__displayName,
data__etag,
data__labels,
data__paths,
data__resource,
locations_id,
projectsId,
data_attribute_binding_id,
validate_only
)
SELECT 
'{{ attributes }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ labels }}',
'{{ paths }}',
'{{ resource }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ data_attribute_binding_id }}',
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
- name: data_attribute_bindings
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_attribute_bindings resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_attribute_bindings resource.
    - name: attributes
      value:
        - "{{ attributes }}"
      description: |
        Optional. List of attributes to be associated with the resource, provided in the form: projects/{project}/locations/{location}/dataTaxonomies/{dataTaxonomy}/attributes/{data_attribute_id}
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the DataAttributeBinding.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. Etags must be used when calling the DeleteDataAttributeBinding and the UpdateDataAttributeBinding method.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the DataAttributeBinding.
    - name: paths
      description: |
        Optional. The list of paths for items within the associated resource (eg. columns and partitions within a table) along with attribute bindings.
      value:
        - attributes: "{{ attributes }}"
          name: "{{ name }}"
    - name: resource
      value: "{{ resource }}"
      description: |
        Optional. Immutable. The resource name of the resource that is associated to attributes. Presently, only entity resource is supported in the form: projects/{project}/locations/{location}/lakes/{lake}/zones/{zone}/entities/{entity_id} Must belong in the same project and region as the attribute binding, and there can only exist one active binding for a resource.
    - name: data_attribute_binding_id
      value: "{{ data_attribute_binding_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_attribute_bindings_patch"
    values={[
        { label: 'projects_locations_data_attribute_bindings_patch', value: 'projects_locations_data_attribute_bindings_patch' }
    ]}
>
<TabItem value="projects_locations_data_attribute_bindings_patch">

Updates a DataAttributeBinding resource.

```sql
UPDATE google.dataplex.data_attribute_bindings
SET 
data__attributes = '{{ attributes }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__paths = '{{ paths }}',
data__resource = '{{ resource }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_attribute_bindings_id = '{{ data_attribute_bindings_id }}' --required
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
    defaultValue="projects_locations_data_attribute_bindings_delete"
    values={[
        { label: 'projects_locations_data_attribute_bindings_delete', value: 'projects_locations_data_attribute_bindings_delete' }
    ]}
>
<TabItem value="projects_locations_data_attribute_bindings_delete">

Deletes a DataAttributeBinding resource. All attributes within the DataAttributeBinding must be deleted before the DataAttributeBinding can be deleted.

```sql
DELETE FROM google.dataplex.data_attribute_bindings
WHERE locations_id = '{{ locations_id }}' --required
AND data_attribute_bindings_id = '{{ data_attribute_bindings_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
