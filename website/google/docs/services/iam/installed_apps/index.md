--- 
title: installed_apps
hide_title: false
hide_table_of_contents: false
keywords:
  - installed_apps
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the installed_apps resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>installed_apps</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="installed_apps" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.installed_apps" /></td></tr>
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
    <td>Identifier. The resource name of the workforce pool installed app. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/installedApps/&#123;installed_app&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allScopesGranted" /></td>
    <td><code>boolean</code></td>
    <td>All scopes supported by Workforce Identity Federation are granted for the installed application.</td>
</tr>
<tr>
    <td><CopyableCode code="appMetadata" /></td>
    <td><code>object</code></td>
    <td>Immutable. Metadata for the app. (id: AppMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the workforce pool installed app. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. A display name of the workforce pool installed app Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time after which the workforce pool installed app will be permanently purged and cannot be recovered.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the workforce pool installed app. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td>Identifier. The resource name of the workforce pool installed app. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/installedApps/&#123;installed_app&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allScopesGranted" /></td>
    <td><code>boolean</code></td>
    <td>All scopes supported by Workforce Identity Federation are granted for the installed application.</td>
</tr>
<tr>
    <td><CopyableCode code="appMetadata" /></td>
    <td><code>object</code></td>
    <td>Immutable. Metadata for the app. (id: AppMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the workforce pool installed app. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. A display name of the workforce pool installed app Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time after which the workforce pool installed app will be permanently purged and cannot be recovered.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the workforce pool installed app. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-installed_apps_id"><code>installed_apps_id</code></a></td>
    <td></td>
    <td>Gets an individual WorkforcePoolInstalledApp.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists all non-deleted WorkforcePoolInstalledApps in a WorkforcePool. If `show_deleted` is set to `true`, then deleted installed apps are also listed.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a></td>
    <td><a href="#parameter-workforce_pool_installed_app_id"><code>workforce_pool_installed_app_id</code></a></td>
    <td>Creates a new WorkforcePoolInstalledApp in a WorkforcePool. You cannot reuse the name of a deleted workforce pool installed app until 30 days after deletion.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-installed_apps_id"><code>installed_apps_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing WorkforcePoolInstalledApp.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-installed_apps_id"><code>installed_apps_id</code></a></td>
    <td></td>
    <td>Deletes a WorkforcePoolInstalledApp. You can undelete a workforce pool installed app for 30 days. After 30 days, deletion is permanent. You cannot update deleted workforce pool installed apps. However, you can view and list them.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workforcePoolsId"><code>workforcePoolsId</code></a>, <a href="#parameter-installedAppsId"><code>installedAppsId</code></a></td>
    <td></td>
    <td>Undeletes a WorkforcePoolInstalledApp, as long as it was deleted fewer than 30 days ago.</td>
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
<tr id="parameter-installedAppsId">
    <td><CopyableCode code="installedAppsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-installed_apps_id">
    <td><CopyableCode code="installed_apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: installedAppsId)</td>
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
<tr id="parameter-workforcePoolsId">
    <td><CopyableCode code="workforcePoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workforce_pools_id">
    <td><CopyableCode code="workforce_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolsId)</td>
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
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-workforce_pool_installed_app_id">
    <td><CopyableCode code="workforce_pool_installed_app_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolInstalledAppId)</td>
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

Gets an individual WorkforcePoolInstalledApp.

```sql
SELECT
name,
allScopesGranted,
appMetadata,
description,
displayName,
expireTime,
state
FROM google.iam.installed_apps
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND installed_apps_id = '{{ installed_apps_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all non-deleted WorkforcePoolInstalledApps in a WorkforcePool. If `show_deleted` is set to `true`, then deleted installed apps are also listed.

```sql
SELECT
name,
allScopesGranted,
appMetadata,
description,
displayName,
expireTime,
state
FROM google.iam.installed_apps
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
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

Creates a new WorkforcePoolInstalledApp in a WorkforcePool. You cannot reuse the name of a deleted workforce pool installed app until 30 days after deletion.

```sql
INSERT INTO google.iam.installed_apps (
data__allScopesGranted,
data__appMetadata,
data__description,
data__displayName,
data__name,
locations_id,
workforce_pools_id,
workforce_pool_installed_app_id
)
SELECT 
{{ allScopesGranted }},
'{{ appMetadata }}',
'{{ description }}',
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ workforce_pools_id }}',
'{{ workforce_pool_installed_app_id }}'
RETURNING
name,
allScopesGranted,
appMetadata,
description,
displayName,
expireTime,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: installed_apps
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the installed_apps resource.
    - name: workforce_pools_id
      value: "{{ workforce_pools_id }}"
      description: Required parameter for the installed_apps resource.
    - name: allScopesGranted
      value: {{ allScopesGranted }}
      description: |
        All scopes supported by Workforce Identity Federation are granted for the installed application.
    - name: appMetadata
      description: |
        Immutable. Metadata for the app.
      value:
        clientId: "{{ clientId }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the workforce pool installed app. Cannot exceed 256 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. A display name of the workforce pool installed app Cannot exceed 32 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the workforce pool installed app. Format: \`locations/{location}/workforcePools/{workforce_pool}/installedApps/{installed_app}\`
    - name: workforce_pool_installed_app_id
      value: "{{ workforce_pool_installed_app_id }}"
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

Updates an existing WorkforcePoolInstalledApp.

```sql
UPDATE google.iam.installed_apps
SET 
data__allScopesGranted = {{ allScopesGranted }},
data__appMetadata = '{{ appMetadata }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND installed_apps_id = '{{ installed_apps_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
allScopesGranted,
appMetadata,
description,
displayName,
expireTime,
state;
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

Deletes a WorkforcePoolInstalledApp. You can undelete a workforce pool installed app for 30 days. After 30 days, deletion is permanent. You cannot update deleted workforce pool installed apps. However, you can view and list them.

```sql
DELETE FROM google.iam.installed_apps
WHERE locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND installed_apps_id = '{{ installed_apps_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="undelete"
    values={[
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="undelete">

Undeletes a WorkforcePoolInstalledApp, as long as it was deleted fewer than 30 days ago.

```sql
EXEC google.iam.installed_apps.undelete 
@locationsId='{{ locationsId }}' --required, 
@workforcePoolsId='{{ workforcePoolsId }}' --required, 
@installedAppsId='{{ installedAppsId }}' --required 
;
```
</TabItem>
</Tabs>
