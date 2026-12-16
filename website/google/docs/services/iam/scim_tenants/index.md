--- 
title: scim_tenants
hide_title: false
hide_table_of_contents: false
keywords:
  - scim_tenants
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the scim_tenants resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>scim_tenants</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="scim_tenants" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.scim_tenants" /></td></tr>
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
    <td>Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Tenant. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/providers/ &#123;workforce_pool_provider&#125;/scimTenants/&#123;scim_tenant&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="baseUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. Represents the base URI as defined in [RFC 7644, Section 1.3](https://datatracker.ietf.org/doc/html/rfc7644#section-1.3). Clients must use this as the root address for managing resources under the tenant. Format: https://iamscim.googleapis.com/&#123;version&#125;/&#123;tenant_id&#125;/</td>
</tr>
<tr>
    <td><CopyableCode code="claimMapping" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Gemini Enterprise and Looker only. Maps SCIM attributes to Google attributes. This mapping is used to associate the attributes synced via SCIM with the Google Cloud attributes used in IAM policies for Workforce Identity Federation. SCIM-managed user and group attributes are mapped to `google.subject` and `google.group` respectively. Each key must be a string specifying the Google Cloud IAM attribute to map to. The supported keys are as follows: * `google.subject`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * `google.group`: Group the authenticating user belongs to. You can grant group access to resources using an IAM `principalSet` binding; access applies to all members of the group. Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) expression that maps SCIM user or group attribute to the normalized attribute specified by the corresponding map key. Example: To map the SCIM user's `externalId` to `google.subject` and the SCIM group's `externalId` to `google.group`: ``` &#123; "google.subject": "user.externalId", "google.group": "group.externalId" &#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The description of the SCIM tenant. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The display name of the SCIM tenant. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The timestamp that represents the time when the SCIM tenant is purged.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgent" /></td>
    <td><code>string</code></td>
    <td>Output only. Service Agent created by SCIM Tenant API. SCIM tokens created under this tenant will be attached to this service agent.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The state of the tenant. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td>Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Tenant. Format: `locations/&#123;location&#125;/workforcePools/&#123;workforce_pool&#125;/providers/ &#123;workforce_pool_provider&#125;/scimTenants/&#123;scim_tenant&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="baseUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. Represents the base URI as defined in [RFC 7644, Section 1.3](https://datatracker.ietf.org/doc/html/rfc7644#section-1.3). Clients must use this as the root address for managing resources under the tenant. Format: https://iamscim.googleapis.com/&#123;version&#125;/&#123;tenant_id&#125;/</td>
</tr>
<tr>
    <td><CopyableCode code="claimMapping" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Gemini Enterprise and Looker only. Maps SCIM attributes to Google attributes. This mapping is used to associate the attributes synced via SCIM with the Google Cloud attributes used in IAM policies for Workforce Identity Federation. SCIM-managed user and group attributes are mapped to `google.subject` and `google.group` respectively. Each key must be a string specifying the Google Cloud IAM attribute to map to. The supported keys are as follows: * `google.subject`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * `google.group`: Group the authenticating user belongs to. You can grant group access to resources using an IAM `principalSet` binding; access applies to all members of the group. Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) expression that maps SCIM user or group attribute to the normalized attribute specified by the corresponding map key. Example: To map the SCIM user's `externalId` to `google.subject` and the SCIM group's `externalId` to `google.group`: ``` &#123; "google.subject": "user.externalId", "google.group": "group.externalId" &#125; ```</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The description of the SCIM tenant. Cannot exceed 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Gemini Enterprise and Looker only. The display name of the SCIM tenant. Cannot exceed 32 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The timestamp that represents the time when the SCIM tenant is purged.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgent" /></td>
    <td><code>string</code></td>
    <td>Output only. Service Agent created by SCIM Tenant API. SCIM tokens created under this tenant will be attached to this service agent.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Gemini Enterprise and Looker only. The state of the tenant. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a></td>
    <td></td>
    <td>Gemini Enterprise and Looker only. Gets an individual WorkforcePoolProviderScimTenant.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Gemini Enterprise and Looker only. Lists all non-deleted WorkforcePoolProviderScimTenants in a WorkforcePoolProvider. If `show_deleted` is set to `true`, then deleted SCIM tenants are also listed.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-workforce_pool_provider_scim_tenant_id"><code>workforce_pool_provider_scim_tenant_id</code></a></td>
    <td>Gemini Enterprise and Looker only. Creates a new WorkforcePoolProviderScimTenant in a WorkforcePoolProvider. You cannot reuse the name of a deleted SCIM tenant until 30 days after deletion.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Gemini Enterprise and Looker only. Updates an existing WorkforcePoolProviderScimTenant.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a>, <a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-scim_tenants_id"><code>scim_tenants_id</code></a></td>
    <td><a href="#parameter-hard_delete"><code>hard_delete</code></a></td>
    <td>Gemini Enterprise and Looker only. Deletes a WorkforcePoolProviderScimTenant. You can undelete a SCIM tenant for 30 days. After 30 days, deletion is permanent. You cannot update deleted SCIM tenants. However, you can view and list them.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workforcePoolsId"><code>workforcePoolsId</code></a>, <a href="#parameter-providersId"><code>providersId</code></a>, <a href="#parameter-scimTenantsId"><code>scimTenantsId</code></a></td>
    <td></td>
    <td>Gemini Enterprise and Looker only. Undeletes a WorkforcePoolProviderScimTenant, that was deleted fewer than 30 days ago.</td>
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
<tr id="parameter-scimTenantsId">
    <td><CopyableCode code="scimTenantsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-scim_tenants_id">
    <td><CopyableCode code="scim_tenants_id" /></td>
    <td><code>string</code></td>
    <td> (wire: scimTenantsId)</td>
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
<tr id="parameter-hard_delete">
    <td><CopyableCode code="hard_delete" /></td>
    <td><code>boolean</code></td>
    <td> (wire: hardDelete)</td>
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
<tr id="parameter-workforce_pool_provider_scim_tenant_id">
    <td><CopyableCode code="workforce_pool_provider_scim_tenant_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolProviderScimTenantId)</td>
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

Gemini Enterprise and Looker only. Gets an individual WorkforcePoolProviderScimTenant.

```sql
SELECT
name,
baseUri,
claimMapping,
description,
displayName,
purgeTime,
serviceAgent,
state
FROM google.iam.scim_tenants
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
AND providers_id = '{{ providers_id }}' -- required
AND scim_tenants_id = '{{ scim_tenants_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Gemini Enterprise and Looker only. Lists all non-deleted WorkforcePoolProviderScimTenants in a WorkforcePoolProvider. If `show_deleted` is set to `true`, then deleted SCIM tenants are also listed.

```sql
SELECT
name,
baseUri,
claimMapping,
description,
displayName,
purgeTime,
serviceAgent,
state
FROM google.iam.scim_tenants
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

Gemini Enterprise and Looker only. Creates a new WorkforcePoolProviderScimTenant in a WorkforcePoolProvider. You cannot reuse the name of a deleted SCIM tenant until 30 days after deletion.

```sql
INSERT INTO google.iam.scim_tenants (
data__claimMapping,
data__description,
data__displayName,
data__name,
locations_id,
workforce_pools_id,
providers_id,
workforce_pool_provider_scim_tenant_id
)
SELECT 
'{{ claimMapping }}',
'{{ description }}',
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ workforce_pools_id }}',
'{{ providers_id }}',
'{{ workforce_pool_provider_scim_tenant_id }}'
RETURNING
name,
baseUri,
claimMapping,
description,
displayName,
purgeTime,
serviceAgent,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: scim_tenants
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the scim_tenants resource.
    - name: workforce_pools_id
      value: "{{ workforce_pools_id }}"
      description: Required parameter for the scim_tenants resource.
    - name: providers_id
      value: "{{ providers_id }}"
      description: Required parameter for the scim_tenants resource.
    - name: claimMapping
      value: "{{ claimMapping }}"
      description: |
        Required. Immutable. Gemini Enterprise and Looker only. Maps SCIM attributes to Google attributes. This mapping is used to associate the attributes synced via SCIM with the Google Cloud attributes used in IAM policies for Workforce Identity Federation. SCIM-managed user and group attributes are mapped to \`google.subject\` and \`google.group\` respectively. Each key must be a string specifying the Google Cloud IAM attribute to map to. The supported keys are as follows: * \`google.subject\`: The principal IAM is authenticating. You can reference this value in IAM bindings. This is also the subject that appears in Cloud Logging logs. This is a required field and the mapped subject cannot exceed 127 bytes. * \`google.group\`: Group the authenticating user belongs to. You can grant group access to resources using an IAM \`principalSet\` binding; access applies to all members of the group. Each value must be a [Common Expression Language] (https://opensource.google/projects/cel) expression that maps SCIM user or group attribute to the normalized attribute specified by the corresponding map key. Example: To map the SCIM user's \`externalId\` to \`google.subject\` and the SCIM group's \`externalId\` to \`google.group\`: \`\`\` { "google.subject": "user.externalId", "google.group": "group.externalId" } \`\`\`
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Gemini Enterprise and Looker only. The description of the SCIM tenant. Cannot exceed 256 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Gemini Enterprise and Looker only. The display name of the SCIM tenant. Cannot exceed 32 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Gemini Enterprise and Looker only. The resource name of the SCIM Tenant. Format: \`locations/{location}/workforcePools/{workforce_pool}/providers/ {workforce_pool_provider}/scimTenants/{scim_tenant}\`
    - name: workforce_pool_provider_scim_tenant_id
      value: "{{ workforce_pool_provider_scim_tenant_id }}"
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

Gemini Enterprise and Looker only. Updates an existing WorkforcePoolProviderScimTenant.

```sql
UPDATE google.iam.scim_tenants
SET 
data__claimMapping = '{{ claimMapping }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND scim_tenants_id = '{{ scim_tenants_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
baseUri,
claimMapping,
description,
displayName,
purgeTime,
serviceAgent,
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

Gemini Enterprise and Looker only. Deletes a WorkforcePoolProviderScimTenant. You can undelete a SCIM tenant for 30 days. After 30 days, deletion is permanent. You cannot update deleted SCIM tenants. However, you can view and list them.

```sql
DELETE FROM google.iam.scim_tenants
WHERE locations_id = '{{ locations_id }}' --required
AND workforce_pools_id = '{{ workforce_pools_id }}' --required
AND providers_id = '{{ providers_id }}' --required
AND scim_tenants_id = '{{ scim_tenants_id }}' --required
AND hard_delete = '{{ hard_delete }}'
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

Gemini Enterprise and Looker only. Undeletes a WorkforcePoolProviderScimTenant, that was deleted fewer than 30 days ago.

```sql
EXEC google.iam.scim_tenants.undelete 
@locationsId='{{ locationsId }}' --required, 
@workforcePoolsId='{{ workforcePoolsId }}' --required, 
@providersId='{{ providersId }}' --required, 
@scimTenantsId='{{ scimTenantsId }}' --required 
;
```
</TabItem>
</Tabs>
