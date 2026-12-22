--- 
title: tokens
hide_title: false
hide_table_of_contents: false
keywords:
  - tokens
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the tokens resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>tokens</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="tokens" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.tokens" /></td></tr>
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
    <td>Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Token. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/providers/ &#123;workforce_pool_provider&#125;/scimTenants/&#123;scim_tenant&#125;/tokens/&#123;token&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The display name of the SCIM token. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="securityToken" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The token string. Provide this to the IdP for authentication. Will be set only during creation.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The state of the token. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td>Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Token. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/providers/ &#123;workforce_pool_provider&#125;/scimTenants/&#123;scim_tenant&#125;/tokens/&#123;token&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The display name of the SCIM token. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="securityToken" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The token string. Provide this to the IdP for authentication. Will be set only during creation.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The state of the token. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a>, <a href="#parameter-tokens_id"><code>tokens_id</code></a></td>
    <td></td>
    <td>Gemini Enterprise and Looker only. Gets an individual WorkforcePoolProviderScimToken.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Gemini Enterprise and Looker only. Lists all non-deleted WorkforcePoolProviderScimTokenss in a WorkforcePoolProviderScimTenant. If `show_deleted` is set to `true`, then deleted SCIM tokens are also listed.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a></td>
    <td><a href="#parameter-workforce_pool_provider_scim_token_id"><code>workforce_pool_provider_scim_token_id</code></a></td>
    <td>Gemini Enterprise and Looker only. Creates a new WorkforcePoolProviderScimToken in a WorkforcePoolProviderScimTenant. You cannot reuse the name of a deleted SCIM token until 30 days after deletion.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a>, <a href="#parameter-tokens_id"><code>tokens_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Gemini Enterprise and Looker only. Updates an existing WorkforcePoolProviderScimToken.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a>, <a href="#parameter-tokens_id"><code>tokens_id</code></a></td>
    <td></td>
    <td>Gemini Enterprise and Looker only. Deletes a WorkforcePoolProviderScimToken. You can undelete a SCIM token for 30 days. After 30 days, the SCIM token is permanently deleted. You cannot update deleted SCIM tokens, however, you can view and list them.</td>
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
<tr id="parameter-providers_id">
    <td><CopyableCode code="providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: providersId)</td>
</tr>
<tr id="parameter-scim_tenants_id">
    <td><CopyableCode code="scim_tenants_id" /></td>
    <td><code>string</code></td>
    <td> (wire: scimTenantsId)</td>
</tr>
<tr id="parameter-tokens_id">
    <td><CopyableCode code="tokens_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tokensId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-workforce_pool_provider_scim_token_id">
    <td><CopyableCode code="workforce_pool_provider_scim_token_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolProviderScimTokenId)</td>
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

Gemini Enterprise and Looker only. Gets an individual WorkforcePoolProviderScimToken.

```sql
SELECT
name,
displayName,
securityToken,
state
FROM google.iam.tokens
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
AND scim_tenants_id = '{{ scim_tenants_id }}' -- required
AND tokens_id = '{{ tokens_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Gemini Enterprise and Looker only. Lists all non-deleted WorkforcePoolProviderScimTokenss in a WorkforcePoolProviderScimTenant. If `show_deleted` is set to `true`, then deleted SCIM tokens are also listed.

```sql
SELECT
name,
displayName,
securityToken,
state
FROM google.iam.tokens
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
AND scim_tenants_id = '{{ scim_tenants_id }}' -- required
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

Gemini Enterprise and Looker only. Creates a new WorkforcePoolProviderScimToken in a WorkforcePoolProviderScimTenant. You cannot reuse the name of a deleted SCIM token until 30 days after deletion.

```sql
INSERT INTO google.iam.tokens (
data__displayName,
data__name,
locations_id,
workforce_pools_id,
providers_id,
scim_tenants_id,
workforce_pool_provider_scim_token_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ workforce_pools_id }}',
'{{ providers_id }}',
'{{ scim_tenants_id }}',
'{{ workforce_pool_provider_scim_token_id }}'
RETURNING
name,
displayName,
securityToken,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: tokens
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the tokens resource.
    - name: workforce_pools_id
      value: "{{ workforce_pools_id }}"
      description: Required parameter for the tokens resource.
    - name: providers_id
      value: "{{ providers_id }}"
      description: Required parameter for the tokens resource.
    - name: scim_tenants_id
      value: "{{ scim_tenants_id }}"
      description: Required parameter for the tokens resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Gemini Enterprise and Looker only. The display name of the SCIM token. Cannot exceed 32 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Token. Format: \`locations/{location}/workforcePools/{workforce_pool}/providers/ {workforce_pool_provider}/scimTenants/{scim_tenant}/tokens/{token}\`
    - name: workforce_pool_provider_scim_token_id
      value: "{{ workforce_pool_provider_scim_token_id }}"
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

Gemini Enterprise and Looker only. Updates an existing WorkforcePoolProviderScimToken.

```sql
UPDATE google.iam.tokens
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND scim_tenants_id = '{{ scim_tenants_id }}' --required
AND tokens_id = '{{ tokens_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
displayName,
securityToken,
state;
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

Gemini Enterprise and Looker only. Deletes a WorkforcePoolProviderScimToken. You can undelete a SCIM token for 30 days. After 30 days, the SCIM token is permanently deleted. You cannot update deleted SCIM tokens, however, you can view and list them.

```sql
DELETE FROM google.iam.tokens
WHERE locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND scim_tenants_id = '{{ scim_tenants_id }}' --required
AND tokens_id = '{{ tokens_id }}' --required
;
```
</TabItem>
</Tabs>
