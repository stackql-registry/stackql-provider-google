--- 
title: backup_plan_associations
hide_title: false
hide_table_of_contents: false
keywords:
  - backup_plan_associations
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backup_plan_associations resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backup_plan_associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backup_plan_associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.backup_plan_associations" /></td></tr>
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
    <td>Output only. Identifier. The resource name of BackupPlanAssociation in below format Format : projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlanAssociations/&#123;backupPlanAssociationId&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="alloydbClusterBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. AlloyDB cluster's backup plan association properties. (id: AlloyDBClusterBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="autoProtectionPolicyBinding" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the `AutoProtectionPolicyBinding` that manages this association, if any. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;policy&#125;/bindings/&#123;binding&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlan" /></td>
    <td><code>string</code></td>
    <td>Required. Resource name of backup plan which needs to be applied on workload. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlans/&#123;backupPlanId&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user friendly revision ID of the `BackupPlanRevision`. Example: v0, v1, v2, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanRevisionName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id of the `BackupPlanRevision`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlans/&#123;backup_plan&#125;/revisions/&#123;revision_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSqlInstanceBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud SQL instance's backup plan association properties. (id: CloudSqlInstanceBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of data source which will be used as storage location for backups taken. Format : projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupvault&#125;/dataSources/&#123;datasource&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="filestoreInstanceBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Filestore instance's backup plan association properties. (id: FilestoreInstanceBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="netappVolumeBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. NetApp volume backup plan association properties. (id: NetAppVolumeBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource name of workload on which the backup plan is applied. The format can either be the resource name (e.g., "projects/my-project/zones/us-central1-a/instances/my-instance") or the full resource URI (e.g., "https://www.googleapis.com/compute/v1/projects/my-project/zones/us-central1-a/instances/my-instance").</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource type of workload on which backupplan is applied</td>
</tr>
<tr>
    <td><CopyableCode code="rulesConfigInfo" /></td>
    <td><code>array</code></td>
    <td>Output only. The config info related to backup rules.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The BackupPlanAssociation resource state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td>Output only. Identifier. The resource name of BackupPlanAssociation in below format Format : projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlanAssociations/&#123;backupPlanAssociationId&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="alloydbClusterBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. AlloyDB cluster's backup plan association properties. (id: AlloyDBClusterBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="autoProtectionPolicyBinding" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the `AutoProtectionPolicyBinding` that manages this association, if any. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;policy&#125;/bindings/&#123;binding&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlan" /></td>
    <td><code>string</code></td>
    <td>Required. Resource name of backup plan which needs to be applied on workload. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlans/&#123;backupPlanId&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanRevisionId" /></td>
    <td><code>string</code></td>
    <td>Output only. The user friendly revision ID of the `BackupPlanRevision`. Example: v0, v1, v2, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanRevisionName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id of the `BackupPlanRevision`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/backupPlans/&#123;backup_plan&#125;/revisions/&#123;revision_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSqlInstanceBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud SQL instance's backup plan association properties. (id: CloudSqlInstanceBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataSource" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of data source which will be used as storage location for backups taken. Format : projects/&#123;project&#125;/locations/&#123;location&#125;/backupVaults/&#123;backupvault&#125;/dataSources/&#123;datasource&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="filestoreInstanceBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. Filestore instance's backup plan association properties. (id: FilestoreInstanceBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="netappVolumeBackupPlanAssociationProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. NetApp volume backup plan association properties. (id: NetAppVolumeBackupPlanAssociationProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource name of workload on which the backup plan is applied. The format can either be the resource name (e.g., "projects/my-project/zones/us-central1-a/instances/my-instance") or the full resource URI (e.g., "https://www.googleapis.com/compute/v1/projects/my-project/zones/us-central1-a/instances/my-instance").</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource type of workload on which backupplan is applied</td>
</tr>
<tr>
    <td><CopyableCode code="rulesConfigInfo" /></td>
    <td><code>array</code></td>
    <td>Output only. The config info related to backup rules.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The BackupPlanAssociation resource state. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the instance was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plan_associations_id"><code>backup_plan_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single BackupPlanAssociation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists BackupPlanAssociations in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_plan_association_id"><code>backup_plan_association_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a BackupPlanAssociation</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plan_associations_id"><code>backup_plan_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a BackupPlanAssociation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_plan_associations_id"><code>backup_plan_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-auto_protection_policy_binding"><code>auto_protection_policy_binding</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single BackupPlanAssociation.</td>
</tr>
<tr>
    <td><a href="#fetch_for_resource_type"><CopyableCode code="fetch_for_resource_type" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-resourceType"><code>resourceType</code></a></td>
    <td>List BackupPlanAssociations for a given resource type.</td>
</tr>
<tr>
    <td><a href="#trigger_backup"><CopyableCode code="trigger_backup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-backupPlanAssociationsId"><code>backupPlanAssociationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Triggers a new Backup.</td>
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
<tr id="parameter-backupPlanAssociationsId">
    <td><CopyableCode code="backupPlanAssociationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-backup_plan_associations_id">
    <td><CopyableCode code="backup_plan_associations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPlanAssociationsId)</td>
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
<tr id="parameter-auto_protection_policy_binding">
    <td><CopyableCode code="auto_protection_policy_binding" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPolicyBinding)</td>
</tr>
<tr id="parameter-backup_plan_association_id">
    <td><CopyableCode code="backup_plan_association_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupPlanAssociationId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-resourceType">
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets details of a single BackupPlanAssociation.

```sql
SELECT
name,
alloydbClusterBackupPlanAssociationProperties,
autoProtectionPolicyBinding,
backupPlan,
backupPlanRevisionId,
backupPlanRevisionName,
cloudSqlInstanceBackupPlanAssociationProperties,
createTime,
dataSource,
filestoreInstanceBackupPlanAssociationProperties,
netappVolumeBackupPlanAssociationProperties,
resource,
resourceType,
rulesConfigInfo,
state,
updateTime
FROM google.backupdr.backup_plan_associations
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_plan_associations_id = '{{ backup_plan_associations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists BackupPlanAssociations in a given project and location.

```sql
SELECT
name,
alloydbClusterBackupPlanAssociationProperties,
autoProtectionPolicyBinding,
backupPlan,
backupPlanRevisionId,
backupPlanRevisionName,
cloudSqlInstanceBackupPlanAssociationProperties,
createTime,
dataSource,
filestoreInstanceBackupPlanAssociationProperties,
netappVolumeBackupPlanAssociationProperties,
resource,
resourceType,
rulesConfigInfo,
state,
updateTime
FROM google.backupdr.backup_plan_associations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Create a BackupPlanAssociation

```sql
INSERT INTO google.backupdr.backup_plan_associations (
data__backupPlan,
data__resource,
data__resourceType,
locations_id,
projectsId,
backup_plan_association_id,
request_id
)
SELECT 
'{{ backupPlan }}',
'{{ resource }}',
'{{ resourceType }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ backup_plan_association_id }}',
'{{ request_id }}'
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
- name: backup_plan_associations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backup_plan_associations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backup_plan_associations resource.
    - name: backupPlan
      value: "{{ backupPlan }}"
      description: |
        Required. Resource name of backup plan which needs to be applied on workload. Format: projects/{project}/locations/{location}/backupPlans/{backupPlanId}
    - name: resource
      value: "{{ resource }}"
      description: |
        Required. Immutable. Resource name of workload on which the backup plan is applied. The format can either be the resource name (e.g., "projects/my-project/zones/us-central1-a/instances/my-instance") or the full resource URI (e.g., "https://www.googleapis.com/compute/v1/projects/my-project/zones/us-central1-a/instances/my-instance").
    - name: resourceType
      value: "{{ resourceType }}"
      description: |
        Required. Immutable. Resource type of workload on which backupplan is applied
    - name: backup_plan_association_id
      value: "{{ backup_plan_association_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Update a BackupPlanAssociation.

```sql
UPDATE google.backupdr.backup_plan_associations
SET 
data__backupPlan = '{{ backupPlan }}',
data__resource = '{{ resource }}',
data__resourceType = '{{ resourceType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_plan_associations_id = '{{ backup_plan_associations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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

Deletes a single BackupPlanAssociation.

```sql
DELETE FROM google.backupdr.backup_plan_associations
WHERE locations_id = '{{ locations_id }}' --required
AND backup_plan_associations_id = '{{ backup_plan_associations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND auto_protection_policy_binding = '{{ auto_protection_policy_binding }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="fetch_for_resource_type"
    values={[
        { label: 'fetch_for_resource_type', value: 'fetch_for_resource_type' },
        { label: 'trigger_backup', value: 'trigger_backup' }
    ]}
>
<TabItem value="fetch_for_resource_type">

List BackupPlanAssociations for a given resource type.

```sql
EXEC google.backupdr.backup_plan_associations.fetch_for_resource_type 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@orderBy='{{ orderBy }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@resourceType='{{ resourceType }}'
;
```
</TabItem>
<TabItem value="trigger_backup">

Triggers a new Backup.

```sql
EXEC google.backupdr.backup_plan_associations.trigger_backup 
@locationsId='{{ locationsId }}' --required, 
@backupPlanAssociationsId='{{ backupPlanAssociationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"customRetentionDays": {{ customRetentionDays }}, 
"labels": "{{ labels }}", 
"requestId": "{{ requestId }}", 
"ruleId": "{{ ruleId }}"
}'
;
```
</TabItem>
</Tabs>
