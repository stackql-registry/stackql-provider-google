--- 
title: appgroups
hide_title: false
hide_table_of_contents: false
keywords:
  - appgroups
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the appgroups resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>appgroups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="appgroups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.appgroups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_appgroups_get"
    values={[
        { label: 'organizations_appgroups_get', value: 'organizations_appgroups_get' },
        { label: 'organizations_appgroups_list', value: 'organizations_appgroups_list' }
    ]}
>
<TabItem value="organizations_appgroups_get">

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
    <td>Immutable. Name of the AppGroup. Characters you can use in the name are restricted to: A-Z0-9._\-$ %.</td>
</tr>
<tr>
    <td><CopyableCode code="appGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. Internal identifier that cannot be edited</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>array</code></td>
    <td>A list of attributes</td>
</tr>
<tr>
    <td><CopyableCode code="channelId" /></td>
    <td><code>string</code></td>
    <td>channel identifier identifies the owner maintaing this grouping.</td>
</tr>
<tr>
    <td><CopyableCode code="channelUri" /></td>
    <td><code>string</code></td>
    <td>A reference to the associated storefront/marketplace.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Created time as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>app group name displayed in the UI</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>Optional. Email of the AppGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Modified time as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="organization" /></td>
    <td><code>string</code></td>
    <td>Immutable. the org the app group is created</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Valid values are `active` or `inactive`. Note that the status of the AppGroup should be updated via UpdateAppGroupRequest by setting the action as `active` or `inactive`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_appgroups_list">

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
    <td>Immutable. Name of the AppGroup. Characters you can use in the name are restricted to: A-Z0-9._\-$ %.</td>
</tr>
<tr>
    <td><CopyableCode code="appGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. Internal identifier that cannot be edited</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>array</code></td>
    <td>A list of attributes</td>
</tr>
<tr>
    <td><CopyableCode code="channelId" /></td>
    <td><code>string</code></td>
    <td>channel identifier identifies the owner maintaing this grouping.</td>
</tr>
<tr>
    <td><CopyableCode code="channelUri" /></td>
    <td><code>string</code></td>
    <td>A reference to the associated storefront/marketplace.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Created time as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>app group name displayed in the UI</td>
</tr>
<tr>
    <td><CopyableCode code="email" /></td>
    <td><code>string</code></td>
    <td>Optional. Email of the AppGroup.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Modified time as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="organization" /></td>
    <td><code>string</code></td>
    <td>Immutable. the org the app group is created</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Valid values are `active` or `inactive`. Note that the status of the AppGroup should be updated via UpdateAppGroupRequest by setting the action as `active` or `inactive`.</td>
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
    <td><a href="#organizations_appgroups_get"><CopyableCode code="organizations_appgroups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-appgroups_id"><code>appgroups_id</code></a></td>
    <td></td>
    <td>Returns the AppGroup details for the provided AppGroup name in the request URI.</td>
</tr>
<tr>
    <td><a href="#organizations_appgroups_list"><CopyableCode code="organizations_appgroups_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all AppGroups in an organization. A maximum of 1000 AppGroups are returned in the response if PageSize is not specified, or if the PageSize is greater than 1000.</td>
</tr>
<tr>
    <td><a href="#organizations_appgroups_create"><CopyableCode code="organizations_appgroups_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates an AppGroup. Once created, user can register apps under the AppGroup to obtain secret key and password. At creation time, the AppGroup's state is set as `active`.</td>
</tr>
<tr>
    <td><a href="#organizations_appgroups_update"><CopyableCode code="organizations_appgroups_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-appgroups_id"><code>appgroups_id</code></a></td>
    <td><a href="#parameter-action"><code>action</code></a></td>
    <td>Updates an AppGroup. This API replaces the existing AppGroup details with those specified in the request. Include or exclude any existing details that you want to retain or delete, respectively. Note that the state of the AppGroup should be updated using `action`, and not via AppGroup. **Note:** We recommend that you avoid making concurrent update requests for the same resource. Near-simultaneous writes to the same entity can result in conflicts and unexpected behavior. Ensure operations are sequential when modifying a single resource.</td>
</tr>
<tr>
    <td><a href="#organizations_appgroups_delete"><CopyableCode code="organizations_appgroups_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-appgroups_id"><code>appgroups_id</code></a></td>
    <td></td>
    <td>Deletes an AppGroup. All app and API keys associations with the AppGroup are also removed. **Warning**: This API will permanently delete the AppGroup and related artifacts. **Note**: The delete operation is asynchronous. The AppGroup is deleted immediately, but its associated resources, such as apps and API keys, may take anywhere from a few seconds to a few minutes to be deleted.</td>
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
<tr id="parameter-appgroups_id">
    <td><CopyableCode code="appgroups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appgroupsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-action">
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="organizations_appgroups_get"
    values={[
        { label: 'organizations_appgroups_get', value: 'organizations_appgroups_get' },
        { label: 'organizations_appgroups_list', value: 'organizations_appgroups_list' }
    ]}
>
<TabItem value="organizations_appgroups_get">

Returns the AppGroup details for the provided AppGroup name in the request URI.

```sql
SELECT
name,
appGroupId,
attributes,
channelId,
channelUri,
createdAt,
displayName,
email,
lastModifiedAt,
organization,
status
FROM google.apigee.appgroups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND appgroups_id = '{{ appgroups_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_appgroups_list">

Lists all AppGroups in an organization. A maximum of 1000 AppGroups are returned in the response if PageSize is not specified, or if the PageSize is greater than 1000.

```sql
SELECT
name,
appGroupId,
attributes,
channelId,
channelUri,
createdAt,
displayName,
email,
lastModifiedAt,
organization,
status
FROM google.apigee.appgroups
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_appgroups_create"
    values={[
        { label: 'organizations_appgroups_create', value: 'organizations_appgroups_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_appgroups_create">

Creates an AppGroup. Once created, user can register apps under the AppGroup to obtain secret key and password. At creation time, the AppGroup's state is set as `active`.

```sql
INSERT INTO google.apigee.appgroups (
data__attributes,
data__channelId,
data__channelUri,
data__displayName,
data__email,
data__name,
data__organization,
data__status,
organizations_id
)
SELECT 
'{{ attributes }}',
'{{ channelId }}',
'{{ channelUri }}',
'{{ displayName }}',
'{{ email }}',
'{{ name }}',
'{{ organization }}',
'{{ status }}',
'{{ organizations_id }}'
RETURNING
name,
appGroupId,
attributes,
channelId,
channelUri,
createdAt,
displayName,
email,
lastModifiedAt,
organization,
status
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: appgroups
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the appgroups resource.
    - name: attributes
      description: |
        A list of attributes
      value:
        - name: "{{ name }}"
          value: "{{ value }}"
    - name: channelId
      value: "{{ channelId }}"
      description: |
        channel identifier identifies the owner maintaing this grouping.
    - name: channelUri
      value: "{{ channelUri }}"
      description: |
        A reference to the associated storefront/marketplace.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        app group name displayed in the UI
    - name: email
      value: "{{ email }}"
      description: |
        Optional. Email of the AppGroup.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Name of the AppGroup. Characters you can use in the name are restricted to: A-Z0-9._-$ %.
    - name: organization
      value: "{{ organization }}"
      description: |
        Immutable. the org the app group is created
    - name: status
      value: "{{ status }}"
      description: |
        Valid values are \`active\` or \`inactive\`. Note that the status of the AppGroup should be updated via UpdateAppGroupRequest by setting the action as \`active\` or \`inactive\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="organizations_appgroups_update"
    values={[
        { label: 'organizations_appgroups_update', value: 'organizations_appgroups_update' }
    ]}
>
<TabItem value="organizations_appgroups_update">

Updates an AppGroup. This API replaces the existing AppGroup details with those specified in the request. Include or exclude any existing details that you want to retain or delete, respectively. Note that the state of the AppGroup should be updated using `action`, and not via AppGroup. **Note:** We recommend that you avoid making concurrent update requests for the same resource. Near-simultaneous writes to the same entity can result in conflicts and unexpected behavior. Ensure operations are sequential when modifying a single resource.

```sql
REPLACE google.apigee.appgroups
SET 
data__attributes = '{{ attributes }}',
data__channelId = '{{ channelId }}',
data__channelUri = '{{ channelUri }}',
data__displayName = '{{ displayName }}',
data__email = '{{ email }}',
data__name = '{{ name }}',
data__organization = '{{ organization }}',
data__status = '{{ status }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND appgroups_id = '{{ appgroups_id }}' --required
AND action = '{{ action}}'
RETURNING
name,
appGroupId,
attributes,
channelId,
channelUri,
createdAt,
displayName,
email,
lastModifiedAt,
organization,
status;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_appgroups_delete"
    values={[
        { label: 'organizations_appgroups_delete', value: 'organizations_appgroups_delete' }
    ]}
>
<TabItem value="organizations_appgroups_delete">

Deletes an AppGroup. All app and API keys associations with the AppGroup are also removed. **Warning**: This API will permanently delete the AppGroup and related artifacts. **Note**: The delete operation is asynchronous. The AppGroup is deleted immediately, but its associated resources, such as apps and API keys, may take anywhere from a few seconds to a few minutes to be deleted.

```sql
DELETE FROM google.apigee.appgroups
WHERE organizations_id = '{{ organizations_id }}' --required
AND appgroups_id = '{{ appgroups_id }}' --required
;
```
</TabItem>
</Tabs>
