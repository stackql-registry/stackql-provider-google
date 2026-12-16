--- 
title: users
hide_title: false
hide_table_of_contents: false
keywords:
  - users
  - ftp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the users resource in the google ftp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>users</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="users" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ftp.users" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>Identifier. User-friendly name via which User will be identified. projects/&#123;project&#125;/locations/&#123;location&#125;/servers/&#123;server&#125;/users/&#123;user&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="customerServiceAccount" /></td>
    <td><code>string</code></td>
    <td>Required. Service account in customer project attached to this SFTP User.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Tracks user creation. (STATE_UNSPECIFIED, CREATING, ACTIVE, ERROR, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="storageDirectoryMappings" /></td>
    <td><code>array</code></td>
    <td>Required. Mapping of Cloud Storage buckets to directories where the user will land in the SFTP server.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="userCredentials" /></td>
    <td><code>array</code></td>
    <td>Required. User credential for the user. The maximum number of user credentials is 10.</td>
</tr>
<tr>
    <td><CopyableCode code="username" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output only] The username of the user.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. User-friendly name via which User will be identified. projects/&#123;project&#125;/locations/&#123;location&#125;/servers/&#123;server&#125;/users/&#123;user&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="customerServiceAccount" /></td>
    <td><code>string</code></td>
    <td>Required. Service account in customer project attached to this SFTP User.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Tracks user creation. (STATE_UNSPECIFIED, CREATING, ACTIVE, ERROR, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="storageDirectoryMappings" /></td>
    <td><code>array</code></td>
    <td>Required. Mapping of Cloud Storage buckets to directories where the user will land in the SFTP server.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="userCredentials" /></td>
    <td><code>array</code></td>
    <td>Required. User credential for the user. The maximum number of user credentials is 10.</td>
</tr>
<tr>
    <td><CopyableCode code="username" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output only] The username of the user.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single User.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists Users in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-user_id"><code>user_id</code></a></td>
    <td>Creates a new User in a given project and location and Server.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single User.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a single User.</td>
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
<tr id="parameter-servers_id">
    <td><CopyableCode code="servers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serversId)</td>
</tr>
<tr id="parameter-users_id">
    <td><CopyableCode code="users_id" /></td>
    <td><code>string</code></td>
    <td> (wire: usersId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-user_id">
    <td><CopyableCode code="user_id" /></td>
    <td><code>string</code></td>
    <td> (wire: userId)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single User.

```sql
SELECT
name,
createTime,
customerServiceAccount,
labels,
state,
storageDirectoryMappings,
updateTime,
userCredentials,
username
FROM google.ftp.users
WHERE locations_id = '{{ locations_id }}' -- required
AND servers_id = '{{ servers_id }}' -- required
AND users_id = '{{ users_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Users in a given project and location.

```sql
SELECT
name,
createTime,
customerServiceAccount,
labels,
state,
storageDirectoryMappings,
updateTime,
userCredentials,
username
FROM google.ftp.users
WHERE locations_id = '{{ locations_id }}' -- required
AND servers_id = '{{ servers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new User in a given project and location and Server.

```sql
INSERT INTO google.ftp.users (
data__customerServiceAccount,
data__labels,
data__name,
data__storageDirectoryMappings,
data__userCredentials,
locations_id,
servers_id,
projectsId,
request_id,
user_id
)
SELECT 
'{{ customerServiceAccount }}',
'{{ labels }}',
'{{ name }}',
'{{ storageDirectoryMappings }}',
'{{ userCredentials }}',
'{{ locations_id }}',
'{{ servers_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ user_id }}'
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
- name: users
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the users resource.
    - name: servers_id
      value: "{{ servers_id }}"
      description: Required parameter for the users resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the users resource.
    - name: customerServiceAccount
      value: "{{ customerServiceAccount }}"
      description: |
        Required. Service account in customer project attached to this SFTP User.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. User-friendly name via which User will be identified. projects/{project}/locations/{location}/servers/{server}/users/{user}
    - name: storageDirectoryMappings
      description: |
        Required. Mapping of Cloud Storage buckets to directories where the user will land in the SFTP server.
      value:
        - bucket: "{{ bucket }}"
          bucketPrefix: "{{ bucketPrefix }}"
          directory: "{{ directory }}"
          permission: "{{ permission }}"
    - name: userCredentials
      description: |
        Required. User credential for the user. The maximum number of user credentials is 10.
      value:
        - credentialName: "{{ credentialName }}"
          credentialType: "{{ credentialType }}"
          sshPublicKeyBody: "{{ sshPublicKeyBody }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: user_id
      value: "{{ user_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the parameters of a single User.

```sql
UPDATE google.ftp.users
SET 
data__customerServiceAccount = '{{ customerServiceAccount }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__storageDirectoryMappings = '{{ storageDirectoryMappings }}',
data__userCredentials = '{{ userCredentials }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND servers_id = '{{ servers_id }}' --required
AND users_id = '{{ users_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single User.

```sql
DELETE FROM google.ftp.users
WHERE locations_id = '{{ locations_id }}' --required
AND servers_id = '{{ servers_id }}' --required
AND users_id = '{{ users_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
