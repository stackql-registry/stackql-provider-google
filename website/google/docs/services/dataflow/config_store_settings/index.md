--- 
title: config_store_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - config_store_settings
  - dataflow
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the config_store_settings resource in the google dataflow service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>config_store_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="config_store_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataflow.config_store_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_config_store_settings_get"
    values={[
        { label: 'folders_locations_config_store_settings_get', value: 'folders_locations_config_store_settings_get' },
        { label: 'organizations_locations_config_store_settings_get', value: 'organizations_locations_config_store_settings_get' },
        { label: 'projects_locations_config_store_settings_get', value: 'projects_locations_config_store_settings_get' },
        { label: 'folders_locations_config_store_settings_list', value: 'folders_locations_config_store_settings_list' },
        { label: 'organizations_locations_config_store_settings_list', value: 'organizations_locations_config_store_settings_list' },
        { label: 'projects_locations_config_store_settings_list', value: 'projects_locations_config_store_settings_list' }
    ]}
>
<TabItem value="folders_locations_config_store_settings_get">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_config_store_settings_get">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_config_store_settings_get">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_config_store_settings_list">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_config_store_settings_list">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_config_store_settings_list">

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
    <td>Identifier. The resource name of the setting.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>object</code></td>
    <td>Required. The dynamic value of the setting. (id: ConfigStoreSettingValue)</td>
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
    <td><a href="#folders_locations_config_store_settings_get"><CopyableCode code="folders_locations_config_store_settings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Gets a ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_store_settings_get"><CopyableCode code="organizations_locations_config_store_settings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Gets a ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#projects_locations_config_store_settings_get"><CopyableCode code="projects_locations_config_store_settings_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Gets a ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#folders_locations_config_store_settings_list"><CopyableCode code="folders_locations_config_store_settings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ConfigStoreSettings.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_store_settings_list"><CopyableCode code="organizations_locations_config_store_settings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ConfigStoreSettings.</td>
</tr>
<tr>
    <td><a href="#projects_locations_config_store_settings_list"><CopyableCode code="projects_locations_config_store_settings_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ConfigStoreSettings.</td>
</tr>
<tr>
    <td><a href="#folders_locations_config_store_settings_create"><CopyableCode code="folders_locations_config_store_settings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-config_store_setting_id"><code>config_store_setting_id</code></a></td>
    <td>Creates a new ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_store_settings_create"><CopyableCode code="organizations_locations_config_store_settings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-config_store_setting_id"><code>config_store_setting_id</code></a></td>
    <td>Creates a new ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#projects_locations_config_store_settings_create"><CopyableCode code="projects_locations_config_store_settings_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-config_store_setting_id"><code>config_store_setting_id</code></a></td>
    <td>Creates a new ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#folders_locations_config_store_settings_delete"><CopyableCode code="folders_locations_config_store_settings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Deletes an existing ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_store_settings_delete"><CopyableCode code="organizations_locations_config_store_settings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Deletes an existing ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#projects_locations_config_store_settings_delete"><CopyableCode code="projects_locations_config_store_settings_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-config_store_settings_id"><code>config_store_settings_id</code></a></td>
    <td></td>
    <td>Deletes an existing ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#folders_locations_config_store_settings_resolve"><CopyableCode code="folders_locations_config_store_settings_resolve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-configStoreSettingsId"><code>configStoreSettingsId</code></a></td>
    <td></td>
    <td>Resolves effective value of a ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_store_settings_resolve"><CopyableCode code="organizations_locations_config_store_settings_resolve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-configStoreSettingsId"><code>configStoreSettingsId</code></a></td>
    <td></td>
    <td>Resolves effective value of a ConfigStoreSetting.</td>
</tr>
<tr>
    <td><a href="#projects_locations_config_store_settings_resolve"><CopyableCode code="projects_locations_config_store_settings_resolve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-configStoreSettingsId"><code>configStoreSettingsId</code></a></td>
    <td></td>
    <td>Resolves effective value of a ConfigStoreSetting.</td>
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
<tr id="parameter-configStoreSettingsId">
    <td><CopyableCode code="configStoreSettingsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-config_store_settings_id">
    <td><CopyableCode code="config_store_settings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configStoreSettingsId)</td>
</tr>
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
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
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-config_store_setting_id">
    <td><CopyableCode code="config_store_setting_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configStoreSettingId)</td>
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
    defaultValue="folders_locations_config_store_settings_get"
    values={[
        { label: 'folders_locations_config_store_settings_get', value: 'folders_locations_config_store_settings_get' },
        { label: 'organizations_locations_config_store_settings_get', value: 'organizations_locations_config_store_settings_get' },
        { label: 'projects_locations_config_store_settings_get', value: 'projects_locations_config_store_settings_get' },
        { label: 'folders_locations_config_store_settings_list', value: 'folders_locations_config_store_settings_list' },
        { label: 'organizations_locations_config_store_settings_list', value: 'organizations_locations_config_store_settings_list' },
        { label: 'projects_locations_config_store_settings_list', value: 'projects_locations_config_store_settings_list' }
    ]}
>
<TabItem value="folders_locations_config_store_settings_get">

Gets a ConfigStoreSetting.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND config_store_settings_id = '{{ config_store_settings_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_config_store_settings_get">

Gets a ConfigStoreSetting.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND config_store_settings_id = '{{ config_store_settings_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_config_store_settings_get">

Gets a ConfigStoreSetting.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND config_store_settings_id = '{{ config_store_settings_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_config_store_settings_list">

Lists ConfigStoreSettings.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_config_store_settings_list">

Lists ConfigStoreSettings.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_config_store_settings_list">

Lists ConfigStoreSettings.

```sql
SELECT
name,
value
FROM google.dataflow.config_store_settings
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
    defaultValue="folders_locations_config_store_settings_create"
    values={[
        { label: 'folders_locations_config_store_settings_create', value: 'folders_locations_config_store_settings_create' },
        { label: 'organizations_locations_config_store_settings_create', value: 'organizations_locations_config_store_settings_create' },
        { label: 'projects_locations_config_store_settings_create', value: 'projects_locations_config_store_settings_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_locations_config_store_settings_create">

Creates a new ConfigStoreSetting.

```sql
INSERT INTO google.dataflow.config_store_settings (
data__name,
data__value,
folders_id,
locations_id,
config_store_setting_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ config_store_setting_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="organizations_locations_config_store_settings_create">

Creates a new ConfigStoreSetting.

```sql
INSERT INTO google.dataflow.config_store_settings (
data__name,
data__value,
organizations_id,
locations_id,
config_store_setting_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ config_store_setting_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="projects_locations_config_store_settings_create">

Creates a new ConfigStoreSetting.

```sql
INSERT INTO google.dataflow.config_store_settings (
data__name,
data__value,
projects_id,
locations_id,
config_store_setting_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ config_store_setting_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: config_store_settings
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the config_store_settings resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the config_store_settings resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the config_store_settings resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the config_store_settings resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the setting.
    - name: value
      description: |
        Required. The dynamic value of the setting.
      value:
        boolValue: {{ boolValue }}
        stringValue: "{{ stringValue }}"
    - name: config_store_setting_id
      value: "{{ config_store_setting_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_locations_config_store_settings_delete"
    values={[
        { label: 'folders_locations_config_store_settings_delete', value: 'folders_locations_config_store_settings_delete' },
        { label: 'organizations_locations_config_store_settings_delete', value: 'organizations_locations_config_store_settings_delete' },
        { label: 'projects_locations_config_store_settings_delete', value: 'projects_locations_config_store_settings_delete' }
    ]}
>
<TabItem value="folders_locations_config_store_settings_delete">

Deletes an existing ConfigStoreSetting.

```sql
DELETE FROM google.dataflow.config_store_settings
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND config_store_settings_id = '{{ config_store_settings_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_config_store_settings_delete">

Deletes an existing ConfigStoreSetting.

```sql
DELETE FROM google.dataflow.config_store_settings
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND config_store_settings_id = '{{ config_store_settings_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_config_store_settings_delete">

Deletes an existing ConfigStoreSetting.

```sql
DELETE FROM google.dataflow.config_store_settings
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND config_store_settings_id = '{{ config_store_settings_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_locations_config_store_settings_resolve"
    values={[
        { label: 'folders_locations_config_store_settings_resolve', value: 'folders_locations_config_store_settings_resolve' },
        { label: 'organizations_locations_config_store_settings_resolve', value: 'organizations_locations_config_store_settings_resolve' },
        { label: 'projects_locations_config_store_settings_resolve', value: 'projects_locations_config_store_settings_resolve' }
    ]}
>
<TabItem value="folders_locations_config_store_settings_resolve">

Resolves effective value of a ConfigStoreSetting.

```sql
EXEC google.dataflow.config_store_settings.folders_locations_config_store_settings_resolve 
@foldersId='{{ foldersId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@configStoreSettingsId='{{ configStoreSettingsId }}' --required 
;
```
</TabItem>
<TabItem value="organizations_locations_config_store_settings_resolve">

Resolves effective value of a ConfigStoreSetting.

```sql
EXEC google.dataflow.config_store_settings.organizations_locations_config_store_settings_resolve 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@configStoreSettingsId='{{ configStoreSettingsId }}' --required 
;
```
</TabItem>
<TabItem value="projects_locations_config_store_settings_resolve">

Resolves effective value of a ConfigStoreSetting.

```sql
EXEC google.dataflow.config_store_settings.projects_locations_config_store_settings_resolve 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@configStoreSettingsId='{{ configStoreSettingsId }}' --required 
;
```
</TabItem>
</Tabs>
