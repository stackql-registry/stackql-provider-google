--- 
title: exascale_db_storage_vaults
hide_title: false
hide_table_of_contents: false
keywords:
  - exascale_db_storage_vaults
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the exascale_db_storage_vaults resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>exascale_db_storage_vaults</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="exascale_db_storage_vaults" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.exascale_db_storage_vaults" /></td></tr>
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
    <td>Identifier. The resource name of the ExascaleDbStorageVault. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time when the ExascaleDbStorageVault was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The display name for the ExascaleDbStorageVault. The name does not have to be unique within your project. The name must be 1-255 characters long and can only contain alphanumeric characters.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the subscription entitlement associated with the ExascaleDbStorageVault.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Exadata Infrastructure resource on which ExascaleDbStorageVault resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle ExascaleDbStorageVault is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels or tags associated with the ExascaleDbStorageVault.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The properties of the ExascaleDbStorageVault. (id: ExascaleDbStorageVaultProperties)</td>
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
    <td>Identifier. The resource name of the ExascaleDbStorageVault. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/exascaleDbStorageVaults/&#123;exascale_db_storage_vault&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time when the ExascaleDbStorageVault was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The display name for the ExascaleDbStorageVault. The name does not have to be unique within your project. The name must be 1-255 characters long and can only contain alphanumeric characters.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the subscription entitlement associated with the ExascaleDbStorageVault.</td>
</tr>
<tr>
    <td><CopyableCode code="exadataInfrastructure" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The Exadata Infrastructure resource on which ExascaleDbStorageVault resource is created, in the following format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastuctures/&#123;cloud_extradata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle ExascaleDbStorageVault is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels or tags associated with the ExascaleDbStorageVault.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The properties of the ExascaleDbStorageVault. (id: ExascaleDbStorageVaultProperties)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-exascale_db_storage_vaults_id"><code>exascale_db_storage_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ExascaleDB Storage Vault.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the ExascaleDB Storage Vaults for the given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-exascale_db_storage_vault_id"><code>exascale_db_storage_vault_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new ExascaleDB Storage Vault resource.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-exascale_db_storage_vaults_id"><code>exascale_db_storage_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `labels` of a single ExascaleDbStorageVault.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-exascale_db_storage_vaults_id"><code>exascale_db_storage_vaults_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ExascaleDB Storage Vault.</td>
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
<tr id="parameter-exascale_db_storage_vaults_id">
    <td><CopyableCode code="exascale_db_storage_vaults_id" /></td>
    <td><code>string</code></td>
    <td> (wire: exascaleDbStorageVaultsId)</td>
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
<tr id="parameter-exascale_db_storage_vault_id">
    <td><CopyableCode code="exascale_db_storage_vault_id" /></td>
    <td><code>string</code></td>
    <td> (wire: exascaleDbStorageVaultId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a single ExascaleDB Storage Vault.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
exadataInfrastructure,
gcpOracleZone,
labels,
properties
FROM google.oracledatabase.exascale_db_storage_vaults
WHERE locations_id = '{{ locations_id }}' -- required
AND exascale_db_storage_vaults_id = '{{ exascale_db_storage_vaults_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the ExascaleDB Storage Vaults for the given project and location.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
exadataInfrastructure,
gcpOracleZone,
labels,
properties
FROM google.oracledatabase.exascale_db_storage_vaults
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

Creates a new ExascaleDB Storage Vault resource.

```sql
INSERT INTO google.oracledatabase.exascale_db_storage_vaults (
data__displayName,
data__exadataInfrastructure,
data__gcpOracleZone,
data__labels,
data__name,
data__properties,
locations_id,
projectsId,
exascale_db_storage_vault_id,
request_id
)
SELECT 
'{{ displayName }}',
'{{ exadataInfrastructure }}',
'{{ gcpOracleZone }}',
'{{ labels }}',
'{{ name }}',
'{{ properties }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ exascale_db_storage_vault_id }}',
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
- name: exascale_db_storage_vaults
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the exascale_db_storage_vaults resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the exascale_db_storage_vaults resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Immutable. The display name for the ExascaleDbStorageVault. The name does not have to be unique within your project. The name must be 1-255 characters long and can only contain alphanumeric characters.
    - name: exadataInfrastructure
      value: "{{ exadataInfrastructure }}"
      description: |
        Optional. Immutable. The Exadata Infrastructure resource on which ExascaleDbStorageVault resource is created, in the following format: projects/{project}/locations/{region}/cloudExadataInfrastuctures/{cloud_extradata_infrastructure}
    - name: gcpOracleZone
      value: "{{ gcpOracleZone }}"
      description: |
        Optional. Immutable. The GCP Oracle zone where Oracle ExascaleDbStorageVault is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels or tags associated with the ExascaleDbStorageVault.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the ExascaleDbStorageVault. Format: projects/{project}/locations/{location}/exascaleDbStorageVaults/{exascale_db_storage_vault}
    - name: properties
      description: |
        Required. Immutable. The properties of the ExascaleDbStorageVault.
      value:
        additionalFlashCachePercent: {{ additionalFlashCachePercent }}
        attachedShapeAttributes:
          - "{{ attachedShapeAttributes }}"
        availableShapeAttributes:
          - "{{ availableShapeAttributes }}"
        description: "{{ description }}"
        exascaleDbStorageDetails:
          availableSizeGbs: {{ availableSizeGbs }}
          totalSizeGbs: {{ totalSizeGbs }}
        ociUri: "{{ ociUri }}"
        ocid: "{{ ocid }}"
        state: "{{ state }}"
        timeZone:
          id: "{{ id }}"
          version: "{{ version }}"
        vmClusterCount: {{ vmClusterCount }}
        vmClusterIds:
          - "{{ vmClusterIds }}"
    - name: exascale_db_storage_vault_id
      value: "{{ exascale_db_storage_vault_id }}"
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

Updates the `labels` of a single ExascaleDbStorageVault.

```sql
UPDATE google.oracledatabase.exascale_db_storage_vaults
SET 
data__displayName = '{{ displayName }}',
data__exadataInfrastructure = '{{ exadataInfrastructure }}',
data__gcpOracleZone = '{{ gcpOracleZone }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__properties = '{{ properties }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND exascale_db_storage_vaults_id = '{{ exascale_db_storage_vaults_id }}' --required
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

Deletes a single ExascaleDB Storage Vault.

```sql
DELETE FROM google.oracledatabase.exascale_db_storage_vaults
WHERE locations_id = '{{ locations_id }}' --required
AND exascale_db_storage_vaults_id = '{{ exascale_db_storage_vaults_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
