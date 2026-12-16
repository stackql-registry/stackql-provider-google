--- 
title: proposals
hide_title: false
hide_table_of_contents: false
keywords:
  - proposals
  - cloudkms
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the proposals resource in the google cloudkms service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>proposals</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="proposals" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudkms.proposals" /></td></tr>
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
    <td>Identifier. The resource name for this SingleTenantHsmInstance in the format `projects/*/locations/*/singleTenantHsmInstances/*/proposals/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="addQuorumMember" /></td>
    <td><code>object</code></td>
    <td>Add a quorum member to the SingleTenantHsmInstance. This will increase the total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: AddQuorumMember)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstanceProposal was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Delete the SingleTenantHsmInstance. Deleting a SingleTenantHsmInstance will make all CryptoKeys attached to the SingleTenantHsmInstance unusable. The SingleTenantHsmInstance must be in the DISABLED or PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation. (id: DeleteSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstanceProposal was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Disable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: DisableSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="enableSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Enable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the DISABLED state to perform this operation. (id: EnableSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the SingleTenantHsmInstanceProposal will expire if not approved and executed.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>string</code></td>
    <td>Output only. The root cause of the most recent failure. Only present if state is FAILED.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the soft-deleted SingleTenantHsmInstanceProposal will be permanently purged. This field is only populated when the state is DELETED and will be set a time after expiration of the proposal, i.e. &gt;= expire_time or (create_time + ttl).</td>
</tr>
<tr>
    <td><CopyableCode code="quorumParameters" /></td>
    <td><code>object</code></td>
    <td>Output only. The quorum approval parameters for the SingleTenantHsmInstanceProposal. (id: QuorumParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="refreshSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Refreshes the SingleTenantHsmInstance. This operation must be performed periodically to keep the SingleTenantHsmInstance active. This operation must be performed before unrefreshed_duration_until_disable has passed. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: RefreshSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="registerTwoFactorAuthKeys" /></td>
    <td><code>object</code></td>
    <td>Register 2FA keys for the SingleTenantHsmInstance. This operation requires all N Challenges to be signed by 2FA keys. The SingleTenantHsmInstance must be in the PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation. (id: RegisterTwoFactorAuthKeys)</td>
</tr>
<tr>
    <td><CopyableCode code="removeQuorumMember" /></td>
    <td><code>object</code></td>
    <td>Remove a quorum member from the SingleTenantHsmInstance. This will reduce total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: RemoveQuorumMember)</td>
</tr>
<tr>
    <td><CopyableCode code="requiredActionQuorumParameters" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameters for an approval of a SingleTenantHsmInstanceProposal that has both required challenges and a quorum. (id: RequiredActionQuorumParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the SingleTenantHsmInstanceProposal. (STATE_UNSPECIFIED, CREATING, PENDING, APPROVED, RUNNING, SUCCEEDED, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for the SingleTenantHsmInstanceProposal. Proposals will expire after this duration.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeKeyTrust" /></td>
    <td><code>object</code></td>
    <td>Promotes a key with the AES_WRAPPING purpose to a trusted wrapping key. The key must be in the ACTIVE state to perform this operation. (id: UpgradeKeyTrust)</td>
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
    <td>Identifier. The resource name for this SingleTenantHsmInstance in the format `projects/*/locations/*/singleTenantHsmInstances/*/proposals/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="addQuorumMember" /></td>
    <td><code>object</code></td>
    <td>Add a quorum member to the SingleTenantHsmInstance. This will increase the total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: AddQuorumMember)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstanceProposal was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Delete the SingleTenantHsmInstance. Deleting a SingleTenantHsmInstance will make all CryptoKeys attached to the SingleTenantHsmInstance unusable. The SingleTenantHsmInstance must be in the DISABLED or PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation. (id: DeleteSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstanceProposal was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Disable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: DisableSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="enableSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Enable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the DISABLED state to perform this operation. (id: EnableSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the SingleTenantHsmInstanceProposal will expire if not approved and executed.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>string</code></td>
    <td>Output only. The root cause of the most recent failure. Only present if state is FAILED.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the soft-deleted SingleTenantHsmInstanceProposal will be permanently purged. This field is only populated when the state is DELETED and will be set a time after expiration of the proposal, i.e. &gt;= expire_time or (create_time + ttl).</td>
</tr>
<tr>
    <td><CopyableCode code="quorumParameters" /></td>
    <td><code>object</code></td>
    <td>Output only. The quorum approval parameters for the SingleTenantHsmInstanceProposal. (id: QuorumParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="refreshSingleTenantHsmInstance" /></td>
    <td><code>object</code></td>
    <td>Refreshes the SingleTenantHsmInstance. This operation must be performed periodically to keep the SingleTenantHsmInstance active. This operation must be performed before unrefreshed_duration_until_disable has passed. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: RefreshSingleTenantHsmInstance)</td>
</tr>
<tr>
    <td><CopyableCode code="registerTwoFactorAuthKeys" /></td>
    <td><code>object</code></td>
    <td>Register 2FA keys for the SingleTenantHsmInstance. This operation requires all N Challenges to be signed by 2FA keys. The SingleTenantHsmInstance must be in the PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation. (id: RegisterTwoFactorAuthKeys)</td>
</tr>
<tr>
    <td><CopyableCode code="removeQuorumMember" /></td>
    <td><code>object</code></td>
    <td>Remove a quorum member from the SingleTenantHsmInstance. This will reduce total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation. (id: RemoveQuorumMember)</td>
</tr>
<tr>
    <td><CopyableCode code="requiredActionQuorumParameters" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameters for an approval of a SingleTenantHsmInstanceProposal that has both required challenges and a quorum. (id: RequiredActionQuorumParameters)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the SingleTenantHsmInstanceProposal. (STATE_UNSPECIFIED, CREATING, PENDING, APPROVED, RUNNING, SUCCEEDED, FAILED, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="ttl" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Input only. The TTL for the SingleTenantHsmInstanceProposal. Proposals will expire after this duration.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeKeyTrust" /></td>
    <td><code>object</code></td>
    <td>Promotes a key with the AES_WRAPPING purpose to a trusted wrapping key. The key must be in the ACTIVE state to perform this operation. (id: UpgradeKeyTrust)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-single_tenant_hsm_instances_id"><code>single_tenant_hsm_instances_id</code></a>, <a href="#parameter-proposals_id"><code>proposals_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns metadata for a given SingleTenantHsmInstanceProposal.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-single_tenant_hsm_instances_id"><code>single_tenant_hsm_instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists SingleTenantHsmInstanceProposals.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-single_tenant_hsm_instances_id"><code>single_tenant_hsm_instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-single_tenant_hsm_instance_proposal_id"><code>single_tenant_hsm_instance_proposal_id</code></a></td>
    <td>Creates a new SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-single_tenant_hsm_instances_id"><code>single_tenant_hsm_instances_id</code></a>, <a href="#parameter-proposals_id"><code>proposals_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a SingleTenantHsmInstanceProposal.</td>
</tr>
<tr>
    <td><a href="#approve"><CopyableCode code="approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-singleTenantHsmInstancesId"><code>singleTenantHsmInstancesId</code></a>, <a href="#parameter-proposalsId"><code>proposalsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Approves a SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance. The proposal must be in the PENDING state.</td>
</tr>
<tr>
    <td><a href="#execute"><CopyableCode code="execute" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-singleTenantHsmInstancesId"><code>singleTenantHsmInstancesId</code></a>, <a href="#parameter-proposalsId"><code>proposalsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Executes a SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance. The proposal must be in the APPROVED state.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-proposalsId">
    <td><CopyableCode code="proposalsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-proposals_id">
    <td><CopyableCode code="proposals_id" /></td>
    <td><code>string</code></td>
    <td> (wire: proposalsId)</td>
</tr>
<tr id="parameter-singleTenantHsmInstancesId">
    <td><CopyableCode code="singleTenantHsmInstancesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-single_tenant_hsm_instances_id">
    <td><CopyableCode code="single_tenant_hsm_instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: singleTenantHsmInstancesId)</td>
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
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
</tr>
<tr id="parameter-single_tenant_hsm_instance_proposal_id">
    <td><CopyableCode code="single_tenant_hsm_instance_proposal_id" /></td>
    <td><code>string</code></td>
    <td> (wire: singleTenantHsmInstanceProposalId)</td>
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

Returns metadata for a given SingleTenantHsmInstanceProposal.

```sql
SELECT
name,
addQuorumMember,
createTime,
deleteSingleTenantHsmInstance,
deleteTime,
disableSingleTenantHsmInstance,
enableSingleTenantHsmInstance,
expireTime,
failureReason,
purgeTime,
quorumParameters,
refreshSingleTenantHsmInstance,
registerTwoFactorAuthKeys,
removeQuorumMember,
requiredActionQuorumParameters,
state,
ttl,
upgradeKeyTrust
FROM google.cloudkms.proposals
WHERE locations_id = '{{ locations_id }}' -- required
AND single_tenant_hsm_instances_id = '{{ single_tenant_hsm_instances_id }}' -- required
AND proposals_id = '{{ proposals_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists SingleTenantHsmInstanceProposals.

```sql
SELECT
name,
addQuorumMember,
createTime,
deleteSingleTenantHsmInstance,
deleteTime,
disableSingleTenantHsmInstance,
enableSingleTenantHsmInstance,
expireTime,
failureReason,
purgeTime,
quorumParameters,
refreshSingleTenantHsmInstance,
registerTwoFactorAuthKeys,
removeQuorumMember,
requiredActionQuorumParameters,
state,
ttl,
upgradeKeyTrust
FROM google.cloudkms.proposals
WHERE locations_id = '{{ locations_id }}' -- required
AND single_tenant_hsm_instances_id = '{{ single_tenant_hsm_instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Creates a new SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance.

```sql
INSERT INTO google.cloudkms.proposals (
data__addQuorumMember,
data__deleteSingleTenantHsmInstance,
data__disableSingleTenantHsmInstance,
data__enableSingleTenantHsmInstance,
data__expireTime,
data__name,
data__refreshSingleTenantHsmInstance,
data__registerTwoFactorAuthKeys,
data__removeQuorumMember,
data__ttl,
data__upgradeKeyTrust,
locations_id,
single_tenant_hsm_instances_id,
projectsId,
single_tenant_hsm_instance_proposal_id
)
SELECT 
'{{ addQuorumMember }}',
'{{ deleteSingleTenantHsmInstance }}',
'{{ disableSingleTenantHsmInstance }}',
'{{ enableSingleTenantHsmInstance }}',
'{{ expireTime }}',
'{{ name }}',
'{{ refreshSingleTenantHsmInstance }}',
'{{ registerTwoFactorAuthKeys }}',
'{{ removeQuorumMember }}',
'{{ ttl }}',
'{{ upgradeKeyTrust }}',
'{{ locations_id }}',
'{{ single_tenant_hsm_instances_id }}',
'{{ projectsId }}',
'{{ single_tenant_hsm_instance_proposal_id }}'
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
- name: proposals
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the proposals resource.
    - name: single_tenant_hsm_instances_id
      value: "{{ single_tenant_hsm_instances_id }}"
      description: Required parameter for the proposals resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the proposals resource.
    - name: addQuorumMember
      description: |
        Add a quorum member to the SingleTenantHsmInstance. This will increase the total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation.
      value:
        twoFactorPublicKeyPem: "{{ twoFactorPublicKeyPem }}"
    - name: deleteSingleTenantHsmInstance
      value: "{{ deleteSingleTenantHsmInstance }}"
      description: |
        Delete the SingleTenantHsmInstance. Deleting a SingleTenantHsmInstance will make all CryptoKeys attached to the SingleTenantHsmInstance unusable. The SingleTenantHsmInstance must be in the DISABLED or PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation.
    - name: disableSingleTenantHsmInstance
      value: "{{ disableSingleTenantHsmInstance }}"
      description: |
        Disable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation.
    - name: enableSingleTenantHsmInstance
      value: "{{ enableSingleTenantHsmInstance }}"
      description: |
        Enable the SingleTenantHsmInstance. The SingleTenantHsmInstance must be in the DISABLED state to perform this operation.
    - name: expireTime
      value: "{{ expireTime }}"
      description: |
        The time at which the SingleTenantHsmInstanceProposal will expire if not approved and executed.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this SingleTenantHsmInstance in the format \`projects/*/locations/*/singleTenantHsmInstances/*/proposals/*\`.
    - name: refreshSingleTenantHsmInstance
      value: "{{ refreshSingleTenantHsmInstance }}"
      description: |
        Refreshes the SingleTenantHsmInstance. This operation must be performed periodically to keep the SingleTenantHsmInstance active. This operation must be performed before unrefreshed_duration_until_disable has passed. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation.
    - name: registerTwoFactorAuthKeys
      description: |
        Register 2FA keys for the SingleTenantHsmInstance. This operation requires all N Challenges to be signed by 2FA keys. The SingleTenantHsmInstance must be in the PENDING_TWO_FACTOR_AUTH_REGISTRATION state to perform this operation.
      value:
        requiredApproverCount: {{ requiredApproverCount }}
        twoFactorPublicKeyPems:
          - "{{ twoFactorPublicKeyPems }}"
    - name: removeQuorumMember
      description: |
        Remove a quorum member from the SingleTenantHsmInstance. This will reduce total_approver_count by 1. The SingleTenantHsmInstance must be in the ACTIVE state to perform this operation.
      value:
        twoFactorPublicKeyPem: "{{ twoFactorPublicKeyPem }}"
    - name: ttl
      value: "{{ ttl }}"
      description: |
        Input only. The TTL for the SingleTenantHsmInstanceProposal. Proposals will expire after this duration.
    - name: upgradeKeyTrust
      description: |
        Promotes a key with the AES_WRAPPING purpose to a trusted wrapping key. The key must be in the ACTIVE state to perform this operation.
      value:
        name: "{{ name }}"
        twoFactorPublicKeyPem: "{{ twoFactorPublicKeyPem }}"
    - name: single_tenant_hsm_instance_proposal_id
      value: "{{ single_tenant_hsm_instance_proposal_id }}"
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

Deletes a SingleTenantHsmInstanceProposal.

```sql
DELETE FROM google.cloudkms.proposals
WHERE locations_id = '{{ locations_id }}' --required
AND single_tenant_hsm_instances_id = '{{ single_tenant_hsm_instances_id }}' --required
AND proposals_id = '{{ proposals_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="approve"
    values={[
        { label: 'approve', value: 'approve' },
        { label: 'execute', value: 'execute' }
    ]}
>
<TabItem value="approve">

Approves a SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance. The proposal must be in the PENDING state.

```sql
EXEC google.cloudkms.proposals.approve 
@locationsId='{{ locationsId }}' --required, 
@singleTenantHsmInstancesId='{{ singleTenantHsmInstancesId }}' --required, 
@proposalsId='{{ proposalsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"quorumReply": "{{ quorumReply }}", 
"requiredActionQuorumReply": "{{ requiredActionQuorumReply }}"
}'
;
```
</TabItem>
<TabItem value="execute">

Executes a SingleTenantHsmInstanceProposal for a given SingleTenantHsmInstance. The proposal must be in the APPROVED state.

```sql
EXEC google.cloudkms.proposals.execute 
@locationsId='{{ locationsId }}' --required, 
@singleTenantHsmInstancesId='{{ singleTenantHsmInstancesId }}' --required, 
@proposalsId='{{ proposalsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
