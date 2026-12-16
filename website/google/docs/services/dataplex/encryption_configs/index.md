--- 
title: encryption_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - encryption_configs
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the encryption_configs resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>encryption_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="encryption_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.encryption_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_encryption_configs_get"
    values={[
        { label: 'organizations_locations_encryption_configs_get', value: 'organizations_locations_encryption_configs_get' },
        { label: 'organizations_locations_encryption_configs_list', value: 'organizations_locations_encryption_configs_list' }
    ]}
>
<TabItem value="organizations_locations_encryption_configs_get">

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
    <td>Identifier. The resource name of the EncryptionConfig. Format: organizations/&#123;organization&#125;/locations/&#123;location&#125;/encryptionConfigs/&#123;encryption_config&#125; Global location is not supported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Encryption configuration was created.</td>
</tr>
<tr>
    <td><CopyableCode code="enableMetastoreEncryption" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Represent the state of CMEK opt-in for metastore.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of encryption of the databases. (ENCRYPTION_STATE_UNSPECIFIED, ENCRYPTING, COMPLETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Etag of the EncryptionConfig. This is a strong etag.</td>
</tr>
<tr>
    <td><CopyableCode code="failureDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the failure if anything related to Cmek db fails. (id: GoogleCloudDataplexV1EncryptionConfigFailureDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>Optional. If a key is chosen, it means that the customer is using CMEK. If a key is not chosen, it means that the customer is using Google managed encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Encryption configuration was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_encryption_configs_list">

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
    <td>Identifier. The resource name of the EncryptionConfig. Format: organizations/&#123;organization&#125;/locations/&#123;location&#125;/encryptionConfigs/&#123;encryption_config&#125; Global location is not supported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Encryption configuration was created.</td>
</tr>
<tr>
    <td><CopyableCode code="enableMetastoreEncryption" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Represent the state of CMEK opt-in for metastore.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of encryption of the databases. (ENCRYPTION_STATE_UNSPECIFIED, ENCRYPTING, COMPLETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Etag of the EncryptionConfig. This is a strong etag.</td>
</tr>
<tr>
    <td><CopyableCode code="failureDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details of the failure if anything related to Cmek db fails. (id: GoogleCloudDataplexV1EncryptionConfigFailureDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>Optional. If a key is chosen, it means that the customer is using CMEK. If a key is not chosen, it means that the customer is using Google managed encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Encryption configuration was last updated.</td>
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
    <td><a href="#organizations_locations_encryption_configs_get"><CopyableCode code="organizations_locations_encryption_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-encryption_configs_id"><code>encryption_configs_id</code></a></td>
    <td></td>
    <td>Get an EncryptionConfig.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_encryption_configs_list"><CopyableCode code="organizations_locations_encryption_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List EncryptionConfigs.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_encryption_configs_create"><CopyableCode code="organizations_locations_encryption_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-encryption_config_id"><code>encryption_config_id</code></a></td>
    <td>Create an EncryptionConfig.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_encryption_configs_patch"><CopyableCode code="organizations_locations_encryption_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-encryption_configs_id"><code>encryption_configs_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update an EncryptionConfig.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_encryption_configs_delete"><CopyableCode code="organizations_locations_encryption_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-encryption_configs_id"><code>encryption_configs_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Delete an EncryptionConfig.</td>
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
<tr id="parameter-encryption_configs_id">
    <td><CopyableCode code="encryption_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: encryptionConfigsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-encryption_config_id">
    <td><CopyableCode code="encryption_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: encryptionConfigId)</td>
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
    defaultValue="organizations_locations_encryption_configs_get"
    values={[
        { label: 'organizations_locations_encryption_configs_get', value: 'organizations_locations_encryption_configs_get' },
        { label: 'organizations_locations_encryption_configs_list', value: 'organizations_locations_encryption_configs_list' }
    ]}
>
<TabItem value="organizations_locations_encryption_configs_get">

Get an EncryptionConfig.

```sql
SELECT
name,
createTime,
enableMetastoreEncryption,
encryptionState,
etag,
failureDetails,
key,
updateTime
FROM google.dataplex.encryption_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND encryption_configs_id = '{{ encryption_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_encryption_configs_list">

List EncryptionConfigs.

```sql
SELECT
name,
createTime,
enableMetastoreEncryption,
encryptionState,
etag,
failureDetails,
key,
updateTime
FROM google.dataplex.encryption_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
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
    defaultValue="organizations_locations_encryption_configs_create"
    values={[
        { label: 'organizations_locations_encryption_configs_create', value: 'organizations_locations_encryption_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_encryption_configs_create">

Create an EncryptionConfig.

```sql
INSERT INTO google.dataplex.encryption_configs (
data__enableMetastoreEncryption,
data__etag,
data__key,
data__name,
organizations_id,
locations_id,
encryption_config_id
)
SELECT 
{{ enableMetastoreEncryption }},
'{{ etag }}',
'{{ key }}',
'{{ name }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ encryption_config_id }}'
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
- name: encryption_configs
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the encryption_configs resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the encryption_configs resource.
    - name: enableMetastoreEncryption
      value: {{ enableMetastoreEncryption }}
      description: |
        Optional. Represent the state of CMEK opt-in for metastore.
    - name: etag
      value: "{{ etag }}"
      description: |
        Etag of the EncryptionConfig. This is a strong etag.
    - name: key
      value: "{{ key }}"
      description: |
        Optional. If a key is chosen, it means that the customer is using CMEK. If a key is not chosen, it means that the customer is using Google managed encryption.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the EncryptionConfig. Format: organizations/{organization}/locations/{location}/encryptionConfigs/{encryption_config} Global location is not supported.
    - name: encryption_config_id
      value: "{{ encryption_config_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_encryption_configs_patch"
    values={[
        { label: 'organizations_locations_encryption_configs_patch', value: 'organizations_locations_encryption_configs_patch' }
    ]}
>
<TabItem value="organizations_locations_encryption_configs_patch">

Update an EncryptionConfig.

```sql
UPDATE google.dataplex.encryption_configs
SET 
data__enableMetastoreEncryption = {{ enableMetastoreEncryption }},
data__etag = '{{ etag }}',
data__key = '{{ key }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND encryption_configs_id = '{{ encryption_configs_id }}' --required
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
    defaultValue="organizations_locations_encryption_configs_delete"
    values={[
        { label: 'organizations_locations_encryption_configs_delete', value: 'organizations_locations_encryption_configs_delete' }
    ]}
>
<TabItem value="organizations_locations_encryption_configs_delete">

Delete an EncryptionConfig.

```sql
DELETE FROM google.dataplex.encryption_configs
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND encryption_configs_id = '{{ encryption_configs_id }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
