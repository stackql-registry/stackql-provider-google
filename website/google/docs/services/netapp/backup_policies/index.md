--- 
title: backup_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - backup_policies
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backup_policies resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backup_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backup_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.backup_policies" /></td></tr>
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
    <td>Identifier. The resource name of the backup policy. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupPolicies/&#123;backup_policy_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="assignedVolumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The total number of volumes assigned by this backup policy.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the backup policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dailyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of daily backups to keep. Note that the minimum daily backup limit is 2.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the backup policy.</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td>If enabled, make backups automatically according to the schedules. This will be applied to all volumes that have this policy attached and enforced on volume level. If not specified, default is true.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="monthlyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of monthly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup policy state. (STATE_UNSPECIFIED, CREATING, READY, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="weeklyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of weekly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.</td>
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
    <td>Identifier. The resource name of the backup policy. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupPolicies/&#123;backup_policy_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="assignedVolumeCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The total number of volumes assigned by this backup policy.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the backup policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dailyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of daily backups to keep. Note that the minimum daily backup limit is 2.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the backup policy.</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td>If enabled, make backups automatically according to the schedules. This will be applied to all volumes that have this policy attached and enforced on volume level. If not specified, default is true.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="monthlyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of monthly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup policy state. (STATE_UNSPECIFIED, CREATING, READY, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="weeklyBackupLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td>Number of weekly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_policies_id"><code>backup_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the description of the specified backup policy by backup_policy_id.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns list of all available backup policies.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_policy_id"><code>backup_policy_id</code></a></td>
    <td>Creates new backup policy</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_policies_id"><code>backup_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates settings of a specific backup policy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_policies_id"><code>backup_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Warning! This operation will permanently delete the backup policy.</td>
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
<tr id="parameter-backup_policies_id">
    <td><CopyableCode code="backup_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPoliciesId)</td>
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
<tr id="parameter-backup_policy_id">
    <td><CopyableCode code="backup_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPolicyId)</td>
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

Returns the description of the specified backup policy by backup_policy_id.

```sql
SELECT
name,
assignedVolumeCount,
createTime,
dailyBackupLimit,
description,
enabled,
labels,
monthlyBackupLimit,
state,
weeklyBackupLimit
FROM google.netapp.backup_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_policies_id = '{{ backup_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns list of all available backup policies.

```sql
SELECT
name,
assignedVolumeCount,
createTime,
dailyBackupLimit,
description,
enabled,
labels,
monthlyBackupLimit,
state,
weeklyBackupLimit
FROM google.netapp.backup_policies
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

Creates new backup policy

```sql
INSERT INTO google.netapp.backup_policies (
data__dailyBackupLimit,
data__description,
data__enabled,
data__labels,
data__monthlyBackupLimit,
data__name,
data__weeklyBackupLimit,
locations_id,
projectsId,
backup_policy_id
)
SELECT 
{{ dailyBackupLimit }},
'{{ description }}',
{{ enabled }},
'{{ labels }}',
{{ monthlyBackupLimit }},
'{{ name }}',
{{ weeklyBackupLimit }},
'{{ locations_id }}',
'{{ projectsId }}',
'{{ backup_policy_id }}'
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
- name: backup_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backup_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backup_policies resource.
    - name: dailyBackupLimit
      value: {{ dailyBackupLimit }}
      description: |
        Number of daily backups to keep. Note that the minimum daily backup limit is 2.
    - name: description
      value: "{{ description }}"
      description: |
        Description of the backup policy.
    - name: enabled
      value: {{ enabled }}
      description: |
        If enabled, make backups automatically according to the schedules. This will be applied to all volumes that have this policy attached and enforced on volume level. If not specified, default is true.
    - name: labels
      value: "{{ labels }}"
      description: |
        Resource labels to represent user provided metadata.
    - name: monthlyBackupLimit
      value: {{ monthlyBackupLimit }}
      description: |
        Number of monthly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the backup policy. Format: \`projects/{project_id}/locations/{location}/backupPolicies/{backup_policy_id}\`.
    - name: weeklyBackupLimit
      value: {{ weeklyBackupLimit }}
      description: |
        Number of weekly backups to keep. Note that the sum of daily, weekly and monthly backups should be greater than 1.
    - name: backup_policy_id
      value: "{{ backup_policy_id }}"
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

Updates settings of a specific backup policy.

```sql
UPDATE google.netapp.backup_policies
SET 
data__dailyBackupLimit = {{ dailyBackupLimit }},
data__description = '{{ description }}',
data__enabled = {{ enabled }},
data__labels = '{{ labels }}',
data__monthlyBackupLimit = {{ monthlyBackupLimit }},
data__name = '{{ name }}',
data__weeklyBackupLimit = {{ weeklyBackupLimit }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_policies_id = '{{ backup_policies_id }}' --required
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

Warning! This operation will permanently delete the backup policy.

```sql
DELETE FROM google.netapp.backup_policies
WHERE locations_id = '{{ locations_id }}' --required
AND backup_policies_id = '{{ backup_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
