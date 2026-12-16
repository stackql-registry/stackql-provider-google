--- 
title: backup_vaults
hide_title: false
hide_table_of_contents: false
keywords:
  - backup_vaults
  - netapp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the backup_vaults resource in the google netapp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>backup_vaults</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="backup_vaults" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.netapp.backup_vaults" /></td></tr>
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
    <td>Identifier. The resource name of the backup vault. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRegion" /></td>
    <td><code>string</code></td>
    <td>Optional. Region where the backups are stored. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupRetentionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Backup retention policy defining the retention of backups. (id: BackupRetentionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="backupVaultType" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of backup vault to be created. Default is IN_REGION. (BACKUP_VAULT_TYPE_UNSPECIFIED, IN_REGION, CROSS_REGION)</td>
</tr>
<tr>
    <td><CopyableCode code="backupsCryptoKeyVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The crypto key version used to encrypt the backup vault. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/keyRings/&#123;key_ring&#125;/cryptoKeys/&#123;crypto_key&#125;/cryptoKeyVersions/&#123;crypto_key_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationBackupVault" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the Backup vault created in backup region. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionState" /></td>
    <td><code>string</code></td>
    <td>Output only. Field indicating encryption state of CMEK backups. (ENCRYPTION_STATE_UNSPECIFIED, ENCRYPTION_STATE_PENDING, ENCRYPTION_STATE_COMPLETED, ENCRYPTION_STATE_IN_PROGRESS, ENCRYPTION_STATE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the Key Management System (KMS) configuration to be used for backup encryption. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/kmsConfigs/&#123;kms_config&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceBackupVault" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the Backup vault created in source region. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRegion" /></td>
    <td><code>string</code></td>
    <td>Optional. Region in which the backup vault is created. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup vault state. (STATE_UNSPECIFIED, CREATING, READY, DELETING, ERROR, UPDATING)</td>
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
    <td>Identifier. The resource name of the backup vault. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="backupRegion" /></td>
    <td><code>string</code></td>
    <td>Optional. Region where the backups are stored. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupRetentionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Backup retention policy defining the retention of backups. (id: BackupRetentionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="backupVaultType" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of backup vault to be created. Default is IN_REGION. (BACKUP_VAULT_TYPE_UNSPECIFIED, IN_REGION, CROSS_REGION)</td>
</tr>
<tr>
    <td><CopyableCode code="backupsCryptoKeyVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. The crypto key version used to encrypt the backup vault. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/keyRings/&#123;key_ring&#125;/cryptoKeys/&#123;crypto_key&#125;/cryptoKeyVersions/&#123;crypto_key_version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time of the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the backup vault.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationBackupVault" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the Backup vault created in backup region. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionState" /></td>
    <td><code>string</code></td>
    <td>Output only. Field indicating encryption state of CMEK backups. (ENCRYPTION_STATE_UNSPECIFIED, ENCRYPTION_STATE_PENDING, ENCRYPTION_STATE_COMPLETED, ENCRYPTION_STATE_IN_PROGRESS, ENCRYPTION_STATE_FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsConfig" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the Key Management System (KMS) configuration to be used for backup encryption. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/kmsConfigs/&#123;kms_config&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Resource labels to represent user provided metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceBackupVault" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the Backup vault created in source region. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;/backupVaults/&#123;backup_vault_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRegion" /></td>
    <td><code>string</code></td>
    <td>Optional. Region in which the backup vault is created. Format: `projects/&#123;project_id&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The backup vault state. (STATE_UNSPECIFIED, CREATING, READY, DELETING, ERROR, UPDATING)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the description of the specified backup vault</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns list of all available backup vaults.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-backup_vault_id"><code>backup_vault_id</code></a></td>
    <td>Creates new backup vault</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the settings of a specific backup vault.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-backup_vaults_id"><code>backup_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Warning! This operation will permanently delete the backup vault.</td>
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
<tr id="parameter-backup_vaults_id">
    <td><CopyableCode code="backup_vaults_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupVaultsId)</td>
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
<tr id="parameter-backup_vault_id">
    <td><CopyableCode code="backup_vault_id" /></td>
    <td><code>string</code></td>
    <td> (wire: backupVaultId)</td>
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

Returns the description of the specified backup vault

```sql
SELECT
name,
backupRegion,
backupRetentionPolicy,
backupVaultType,
backupsCryptoKeyVersion,
createTime,
description,
destinationBackupVault,
encryptionState,
kmsConfig,
labels,
sourceBackupVault,
sourceRegion,
state
FROM google.netapp.backup_vaults
WHERE locations_id = '{{ locations_id }}' -- required
AND backup_vaults_id = '{{ backup_vaults_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns list of all available backup vaults.

```sql
SELECT
name,
backupRegion,
backupRetentionPolicy,
backupVaultType,
backupsCryptoKeyVersion,
createTime,
description,
destinationBackupVault,
encryptionState,
kmsConfig,
labels,
sourceBackupVault,
sourceRegion,
state
FROM google.netapp.backup_vaults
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

Creates new backup vault

```sql
INSERT INTO google.netapp.backup_vaults (
data__backupRegion,
data__backupRetentionPolicy,
data__backupVaultType,
data__description,
data__kmsConfig,
data__labels,
data__name,
data__sourceRegion,
locations_id,
projectsId,
backup_vault_id
)
SELECT 
'{{ backupRegion }}',
'{{ backupRetentionPolicy }}',
'{{ backupVaultType }}',
'{{ description }}',
'{{ kmsConfig }}',
'{{ labels }}',
'{{ name }}',
'{{ sourceRegion }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ backup_vault_id }}'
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
- name: backup_vaults
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the backup_vaults resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the backup_vaults resource.
    - name: backupRegion
      value: "{{ backupRegion }}"
      description: |
        Optional. Region where the backups are stored. Format: \`projects/{project_id}/locations/{location}\`
    - name: backupRetentionPolicy
      description: |
        Optional. Backup retention policy defining the retention of backups.
      value:
        backupMinimumEnforcedRetentionDays: {{ backupMinimumEnforcedRetentionDays }}
        dailyBackupImmutable: {{ dailyBackupImmutable }}
        manualBackupImmutable: {{ manualBackupImmutable }}
        monthlyBackupImmutable: {{ monthlyBackupImmutable }}
        weeklyBackupImmutable: {{ weeklyBackupImmutable }}
    - name: backupVaultType
      value: "{{ backupVaultType }}"
      description: |
        Optional. Type of backup vault to be created. Default is IN_REGION.
      valid_values: ['BACKUP_VAULT_TYPE_UNSPECIFIED', 'IN_REGION', 'CROSS_REGION']
    - name: description
      value: "{{ description }}"
      description: |
        Description of the backup vault.
    - name: kmsConfig
      value: "{{ kmsConfig }}"
      description: |
        Optional. Specifies the Key Management System (KMS) configuration to be used for backup encryption. Format: \`projects/{project}/locations/{location}/kmsConfigs/{kms_config}\`
    - name: labels
      value: "{{ labels }}"
      description: |
        Resource labels to represent user provided metadata.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the backup vault. Format: \`projects/{project_id}/locations/{location}/backupVaults/{backup_vault_id}\`.
    - name: sourceRegion
      value: "{{ sourceRegion }}"
      description: |
        Optional. Region in which the backup vault is created. Format: \`projects/{project_id}/locations/{location}\`
    - name: backup_vault_id
      value: "{{ backup_vault_id }}"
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

Updates the settings of a specific backup vault.

```sql
UPDATE google.netapp.backup_vaults
SET 
data__backupRegion = '{{ backupRegion }}',
data__backupRetentionPolicy = '{{ backupRetentionPolicy }}',
data__backupVaultType = '{{ backupVaultType }}',
data__description = '{{ description }}',
data__kmsConfig = '{{ kmsConfig }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__sourceRegion = '{{ sourceRegion }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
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

Warning! This operation will permanently delete the backup vault.

```sql
DELETE FROM google.netapp.backup_vaults
WHERE locations_id = '{{ locations_id }}' --required
AND backup_vaults_id = '{{ backup_vaults_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
