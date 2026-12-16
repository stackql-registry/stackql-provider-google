--- 
title: workforce_pool_provider_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - workforce_pool_provider_keys
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workforce_pool_provider_keys resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workforce_pool_provider_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workforce_pool_provider_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.workforce_pool_provider_keys" /></td></tr>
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
    <td>Identifier. The resource name of the key. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool_id&#125;/providers/&#123;provider_id&#125;/keys/&#123;key_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time after which the key will be permanently deleted and cannot be recovered. Note that the key may get purged before this time if the total limit of keys per provider is exceeded.</td>
</tr>
<tr>
    <td><CopyableCode code="keyData" /></td>
    <td><code>object</code></td>
    <td>Immutable. Public half of the asymmetric key. (id: KeyData)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the key. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="use" /></td>
    <td><code>string</code></td>
    <td>Required. The purpose of the key. (KEY_USE_UNSPECIFIED, ENCRYPTION)</td>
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
    <td>Identifier. The resource name of the key. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool_id&#125;/providers/&#123;provider_id&#125;/keys/&#123;key_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time after which the key will be permanently deleted and cannot be recovered. Note that the key may get purged before this time if the total limit of keys per provider is exceeded.</td>
</tr>
<tr>
    <td><CopyableCode code="keyData" /></td>
    <td><code>object</code></td>
    <td>Immutable. Public half of the asymmetric key. (id: KeyData)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the key. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="use" /></td>
    <td><code>string</code></td>
    <td>Required. The purpose of the key. (KEY_USE_UNSPECIFIED, ENCRYPTION)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-keys_id"><code>keys_id</code></a></td>
    <td></td>
    <td>Gets a WorkforcePoolProviderKey.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists all non-deleted WorkforcePoolProviderKeys in a WorkforcePoolProvider. If `show_deleted` is set to `true`, then deleted keys are also listed.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-workforce_pool_provider_key_id"><code>workforce_pool_provider_key_id</code></a></td>
    <td>Creates a new WorkforcePoolProviderKey in a WorkforcePoolProvider.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-keys_id"><code>keys_id</code></a></td>
    <td></td>
    <td>Deletes a WorkforcePoolProviderKey. You can undelete a key for 30 days. After 30 days, deletion is permanent.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workforcePoolsId"><code>workforcePoolsId</code></a>, <a href="#parameter-providersId"><code>providersId</code></a>, <a href="#parameter-keysId"><code>keysId</code></a></td>
    <td></td>
    <td>Undeletes a WorkforcePoolProviderKey, as long as it was deleted fewer than 30 days ago.</td>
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
<tr id="parameter-keysId">
    <td><CopyableCode code="keysId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-keys_id">
    <td><CopyableCode code="keys_id" /></td>
    <td><code>string</code></td>
    <td> (wire: keysId)</td>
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
<tr id="parameter-providersId">
    <td><CopyableCode code="providersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-providers_id">
    <td><CopyableCode code="providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: providersId)</td>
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
<tr id="parameter-workforce_pool_provider_key_id">
    <td><CopyableCode code="workforce_pool_provider_key_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolProviderKeyId)</td>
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

Gets a WorkforcePoolProviderKey.

```sql
SELECT
name,
expireTime,
keyData,
state,
use
FROM google.iam.workforce_pool_provider_keys
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
AND keys_id = '{{ keys_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all non-deleted WorkforcePoolProviderKeys in a WorkforcePoolProvider. If `show_deleted` is set to `true`, then deleted keys are also listed.

```sql
SELECT
name,
expireTime,
keyData,
state,
use
FROM google.iam.workforce_pool_provider_keys
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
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

Creates a new WorkforcePoolProviderKey in a WorkforcePoolProvider.

```sql
INSERT INTO google.iam.workforce_pool_provider_keys (
data__keyData,
data__name,
data__use,
locations_id,
workforce_pools_id,
providers_id,
workforce_pool_provider_key_id
)
SELECT 
'{{ keyData }}',
'{{ name }}',
'{{ use }}',
'{{ locations_id }}',
'{{ workforce_pools_id }}',
'{{ providers_id }}',
'{{ workforce_pool_provider_key_id }}'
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
- name: workforce_pool_provider_keys
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workforce_pool_provider_keys resource.
    - name: workforce_pools_id
      value: "{{ workforce_pools_id }}"
      description: Required parameter for the workforce_pool_provider_keys resource.
    - name: providers_id
      value: "{{ providers_id }}"
      description: Required parameter for the workforce_pool_provider_keys resource.
    - name: keyData
      description: |
        Immutable. Public half of the asymmetric key.
      value:
        format: "{{ format }}"
        key: "{{ key }}"
        keySpec: "{{ keySpec }}"
        notAfterTime: "{{ notAfterTime }}"
        notBeforeTime: "{{ notBeforeTime }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the key. Format: \`locations/{location}/workforcePools/{workforce_pool_id}/providers/{provider_id}/keys/{key_id}\`
    - name: use
      value: "{{ use }}"
      description: |
        Required. The purpose of the key.
      valid_values: ['KEY_USE_UNSPECIFIED', 'ENCRYPTION']
    - name: workforce_pool_provider_key_id
      value: "{{ workforce_pool_provider_key_id }}"
`}</CodeBlock>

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

Deletes a WorkforcePoolProviderKey. You can undelete a key for 30 days. After 30 days, deletion is permanent.

```sql
DELETE FROM google.iam.workforce_pool_provider_keys
WHERE locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND keys_id = '{{ keys_id }}' --required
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

Undeletes a WorkforcePoolProviderKey, as long as it was deleted fewer than 30 days ago.

```sql
EXEC google.iam.workforce_pool_provider_keys.undelete 
@locationsId='{{ locationsId }}' --required, 
@workforcePoolsId='{{ workforcePoolsId }}' --required, 
@providersId='{{ providersId }}' --required, 
@keysId='{{ keysId }}' --required 
;
```
</TabItem>
</Tabs>
