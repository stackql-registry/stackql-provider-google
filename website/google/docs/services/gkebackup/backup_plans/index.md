--- 
title: backup_plans
hide_title: false
hide_table_of_contents: false
keywords:
  - backup_plans
  - gkebackup
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backup_plans resource in the google gkebackup service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backup_plans</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backup_plans" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkebackup.backup_plans" /></td></tr>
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
    <td>Output only. Identifier. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backupChannel" /></td>
    <td><code>string</code></td>
    <td>Output only. The fully qualified name of the BackupChannel to be used to create a backup. This field is set only if the cluster being backed up is in a different project. `projects/*/locations/*/backupChannels/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the configuration of Backups created via this BackupPlan. (id: BackupConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="backupSchedule" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a schedule for automatic Backup creation via this BackupPlan. (id: Schedule)</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this BackupPlan resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deactivated" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User specified descriptive string for this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. A set of custom labels supplied by user.</td>
</tr>
<tr>
    <td><CopyableCode code="lastSuccessfulBackupTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Completion time of the last successful Backup. This is sourced from a successful Backup's complete_time field. This field is added to maintain consistency with BackupPlanBinding to display last successful backup time.</td>
</tr>
<tr>
    <td><CopyableCode code="protectedNamespaceCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of user managed namespaces backed up in the last successful Backup created via this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="protectedPodCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="retentionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. RetentionPolicy governs lifecycle of Backups created under this plan. (id: RetentionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="rpoRiskLevel" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. A number that represents the current risk level of this BackupPlan from RPO perspective with 1 being no risk and 5 being highest risk.</td>
</tr>
<tr>
    <td><CopyableCode code="rpoRiskReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why the BackupPlan is in the current rpo_risk_level and action items if any.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the BackupPlan. This State field reflects the various stages a BackupPlan can be in during the Create operation. It will be set to "DEACTIVATED" if the BackupPlan is deactivated on an Update (STATE_UNSPECIFIED, CLUSTER_PENDING, PROVISIONING, READY, FAILED, DEACTIVATED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why BackupPlan is in the current `state`. This field is only meant for human readability and should not be used programmatically as this field is not guaranteed to be consistent.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this BackupPlan resource was last updated.</td>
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
    <td>Output only. Identifier. The full name of the BackupPlan resource. Format: `projects/*/locations/*/backupPlans/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backupChannel" /></td>
    <td><code>string</code></td>
    <td>Output only. The fully qualified name of the BackupChannel to be used to create a backup. This field is set only if the cluster being backed up is in a different project. `projects/*/locations/*/backupChannels/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backupConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the configuration of Backups created via this BackupPlan. (id: BackupConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="backupSchedule" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a schedule for automatic Backup creation via this BackupPlan. (id: Schedule)</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this BackupPlan resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deactivated" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User specified descriptive string for this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a backup plan from overwriting each other. It is strongly suggested that systems make use of the 'etag' in the read-modify-write cycle to perform BackupPlan updates in order to avoid race conditions: An `etag` is returned in the response to `GetBackupPlan`, and systems are expected to put that etag in the request to `UpdateBackupPlan` or `DeleteBackupPlan` to ensure that their change will be applied to the same version of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. A set of custom labels supplied by user.</td>
</tr>
<tr>
    <td><CopyableCode code="lastSuccessfulBackupTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Completion time of the last successful Backup. This is sourced from a successful Backup's complete_time field. This field is added to maintain consistency with BackupPlanBinding to display last successful backup time.</td>
</tr>
<tr>
    <td><CopyableCode code="protectedNamespaceCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of user managed namespaces backed up in the last successful Backup created via this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="protectedPodCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of Kubernetes Pods backed up in the last successful Backup created via this BackupPlan.</td>
</tr>
<tr>
    <td><CopyableCode code="retentionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. RetentionPolicy governs lifecycle of Backups created under this plan. (id: RetentionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="rpoRiskLevel" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. A number that represents the current risk level of this BackupPlan from RPO perspective with 1 being no risk and 5 being highest risk.</td>
</tr>
<tr>
    <td><CopyableCode code="rpoRiskReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why the BackupPlan is in the current rpo_risk_level and action items if any.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the BackupPlan. This State field reflects the various stages a BackupPlan can be in during the Create operation. It will be set to "DEACTIVATED" if the BackupPlan is deactivated on an Update (STATE_UNSPECIFIED, CLUSTER_PENDING, PROVISIONING, READY, FAILED, DEACTIVATED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why BackupPlan is in the current `state`. This field is only meant for human readability and should not be used programmatically as this field is not guaranteed to be consistent.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this BackupPlan resource was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plans_id"><code>backup_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieve the details of a single BackupPlan.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists BackupPlans in a given location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_plan_id"><code>backup_plan_id</code></a></td>
    <td>Creates a new BackupPlan in a given location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plans_id"><code>backup_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a BackupPlan.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plans_id"><code>backup_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes an existing BackupPlan.</td>
</tr>
<tr>
    <td><a href="#set_tags"><CopyableCode code="set_tags" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupPlansId"><code>backupPlansId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates tags directly bound to a GCP resource.</td>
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
<tr id="parameter-backupPlansId">
    <td><CopyableCode code="backupPlansId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backup_plans_id">
    <td><CopyableCode code="backup_plans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPlansId)</td>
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
<tr id="parameter-backup_plan_id">
    <td><CopyableCode code="backup_plan_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPlanId)</td>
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

Retrieve the details of a single BackupPlan.

```sql
SELECT
name,
backupChannel,
backupConfig,
backupSchedule,
cluster,
createTime,
deactivated,
description,
etag,
labels,
lastSuccessfulBackupTime,
protectedNamespaceCount,
protectedPodCount,
retentionPolicy,
rpoRiskLevel,
rpoRiskReason,
state,
stateReason,
uid,
updateTime
FROM google.gkebackup.backup_plans
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_plans_id = '{{ backup_plans_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists BackupPlans in a given location.

```sql
SELECT
name,
backupChannel,
backupConfig,
backupSchedule,
cluster,
createTime,
deactivated,
description,
etag,
labels,
lastSuccessfulBackupTime,
protectedNamespaceCount,
protectedPodCount,
retentionPolicy,
rpoRiskLevel,
rpoRiskReason,
state,
stateReason,
uid,
updateTime
FROM google.gkebackup.backup_plans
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

Creates a new BackupPlan in a given location.

```sql
INSERT INTO google.gkebackup.backup_plans (
data__backupConfig,
data__backupSchedule,
data__cluster,
data__deactivated,
data__description,
data__labels,
data__retentionPolicy,
locations_id,
projectsId,
backup_plan_id
)
SELECT 
'{{ backupConfig }}',
'{{ backupSchedule }}',
'{{ cluster }}',
{{ deactivated }},
'{{ description }}',
'{{ labels }}',
'{{ retentionPolicy }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ backup_plan_id }}'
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
- name: backup_plans
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backup_plans resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backup_plans resource.
    - name: backupConfig
      description: |
        Optional. Defines the configuration of Backups created via this BackupPlan.
      value:
        allNamespaces: {{ allNamespaces }}
        encryptionKey:
          gcpKmsEncryptionKey: "{{ gcpKmsEncryptionKey }}"
        includeSecrets: {{ includeSecrets }}
        includeVolumeData: {{ includeVolumeData }}
        permissiveMode: {{ permissiveMode }}
        selectedApplications:
          namespacedNames:
            - name: "{{ name }}"
              namespace: "{{ namespace }}"
        selectedNamespaceLabels:
          resourceLabels:
            - key: "{{ key }}"
              value: "{{ value }}"
        selectedNamespaces:
          namespaces:
            - "{{ namespaces }}"
    - name: backupSchedule
      description: |
        Optional. Defines a schedule for automatic Backup creation via this BackupPlan.
      value:
        cronSchedule: "{{ cronSchedule }}"
        nextScheduledBackupTime: "{{ nextScheduledBackupTime }}"
        paused: {{ paused }}
        rpoConfig:
          exclusionWindows:
            - daily: {{ daily }}
              daysOfWeek:
                daysOfWeek:
                  - "{{ daysOfWeek }}"
              duration: "{{ duration }}"
              singleOccurrenceDate:
                day: {{ day }}
                month: {{ month }}
                year: {{ year }}
              startTime:
                hours: {{ hours }}
                minutes: {{ minutes }}
                nanos: {{ nanos }}
                seconds: {{ seconds }}
          targetRpoMinutes: {{ targetRpoMinutes }}
    - name: cluster
      value: "{{ cluster }}"
      description: |
        Required. Immutable. The source cluster from which Backups will be created via this BackupPlan. Valid formats: - \`projects/*/locations/*/clusters/*\` - \`projects/*/zones/*/clusters/*\`
    - name: deactivated
      value: {{ deactivated }}
      description: |
        Optional. This flag indicates whether this BackupPlan has been deactivated. Setting this field to True locks the BackupPlan such that no further updates will be allowed (except deletes), including the deactivated field itself. It also prevents any new Backups from being created via this BackupPlan (including scheduled Backups). Default: False
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User specified descriptive string for this BackupPlan.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. A set of custom labels supplied by user.
    - name: retentionPolicy
      description: |
        Optional. RetentionPolicy governs lifecycle of Backups created under this plan.
      value:
        backupDeleteLockDays: {{ backupDeleteLockDays }}
        backupRetainDays: {{ backupRetainDays }}
        locked: {{ locked }}
    - name: backup_plan_id
      value: "{{ backup_plan_id }}"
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

Update a BackupPlan.

```sql
UPDATE google.gkebackup.backup_plans
SET 
data__backupConfig = '{{ backupConfig }}',
data__backupSchedule = '{{ backupSchedule }}',
data__cluster = '{{ cluster }}',
data__deactivated = {{ deactivated }},
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__retentionPolicy = '{{ retentionPolicy }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_plans_id = '{{ backup_plans_id }}' --required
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

Deletes an existing BackupPlan.

```sql
DELETE FROM google.gkebackup.backup_plans
WHERE locations_id = '{{ locations_id }}' --required
AND backup_plans_id = '{{ backup_plans_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="set_tags"
    values={[
        { label: 'set_tags', value: 'set_tags' }
    ]}
>
<TabItem value="set_tags">

Updates tags directly bound to a GCP resource.

```sql
EXEC google.gkebackup.backup_plans.set_tags 
@locationsId='{{ locationsId }}' --required, 
@backupPlansId='{{ backupPlansId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}", 
"name": "{{ name }}", 
"requestId": "{{ requestId }}", 
"tags": "{{ tags }}"
}'
;
```
</TabItem>
</Tabs>
