--- 
title: backup_schedules
hide_title: false
hide_table_of_contents: false
keywords:
  - backup_schedules
  - spanner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backup_schedules resource in the google spanner service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backup_schedules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backup_schedules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.spanner.backup_schedules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_instances_databases_backup_schedules_get"
    values={[
        { label: 'projects_instances_databases_backup_schedules_get', value: 'projects_instances_databases_backup_schedules_get' },
        { label: 'projects_instances_databases_backup_schedules_list', value: 'projects_instances_databases_backup_schedules_list' }
    ]}
>
<TabItem value="projects_instances_databases_backup_schedules_get">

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
    <td>Identifier. Output only for the CreateBackupSchedule operation. Required for the UpdateBackupSchedule operation. A globally unique identifier for the backup schedule which cannot be changed. Values are of the form `projects//instances//databases//backupSchedules/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The encryption configuration that is used to encrypt the backup. If this field is not specified, the backup uses the same encryption configuration as the database. (id: CreateBackupEncryptionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="fullBackupSpec" /></td>
    <td><code>object</code></td>
    <td>The schedule creates only full backups. (id: FullBackupSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="incrementalBackupSpec" /></td>
    <td><code>object</code></td>
    <td>The schedule creates incremental backup chains. (id: IncrementalBackupSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The retention duration of a backup that must be at least 6 hours and at most 366 days. The backup is eligible to be automatically deleted once the retention period has elapsed.</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Optional. The schedule specification based on which the backup creations are triggered. (id: BackupScheduleSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the schedule was last updated. If the schedule has never been updated, this field contains the timestamp when the schedule was first created.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_instances_databases_backup_schedules_list">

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
    <td>Identifier. Output only for the CreateBackupSchedule operation. Required for the UpdateBackupSchedule operation. A globally unique identifier for the backup schedule which cannot be changed. Values are of the form `projects//instances//databases//backupSchedules/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The encryption configuration that is used to encrypt the backup. If this field is not specified, the backup uses the same encryption configuration as the database. (id: CreateBackupEncryptionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="fullBackupSpec" /></td>
    <td><code>object</code></td>
    <td>The schedule creates only full backups. (id: FullBackupSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="incrementalBackupSpec" /></td>
    <td><code>object</code></td>
    <td>The schedule creates incremental backup chains. (id: IncrementalBackupSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDuration" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The retention duration of a backup that must be at least 6 hours and at most 366 days. The backup is eligible to be automatically deleted once the retention period has elapsed.</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Optional. The schedule specification based on which the backup creations are triggered. (id: BackupScheduleSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp at which the schedule was last updated. If the schedule has never been updated, this field contains the timestamp when the schedule was first created.</td>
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
    <td><a href="#projects_instances_databases_backup_schedules_get"><CopyableCode code="projects_instances_databases_backup_schedules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-backup_schedules_id"><code>backup_schedules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets backup schedule for the input schedule name.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_backup_schedules_list"><CopyableCode code="projects_instances_databases_backup_schedules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the backup schedules for the database.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_backup_schedules_create"><CopyableCode code="projects_instances_databases_backup_schedules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_schedule_id"><code>backup_schedule_id</code></a></td>
    <td>Creates a new backup schedule.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_backup_schedules_patch"><CopyableCode code="projects_instances_databases_backup_schedules_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-backup_schedules_id"><code>backup_schedules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a backup schedule.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_backup_schedules_delete"><CopyableCode code="projects_instances_databases_backup_schedules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-backup_schedules_id"><code>backup_schedules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a backup schedule.</td>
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
<tr id="parameter-backup_schedules_id">
    <td><CopyableCode code="backup_schedules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupSchedulesId)</td>
</tr>
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-backup_schedule_id">
    <td><CopyableCode code="backup_schedule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupScheduleId)</td>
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
    defaultValue="projects_instances_databases_backup_schedules_get"
    values={[
        { label: 'projects_instances_databases_backup_schedules_get', value: 'projects_instances_databases_backup_schedules_get' },
        { label: 'projects_instances_databases_backup_schedules_list', value: 'projects_instances_databases_backup_schedules_list' }
    ]}
>
<TabItem value="projects_instances_databases_backup_schedules_get">

Gets backup schedule for the input schedule name.

```sql
SELECT
name,
encryptionConfig,
fullBackupSpec,
incrementalBackupSpec,
retentionDuration,
spec,
updateTime
FROM google.spanner.backup_schedules
WHERE instances_id = '{{ instances_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND backup_schedules_id = '{{ backup_schedules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_instances_databases_backup_schedules_list">

Lists all the backup schedules for the database.

```sql
SELECT
name,
encryptionConfig,
fullBackupSpec,
incrementalBackupSpec,
retentionDuration,
spec,
updateTime
FROM google.spanner.backup_schedules
WHERE instances_id = '{{ instances_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_instances_databases_backup_schedules_create"
    values={[
        { label: 'projects_instances_databases_backup_schedules_create', value: 'projects_instances_databases_backup_schedules_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_instances_databases_backup_schedules_create">

Creates a new backup schedule.

```sql
INSERT INTO google.spanner.backup_schedules (
data__encryptionConfig,
data__fullBackupSpec,
data__incrementalBackupSpec,
data__name,
data__retentionDuration,
data__spec,
instances_id,
databases_id,
projectsId,
backup_schedule_id
)
SELECT 
'{{ encryptionConfig }}',
'{{ fullBackupSpec }}',
'{{ incrementalBackupSpec }}',
'{{ name }}',
'{{ retentionDuration }}',
'{{ spec }}',
'{{ instances_id }}',
'{{ databases_id }}',
'{{ projectsId }}',
'{{ backup_schedule_id }}'
RETURNING
name,
encryptionConfig,
fullBackupSpec,
incrementalBackupSpec,
retentionDuration,
spec,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: backup_schedules
  props:
    - name: instances_id
      value: "{{ instances_id }}"
      description: Required parameter for the backup_schedules resource.
    - name: databases_id
      value: "{{ databases_id }}"
      description: Required parameter for the backup_schedules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backup_schedules resource.
    - name: encryptionConfig
      description: |
        Optional. The encryption configuration that is used to encrypt the backup. If this field is not specified, the backup uses the same encryption configuration as the database.
      value:
        encryptionType: "{{ encryptionType }}"
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyNames:
          - "{{ kmsKeyNames }}"
    - name: fullBackupSpec
      value: "{{ fullBackupSpec }}"
      description: |
        The schedule creates only full backups.
    - name: incrementalBackupSpec
      value: "{{ incrementalBackupSpec }}"
      description: |
        The schedule creates incremental backup chains.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Output only for the CreateBackupSchedule operation. Required for the UpdateBackupSchedule operation. A globally unique identifier for the backup schedule which cannot be changed. Values are of the form \`projects//instances//databases//backupSchedules/a-z*[a-z0-9]\` The final segment of the name must be between 2 and 60 characters in length.
    - name: retentionDuration
      value: "{{ retentionDuration }}"
      description: |
        Optional. The retention duration of a backup that must be at least 6 hours and at most 366 days. The backup is eligible to be automatically deleted once the retention period has elapsed.
    - name: spec
      description: |
        Optional. The schedule specification based on which the backup creations are triggered.
      value:
        cronSpec:
          creationWindow: "{{ creationWindow }}"
          text: "{{ text }}"
          timeZone: "{{ timeZone }}"
    - name: backup_schedule_id
      value: "{{ backup_schedule_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_instances_databases_backup_schedules_patch"
    values={[
        { label: 'projects_instances_databases_backup_schedules_patch', value: 'projects_instances_databases_backup_schedules_patch' }
    ]}
>
<TabItem value="projects_instances_databases_backup_schedules_patch">

Updates a backup schedule.

```sql
UPDATE google.spanner.backup_schedules
SET 
data__encryptionConfig = '{{ encryptionConfig }}',
data__fullBackupSpec = '{{ fullBackupSpec }}',
data__incrementalBackupSpec = '{{ incrementalBackupSpec }}',
data__name = '{{ name }}',
data__retentionDuration = '{{ retentionDuration }}',
data__spec = '{{ spec }}'
WHERE 
instances_id = '{{ instances_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND backup_schedules_id = '{{ backup_schedules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
encryptionConfig,
fullBackupSpec,
incrementalBackupSpec,
retentionDuration,
spec,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_instances_databases_backup_schedules_delete"
    values={[
        { label: 'projects_instances_databases_backup_schedules_delete', value: 'projects_instances_databases_backup_schedules_delete' }
    ]}
>
<TabItem value="projects_instances_databases_backup_schedules_delete">

Deletes a backup schedule.

```sql
DELETE FROM google.spanner.backup_schedules
WHERE instances_id = '{{ instances_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND backup_schedules_id = '{{ backup_schedules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
