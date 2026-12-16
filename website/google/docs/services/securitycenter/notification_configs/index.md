--- 
title: notification_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - notification_configs
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the notification_configs resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>notification_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="notification_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.notification_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_notification_configs_get"
    values={[
        { label: 'folders_notification_configs_get', value: 'folders_notification_configs_get' },
        { label: 'organizations_notification_configs_get', value: 'organizations_notification_configs_get' },
        { label: 'projects_notification_configs_get', value: 'projects_notification_configs_get' },
        { label: 'folders_notification_configs_list', value: 'folders_notification_configs_list' },
        { label: 'organizations_notification_configs_list', value: 'organizations_notification_configs_list' },
        { label: 'projects_notification_configs_list', value: 'projects_notification_configs_list' }
    ]}
>
<TabItem value="folders_notification_configs_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_notification_configs_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_notification_configs_get">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_notification_configs_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_notification_configs_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_notification_configs_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deletionNotificationsEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pubsubTopic" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="streamingConfig" /></td>
    <td><code>object</code></td>
    <td> (id: StreamingConfig)</td>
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
    <td><a href="#folders_notification_configs_get"><CopyableCode code="folders_notification_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_notification_configs_get"><CopyableCode code="organizations_notification_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_notification_configs_get"><CopyableCode code="projects_notification_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_notification_configs_list"><CopyableCode code="folders_notification_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_notification_configs_list"><CopyableCode code="organizations_notification_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_notification_configs_list"><CopyableCode code="projects_notification_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_notification_configs_create"><CopyableCode code="folders_notification_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-config_id"><code>config_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_notification_configs_create"><CopyableCode code="organizations_notification_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-config_id"><code>config_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_notification_configs_create"><CopyableCode code="projects_notification_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-config_id"><code>config_id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_notification_configs_patch"><CopyableCode code="folders_notification_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_notification_configs_patch"><CopyableCode code="organizations_notification_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_notification_configs_patch"><CopyableCode code="projects_notification_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_notification_configs_delete"><CopyableCode code="folders_notification_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_notification_configs_delete"><CopyableCode code="organizations_notification_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_notification_configs_delete"><CopyableCode code="projects_notification_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-notification_configs_id"><code>notification_configs_id</code></a></td>
    <td></td>
    <td></td>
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
<tr id="parameter-notification_configs_id">
    <td><CopyableCode code="notification_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: notificationConfigsId)</td>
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
<tr id="parameter-config_id">
    <td><CopyableCode code="config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configId)</td>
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
    defaultValue="folders_notification_configs_get"
    values={[
        { label: 'folders_notification_configs_get', value: 'folders_notification_configs_get' },
        { label: 'organizations_notification_configs_get', value: 'organizations_notification_configs_get' },
        { label: 'projects_notification_configs_get', value: 'projects_notification_configs_get' },
        { label: 'folders_notification_configs_list', value: 'folders_notification_configs_list' },
        { label: 'organizations_notification_configs_list', value: 'organizations_notification_configs_list' },
        { label: 'projects_notification_configs_list', value: 'projects_notification_configs_list' }
    ]}
>
<TabItem value="folders_notification_configs_get">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE folders_id = '{{ folders_id }}' -- required
AND notification_configs_id = '{{ notification_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_notification_configs_get">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND notification_configs_id = '{{ notification_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_notification_configs_get">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE projects_id = '{{ projects_id }}' -- required
AND notification_configs_id = '{{ notification_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_notification_configs_list">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_notification_configs_list">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_notification_configs_list">

Successful response

```sql
SELECT
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
FROM google.securitycenter.notification_configs
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="folders_notification_configs_create"
    values={[
        { label: 'folders_notification_configs_create', value: 'folders_notification_configs_create' },
        { label: 'organizations_notification_configs_create', value: 'organizations_notification_configs_create' },
        { label: 'projects_notification_configs_create', value: 'projects_notification_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_notification_configs_create">

No description available.

```sql
INSERT INTO google.securitycenter.notification_configs (
data__deletionNotificationsEnabled,
data__description,
data__name,
data__pubsubTopic,
data__streamingConfig,
folders_id,
config_id
)
SELECT 
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ name }}',
'{{ pubsubTopic }}',
'{{ streamingConfig }}',
'{{ folders_id }}',
'{{ config_id }}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
;
```
</TabItem>
<TabItem value="organizations_notification_configs_create">

No description available.

```sql
INSERT INTO google.securitycenter.notification_configs (
data__deletionNotificationsEnabled,
data__description,
data__name,
data__pubsubTopic,
data__streamingConfig,
organizations_id,
config_id
)
SELECT 
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ name }}',
'{{ pubsubTopic }}',
'{{ streamingConfig }}',
'{{ organizations_id }}',
'{{ config_id }}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
;
```
</TabItem>
<TabItem value="projects_notification_configs_create">

No description available.

```sql
INSERT INTO google.securitycenter.notification_configs (
data__deletionNotificationsEnabled,
data__description,
data__name,
data__pubsubTopic,
data__streamingConfig,
projects_id,
config_id
)
SELECT 
{{ deletionNotificationsEnabled }},
'{{ description }}',
'{{ name }}',
'{{ pubsubTopic }}',
'{{ streamingConfig }}',
'{{ projects_id }}',
'{{ config_id }}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: notification_configs
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the notification_configs resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the notification_configs resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the notification_configs resource.
    - name: deletionNotificationsEnabled
      value: {{ deletionNotificationsEnabled }}
    - name: description
      value: "{{ description }}"
    - name: name
      value: "{{ name }}"
    - name: pubsubTopic
      value: "{{ pubsubTopic }}"
    - name: streamingConfig
      value:
        filter: "{{ filter }}"
    - name: config_id
      value: "{{ config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_notification_configs_patch"
    values={[
        { label: 'folders_notification_configs_patch', value: 'folders_notification_configs_patch' },
        { label: 'organizations_notification_configs_patch', value: 'organizations_notification_configs_patch' },
        { label: 'projects_notification_configs_patch', value: 'projects_notification_configs_patch' }
    ]}
>
<TabItem value="folders_notification_configs_patch">

No description available.

```sql
UPDATE google.securitycenter.notification_configs
SET 
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__name = '{{ name }}',
data__pubsubTopic = '{{ pubsubTopic }}',
data__streamingConfig = '{{ streamingConfig }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig;
```
</TabItem>
<TabItem value="organizations_notification_configs_patch">

No description available.

```sql
UPDATE google.securitycenter.notification_configs
SET 
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__name = '{{ name }}',
data__pubsubTopic = '{{ pubsubTopic }}',
data__streamingConfig = '{{ streamingConfig }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig;
```
</TabItem>
<TabItem value="projects_notification_configs_patch">

No description available.

```sql
UPDATE google.securitycenter.notification_configs
SET 
data__deletionNotificationsEnabled = {{ deletionNotificationsEnabled }},
data__description = '{{ description }}',
data__name = '{{ name }}',
data__pubsubTopic = '{{ pubsubTopic }}',
data__streamingConfig = '{{ streamingConfig }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
deletionNotificationsEnabled,
description,
pubsubTopic,
serviceAccount,
streamingConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_notification_configs_delete"
    values={[
        { label: 'folders_notification_configs_delete', value: 'folders_notification_configs_delete' },
        { label: 'organizations_notification_configs_delete', value: 'organizations_notification_configs_delete' },
        { label: 'projects_notification_configs_delete', value: 'projects_notification_configs_delete' }
    ]}
>
<TabItem value="folders_notification_configs_delete">

No description available.

```sql
DELETE FROM google.securitycenter.notification_configs
WHERE folders_id = '{{ folders_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_notification_configs_delete">

No description available.

```sql
DELETE FROM google.securitycenter.notification_configs
WHERE organizations_id = '{{ organizations_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
;
```
</TabItem>
<TabItem value="projects_notification_configs_delete">

No description available.

```sql
DELETE FROM google.securitycenter.notification_configs
WHERE projects_id = '{{ projects_id }}' --required
AND notification_configs_id = '{{ notification_configs_id }}' --required
;
```
</TabItem>
</Tabs>
