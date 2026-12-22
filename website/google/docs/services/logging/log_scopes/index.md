--- 
title: log_scopes
hide_title: false
hide_table_of_contents: false
keywords:
  - log_scopes
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the log_scopes resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>log_scopes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="log_scopes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.log_scopes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_log_scopes_get"
    values={[
        { label: 'folders_locations_log_scopes_get', value: 'folders_locations_log_scopes_get' },
        { label: 'organizations_locations_log_scopes_get', value: 'organizations_locations_log_scopes_get' },
        { label: 'projects_locations_log_scopes_get', value: 'projects_locations_log_scopes_get' },
        { label: 'folders_locations_log_scopes_list', value: 'folders_locations_log_scopes_list' },
        { label: 'organizations_locations_log_scopes_list', value: 'organizations_locations_log_scopes_list' },
        { label: 'projects_locations_log_scopes_list', value: 'projects_locations_log_scopes_list' }
    ]}
>
<TabItem value="folders_locations_log_scopes_get">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_log_scopes_get">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_log_scopes_get">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_log_scopes_list">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_log_scopes_list">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_log_scopes_list">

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
    <td>Output only. The resource name of the log scope.Log scopes are only available in the global location. For example:projects/my-project/locations/global/logScopes/my-log-scope</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the log scope.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this log scope.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceNames" /></td>
    <td><code>array</code></td>
    <td>Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the log scope.</td>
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
    <td><a href="#folders_locations_log_scopes_get"><CopyableCode code="folders_locations_log_scopes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Gets a log scope.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_log_scopes_get"><CopyableCode code="organizations_locations_log_scopes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Gets a log scope.</td>
</tr>
<tr>
    <td><a href="#projects_locations_log_scopes_get"><CopyableCode code="projects_locations_log_scopes_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Gets a log scope.</td>
</tr>
<tr>
    <td><a href="#folders_locations_log_scopes_list"><CopyableCode code="folders_locations_log_scopes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log scopes.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_log_scopes_list"><CopyableCode code="organizations_locations_log_scopes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log scopes.</td>
</tr>
<tr>
    <td><a href="#projects_locations_log_scopes_list"><CopyableCode code="projects_locations_log_scopes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log scopes.</td>
</tr>
<tr>
    <td><a href="#folders_locations_log_scopes_create"><CopyableCode code="folders_locations_log_scopes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-log_scope_id"><code>log_scope_id</code></a></td>
    <td>Creates a log scope.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_log_scopes_create"><CopyableCode code="organizations_locations_log_scopes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-log_scope_id"><code>log_scope_id</code></a></td>
    <td>Creates a log scope.</td>
</tr>
<tr>
    <td><a href="#projects_locations_log_scopes_create"><CopyableCode code="projects_locations_log_scopes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-log_scope_id"><code>log_scope_id</code></a></td>
    <td>Creates a log scope.</td>
</tr>
<tr>
    <td><a href="#folders_locations_log_scopes_patch"><CopyableCode code="folders_locations_log_scopes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log scope.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_log_scopes_patch"><CopyableCode code="organizations_locations_log_scopes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log scope.</td>
</tr>
<tr>
    <td><a href="#projects_locations_log_scopes_patch"><CopyableCode code="projects_locations_log_scopes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log scope.</td>
</tr>
<tr>
    <td><a href="#folders_locations_log_scopes_delete"><CopyableCode code="folders_locations_log_scopes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Deletes a log scope.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_log_scopes_delete"><CopyableCode code="organizations_locations_log_scopes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Deletes a log scope.</td>
</tr>
<tr>
    <td><a href="#projects_locations_log_scopes_delete"><CopyableCode code="projects_locations_log_scopes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-log_scopes_id"><code>log_scopes_id</code></a></td>
    <td></td>
    <td>Deletes a log scope.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-log_scopes_id">
    <td><CopyableCode code="log_scopes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: logScopesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-log_scope_id">
    <td><CopyableCode code="log_scope_id" /></td>
    <td><code>string</code></td>
    <td> (wire: logScopeId)</td>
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
    defaultValue="folders_locations_log_scopes_get"
    values={[
        { label: 'folders_locations_log_scopes_get', value: 'folders_locations_log_scopes_get' },
        { label: 'organizations_locations_log_scopes_get', value: 'organizations_locations_log_scopes_get' },
        { label: 'projects_locations_log_scopes_get', value: 'projects_locations_log_scopes_get' },
        { label: 'folders_locations_log_scopes_list', value: 'folders_locations_log_scopes_list' },
        { label: 'organizations_locations_log_scopes_list', value: 'organizations_locations_log_scopes_list' },
        { label: 'projects_locations_log_scopes_list', value: 'projects_locations_log_scopes_list' }
    ]}
>
<TabItem value="folders_locations_log_scopes_get">

Gets a log scope.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND log_scopes_id = '{{ log_scopes_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_log_scopes_get">

Gets a log scope.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND log_scopes_id = '{{ log_scopes_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_log_scopes_get">

Gets a log scope.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND log_scopes_id = '{{ log_scopes_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_log_scopes_list">

Lists log scopes.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_log_scopes_list">

Lists log scopes.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_log_scopes_list">

Lists log scopes.

```sql
SELECT
name,
createTime,
description,
resourceNames,
updateTime
FROM google.logging.log_scopes
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="folders_locations_log_scopes_create"
    values={[
        { label: 'folders_locations_log_scopes_create', value: 'folders_locations_log_scopes_create' },
        { label: 'organizations_locations_log_scopes_create', value: 'organizations_locations_log_scopes_create' },
        { label: 'projects_locations_log_scopes_create', value: 'projects_locations_log_scopes_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_locations_log_scopes_create">

Creates a log scope.

```sql
INSERT INTO google.logging.log_scopes (
data__description,
data__resourceNames,
folders_id,
locations_id,
log_scope_id
)
SELECT 
'{{ description }}',
'{{ resourceNames }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ log_scope_id }}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime
;
```
</TabItem>
<TabItem value="organizations_locations_log_scopes_create">

Creates a log scope.

```sql
INSERT INTO google.logging.log_scopes (
data__description,
data__resourceNames,
organizations_id,
locations_id,
log_scope_id
)
SELECT 
'{{ description }}',
'{{ resourceNames }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ log_scope_id }}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_log_scopes_create">

Creates a log scope.

```sql
INSERT INTO google.logging.log_scopes (
data__description,
data__resourceNames,
projects_id,
locations_id,
log_scope_id
)
SELECT 
'{{ description }}',
'{{ resourceNames }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ log_scope_id }}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: log_scopes
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the log_scopes resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the log_scopes resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the log_scopes resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the log_scopes resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Describes this log scope.The maximum length of the description is 8000 characters.
    - name: resourceNames
      value:
        - "{{ resourceNames }}"
      description: |
        Required. Names of one or more parent resources (organizations and folders are not supported.): projects/[PROJECT_ID]May alternatively be one or more views: projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/views/[VIEW_ID]A log scope can include a maximum of 5 projects and a maximum of 100 resources in total.
    - name: log_scope_id
      value: "{{ log_scope_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_locations_log_scopes_patch"
    values={[
        { label: 'folders_locations_log_scopes_patch', value: 'folders_locations_log_scopes_patch' },
        { label: 'organizations_locations_log_scopes_patch', value: 'organizations_locations_log_scopes_patch' },
        { label: 'projects_locations_log_scopes_patch', value: 'projects_locations_log_scopes_patch' }
    ]}
>
<TabItem value="folders_locations_log_scopes_patch">

Updates a log scope.

```sql
UPDATE google.logging.log_scopes
SET 
data__description = '{{ description }}',
data__resourceNames = '{{ resourceNames }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime;
```
</TabItem>
<TabItem value="organizations_locations_log_scopes_patch">

Updates a log scope.

```sql
UPDATE google.logging.log_scopes
SET 
data__description = '{{ description }}',
data__resourceNames = '{{ resourceNames }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_log_scopes_patch">

Updates a log scope.

```sql
UPDATE google.logging.log_scopes
SET 
data__description = '{{ description }}',
data__resourceNames = '{{ resourceNames }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
resourceNames,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_locations_log_scopes_delete"
    values={[
        { label: 'folders_locations_log_scopes_delete', value: 'folders_locations_log_scopes_delete' },
        { label: 'organizations_locations_log_scopes_delete', value: 'organizations_locations_log_scopes_delete' },
        { label: 'projects_locations_log_scopes_delete', value: 'projects_locations_log_scopes_delete' }
    ]}
>
<TabItem value="folders_locations_log_scopes_delete">

Deletes a log scope.

```sql
DELETE FROM google.logging.log_scopes
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_log_scopes_delete">

Deletes a log scope.

```sql
DELETE FROM google.logging.log_scopes
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_log_scopes_delete">

Deletes a log scope.

```sql
DELETE FROM google.logging.log_scopes
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND log_scopes_id = '{{ log_scopes_id }}' --required
;
```
</TabItem>
</Tabs>
