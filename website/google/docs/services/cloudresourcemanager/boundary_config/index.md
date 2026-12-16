--- 
title: boundary_config
hide_title: false
hide_table_of_contents: false
keywords:
  - boundary_config
  - cloudresourcemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the boundary_config resource in the google cloudresourcemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>boundary_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="boundary_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudresourcemanager.boundary_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_boundary_config"
    values={[
        { label: 'get_boundary_config', value: 'get_boundary_config' },
        { label: 'organizations_get_boundary_config', value: 'organizations_get_boundary_config' }
    ]}
>
<TabItem value="get_boundary_config">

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
    <td>Identifier. The unique resource name of the BoundaryConfig. Format: - `organizations/&#123;organization&#125;/boundaryConfig` - `folders/&#123;folder&#125;/boundaryConfig` Example: `folders/123456789/boundaryConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="tagKey" /></td>
    <td><code>string</code></td>
    <td>Optional. The namespaced name of the tag key. Format: `&#123;parent_id&#125;/&#123;tag_key_short_name&#125;` Example: `123456789012/env` (where 123456789012 is the organization ID).</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this BoundaryConfig was modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_get_boundary_config">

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
    <td>Identifier. The unique resource name of the BoundaryConfig. Format: - `organizations/&#123;organization&#125;/boundaryConfig` - `folders/&#123;folder&#125;/boundaryConfig` Example: `folders/123456789/boundaryConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="tagKey" /></td>
    <td><code>string</code></td>
    <td>Optional. The namespaced name of the tag key. Format: `&#123;parent_id&#125;/&#123;tag_key_short_name&#125;` Example: `123456789012/env` (where 123456789012 is the organization ID).</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time this BoundaryConfig was modified.</td>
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
    <td><a href="#get_boundary_config"><CopyableCode code="get_boundary_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).</td>
</tr>
<tr>
    <td><a href="#organizations_get_boundary_config"><CopyableCode code="organizations_get_boundary_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).</td>
</tr>
<tr>
    <td><a href="#organizations_update_boundary_config"><CopyableCode code="organizations_update_boundary_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).</td>
</tr>
<tr>
    <td><a href="#update_boundary_config"><CopyableCode code="update_boundary_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
    defaultValue="get_boundary_config"
    values={[
        { label: 'get_boundary_config', value: 'get_boundary_config' },
        { label: 'organizations_get_boundary_config', value: 'organizations_get_boundary_config' }
    ]}
>
<TabItem value="get_boundary_config">

Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).

```sql
SELECT
name,
etag,
tagKey,
updateTime
FROM google.cloudresourcemanager.boundary_config
WHERE folders_id = '{{ folders_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_get_boundary_config">

Retrieves the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).

```sql
SELECT
name,
etag,
tagKey,
updateTime
FROM google.cloudresourcemanager.boundary_config
WHERE organizations_id = '{{ organizations_id }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_update_boundary_config"
    values={[
        { label: 'organizations_update_boundary_config', value: 'organizations_update_boundary_config' },
        { label: 'update_boundary_config', value: 'update_boundary_config' }
    ]}
>
<TabItem value="organizations_update_boundary_config">

Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).

```sql
UPDATE google.cloudresourcemanager.boundary_config
SET 
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__tagKey = '{{ tagKey }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="update_boundary_config">

Updates the BoundaryConfig identified by the specified `name` (for example, `folders/123456789/boundaryConfig`).

```sql
UPDATE google.cloudresourcemanager.boundary_config
SET 
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__tagKey = '{{ tagKey }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>
