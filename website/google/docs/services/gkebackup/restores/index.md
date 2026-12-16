--- 
title: restores
hide_title: false
hide_table_of_contents: false
keywords:
  - restores
  - gkebackup
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the restores resource in the google gkebackup service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>restores</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="restores" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkebackup.restores" /></td></tr>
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
    <td>Output only. Identifier. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backup" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.</td>
</tr>
<tr>
    <td><CopyableCode code="completeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp of when the restore operation completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this Restore resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User specified descriptive string for this Restore.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Filters resources for `Restore`. If not specified, the scope of the restore will remain the same as defined in the `RestorePlan`. If this is specified and no resources are matched by the `inclusion_filters` or everything is excluded by the `exclusion_filters`, nothing will be restored. This filter can only be specified if the value of namespaced_resource_restore_mode is set to `MERGE_SKIP_ON_CONFLICT`, `MERGE_REPLACE_VOLUME_ON_CONFLICT` or `MERGE_REPLACE_ON_CONFLICT`. (id: Filter)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A set of custom labels supplied by user.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesExcludedCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources excluded during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesFailedCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources that failed to be restored during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesRestoredCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources restored during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="restoreConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration of the Restore. Inherited from parent RestorePlan's restore_config. (id: RestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the Restore. (STATE_UNSPECIFIED, CREATING, IN_PROGRESS, SUCCEEDED, FAILED, DELETING, VALIDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why the Restore is in its current state. This field is only meant for human readability and should not be used programmatically as this field is not guaranteed to be consistent.</td>
</tr>
<tr>
    <td><CopyableCode code="troubleshootingInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information about the troubleshooting steps which will provide debugging information to the end users. (id: TroubleshootingInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this Restore resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="volumeDataRestorePolicyOverrides" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. Overrides the volume data restore policies selected in the Restore Config for override-scoped resources.</td>
</tr>
<tr>
    <td><CopyableCode code="volumesRestoredCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of volumes restored during the restore execution.</td>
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
    <td>Output only. Identifier. The full name of the Restore resource. Format: `projects/*/locations/*/restorePlans/*/restores/*`</td>
</tr>
<tr>
    <td><CopyableCode code="backup" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: `projects/*/locations/*/backupPlans/*/backups/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>Output only. The target cluster into which this Restore will restore data. Valid formats: - `projects/*/locations/*/clusters/*` - `projects/*/zones/*/clusters/*` Inherited from parent RestorePlan's cluster value.</td>
</tr>
<tr>
    <td><CopyableCode code="completeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp of when the restore operation completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this Restore resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User specified descriptive string for this Restore.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a restore from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform restore updates in order to avoid race conditions: An `etag` is returned in the response to `GetRestore`, and systems are expected to put that etag in the request to `UpdateRestore` or `DeleteRestore` to ensure that their change will be applied to the same version of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Filters resources for `Restore`. If not specified, the scope of the restore will remain the same as defined in the `RestorePlan`. If this is specified and no resources are matched by the `inclusion_filters` or everything is excluded by the `exclusion_filters`, nothing will be restored. This filter can only be specified if the value of namespaced_resource_restore_mode is set to `MERGE_SKIP_ON_CONFLICT`, `MERGE_REPLACE_VOLUME_ON_CONFLICT` or `MERGE_REPLACE_ON_CONFLICT`. (id: Filter)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>A set of custom labels supplied by user.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesExcludedCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources excluded during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesFailedCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources that failed to be restored during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="resourcesRestoredCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of resources restored during the restore execution.</td>
</tr>
<tr>
    <td><CopyableCode code="restoreConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. Configuration of the Restore. Inherited from parent RestorePlan's restore_config. (id: RestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the Restore. (STATE_UNSPECIFIED, CREATING, IN_PROGRESS, SUCCEEDED, FAILED, DELETING, VALIDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateReason" /></td>
    <td><code>string</code></td>
    <td>Output only. Human-readable description of why the Restore is in its current state. This field is only meant for human readability and should not be used programmatically as this field is not guaranteed to be consistent.</td>
</tr>
<tr>
    <td><CopyableCode code="troubleshootingInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information about the troubleshooting steps which will provide debugging information to the end users. (id: TroubleshootingInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Server generated global unique identifier of [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier) format.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this Restore resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="volumeDataRestorePolicyOverrides" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. Overrides the volume data restore policies selected in the Restore Config for override-scoped resources.</td>
</tr>
<tr>
    <td><CopyableCode code="volumesRestoredCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of volumes restored during the restore execution.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-restores_id"><code>restores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves the details of a single Restore.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the Restores for a given RestorePlan.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-restore_id"><code>restore_id</code></a></td>
    <td>Creates a new Restore for the given RestorePlan.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-restores_id"><code>restores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a Restore.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_plans_id"><code>restore_plans_id</code></a>, <a href="#parameter-restores_id"><code>restores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes an existing Restore.</td>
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
<tr id="parameter-restore_plans_id">
    <td><CopyableCode code="restore_plans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restorePlansId)</td>
</tr>
<tr id="parameter-restores_id">
    <td><CopyableCode code="restores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoresId)</td>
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
<tr id="parameter-restore_id">
    <td><CopyableCode code="restore_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreId)</td>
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

Retrieves the details of a single Restore.

```sql
SELECT
name,
backup,
cluster,
completeTime,
createTime,
description,
etag,
filter,
labels,
resourcesExcludedCount,
resourcesFailedCount,
resourcesRestoredCount,
restoreConfig,
state,
stateReason,
troubleshootingInfo,
uid,
updateTime,
volumeDataRestorePolicyOverrides,
volumesRestoredCount
FROM google.gkebackup.restores
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_plans_id = '{{ restore_plans_id }}' -- required
AND restores_id = '{{ restores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the Restores for a given RestorePlan.

```sql
SELECT
name,
backup,
cluster,
completeTime,
createTime,
description,
etag,
filter,
labels,
resourcesExcludedCount,
resourcesFailedCount,
resourcesRestoredCount,
restoreConfig,
state,
stateReason,
troubleshootingInfo,
uid,
updateTime,
volumeDataRestorePolicyOverrides,
volumesRestoredCount
FROM google.gkebackup.restores
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_plans_id = '{{ restore_plans_id }}' -- required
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

Creates a new Restore for the given RestorePlan.

```sql
INSERT INTO google.gkebackup.restores (
data__backup,
data__description,
data__filter,
data__labels,
data__volumeDataRestorePolicyOverrides,
locations_id,
restore_plans_id,
projectsId,
restore_id
)
SELECT 
'{{ backup }}',
'{{ description }}',
'{{ filter }}',
'{{ labels }}',
'{{ volumeDataRestorePolicyOverrides }}',
'{{ locations_id }}',
'{{ restore_plans_id }}',
'{{ projectsId }}',
'{{ restore_id }}'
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
- name: restores
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the restores resource.
    - name: restore_plans_id
      value: "{{ restore_plans_id }}"
      description: Required parameter for the restores resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the restores resource.
    - name: backup
      value: "{{ backup }}"
      description: |
        Required. Immutable. A reference to the Backup used as the source from which this Restore will restore. Note that this Backup must be a sub-resource of the RestorePlan's backup_plan. Format: \`projects/*/locations/*/backupPlans/*/backups/*\`.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User specified descriptive string for this Restore.
    - name: filter
      description: |
        Optional. Immutable. Filters resources for \`Restore\`. If not specified, the scope of the restore will remain the same as defined in the \`RestorePlan\`. If this is specified and no resources are matched by the \`inclusion_filters\` or everything is excluded by the \`exclusion_filters\`, nothing will be restored. This filter can only be specified if the value of namespaced_resource_restore_mode is set to \`MERGE_SKIP_ON_CONFLICT\`, \`MERGE_REPLACE_VOLUME_ON_CONFLICT\` or \`MERGE_REPLACE_ON_CONFLICT\`.
      value:
        exclusionFilters:
          - groupKind:
              resourceGroup: "{{ resourceGroup }}"
              resourceKind: "{{ resourceKind }}"
            labels: "{{ labels }}"
            name: "{{ name }}"
            namespace: "{{ namespace }}"
        inclusionFilters:
          - groupKind:
              resourceGroup: "{{ resourceGroup }}"
              resourceKind: "{{ resourceKind }}"
            labels: "{{ labels }}"
            name: "{{ name }}"
            namespace: "{{ namespace }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        A set of custom labels supplied by user.
    - name: volumeDataRestorePolicyOverrides
      description: |
        Optional. Immutable. Overrides the volume data restore policies selected in the Restore Config for override-scoped resources.
      value:
        - policy: "{{ policy }}"
          selectedPvcs:
            namespacedNames:
              - name: "{{ name }}"
                namespace: "{{ namespace }}"
    - name: restore_id
      value: "{{ restore_id }}"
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

Update a Restore.

```sql
UPDATE google.gkebackup.restores
SET 
data__backup = '{{ backup }}',
data__description = '{{ description }}',
data__filter = '{{ filter }}',
data__labels = '{{ labels }}',
data__volumeDataRestorePolicyOverrides = '{{ volumeDataRestorePolicyOverrides }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND restore_plans_id = '{{ restore_plans_id }}' --required
AND restores_id = '{{ restores_id }}' --required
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

Deletes an existing Restore.

```sql
DELETE FROM google.gkebackup.restores
WHERE locations_id = '{{ locations_id }}' --required
AND restore_plans_id = '{{ restore_plans_id }}' --required
AND restores_id = '{{ restores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
