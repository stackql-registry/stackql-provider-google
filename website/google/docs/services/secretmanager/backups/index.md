--- 
title: backups
hide_title: false
hide_table_of_contents: false
keywords:
  - backups
  - secretmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backups resource in the google secretmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.secretmanager.backups" /></td></tr>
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
    <td>Identifier. Resource name of the backup. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/backups/&#123;backup&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the backup resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSecret" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource name of the Secret that this backup is for. The source Secret can be in a different region than the Backup. This field is immutable after creation. Formats: - `projects/&#123;project&#125;/locations/&#123;location&#125;/secrets/&#123;secret&#125;` (for regional secrets) - `projects/&#123;project&#125;/secrets/&#123;secret&#125;` (for global secrets)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSecretCreateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the source Secret at the moment the backup was initiated.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the Backup. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the backup resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versionCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of non-destroyed secret versions contained in this backup.</td>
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
    <td>Identifier. Resource name of the backup. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/backups/&#123;backup&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the backup resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSecret" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource name of the Secret that this backup is for. The source Secret can be in a different region than the Backup. This field is immutable after creation. Formats: - `projects/&#123;project&#125;/locations/&#123;location&#125;/secrets/&#123;secret&#125;` (for regional secrets) - `projects/&#123;project&#125;/secrets/&#123;secret&#125;` (for global secrets)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceSecretCreateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the source Secret at the moment the backup was initiated.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the Backup. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the backup resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versionCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of non-destroyed secret versions contained in this backup.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Backup.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Backups in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_id"><code>backup_id</code></a></td>
    <td>Creates a new Backup in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Backup.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backups_id"><code>backups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a single Backup.</td>
</tr>
<tr>
    <td><a href="#restore"><CopyableCode code="restore" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupsId"><code>backupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Restores a Secret from the given Backup. This creates a *new* Secret resource. The LRO tracks the restoration process, and the result of the LRO is the newly created Secret.</td>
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
<tr id="parameter-backupsId">
    <td><CopyableCode code="backupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backups_id">
    <td><CopyableCode code="backups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupsId)</td>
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
<tr id="parameter-backup_id">
    <td><CopyableCode code="backup_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupId)</td>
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

Gets details of a single Backup.

```sql
SELECT
name,
createTime,
etag,
labels,
sourceSecret,
sourceSecretCreateTime,
state,
updateTime,
versionCount
FROM google.secretmanager.backups
WHERE locations_id = '{{ locations_id }}' -- required
AND backups_id = '{{ backups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Backups in a given project and location.

```sql
SELECT
name,
createTime,
etag,
labels,
sourceSecret,
sourceSecretCreateTime,
state,
updateTime,
versionCount
FROM google.secretmanager.backups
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new Backup in a given project and location.

```sql
INSERT INTO google.secretmanager.backups (
data__etag,
data__labels,
data__name,
data__sourceSecret,
locations_id,
projectsId,
backup_id
)
SELECT 
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ sourceSecret }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ backup_id }}'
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
- name: backups
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backups resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backups resource.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup from overwriting each other.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels with user-defined metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the backup. Format: \`projects/{project}/locations/{location}/backups/{backup}\`
    - name: sourceSecret
      value: "{{ sourceSecret }}"
      description: |
        Required. Immutable. Resource name of the Secret that this backup is for. The source Secret can be in a different region than the Backup. This field is immutable after creation. Formats: - \`projects/{project}/locations/{location}/secrets/{secret}\` (for regional secrets) - \`projects/{project}/secrets/{secret}\` (for global secrets)
    - name: backup_id
      value: "{{ backup_id }}"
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

Updates the parameters of a single Backup.

```sql
UPDATE google.secretmanager.backups
SET 
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__sourceSecret = '{{ sourceSecret }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backups_id = '{{ backups_id }}' --required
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

Deletes a single Backup.

```sql
DELETE FROM google.secretmanager.backups
WHERE locations_id = '{{ locations_id }}' --required
AND backups_id = '{{ backups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="restore"
    values={[
        { label: 'restore', value: 'restore' }
    ]}
>
<TabItem value="restore">

Restores a Secret from the given Backup. This creates a *new* Secret resource. The LRO tracks the restoration process, and the result of the LRO is the newly created Secret.

```sql
EXEC google.secretmanager.backups.restore 
@locationsId='{{ locationsId }}' --required, 
@backupsId='{{ backupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"destinationSecretId": "{{ destinationSecretId }}", 
"destinationSecretParent": "{{ destinationSecretParent }}", 
"kmsKeyName": "{{ kmsKeyName }}"
}'
;
```
</TabItem>
</Tabs>
