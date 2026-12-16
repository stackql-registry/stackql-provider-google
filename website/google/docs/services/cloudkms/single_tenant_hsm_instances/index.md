--- 
title: single_tenant_hsm_instances
hide_title: false
hide_table_of_contents: false
keywords:
  - single_tenant_hsm_instances
  - cloudkms
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the single_tenant_hsm_instances resource in the google cloudkms service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>single_tenant_hsm_instances</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="single_tenant_hsm_instances" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudkms.single_tenant_hsm_instances" /></td></tr>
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
    <td>Identifier. The resource name for this SingleTenantHsmInstance in the format `projects/*/locations/*/singleTenantHsmInstances/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstance was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the instance will be automatically disabled if not refreshed. This field is updated upon creation and after each successful refresh operation and enable. A RefreshSingleTenantHsmInstance operation must be made via a SingleTenantHsmInstanceProposal before this time otherwise the SingleTenantHsmInstance will become disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="keyPortabilityEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Immutable. Indicates whether key portability is enabled for the SingleTenantHsmInstance. This can only be set at creation time. Key portability features are disabled by default.</td>
</tr>
<tr>
    <td><CopyableCode code="quorumAuth" /></td>
    <td><code>object</code></td>
    <td>Required. The quorum auth configuration for the SingleTenantHsmInstance. (id: QuorumAuth)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the SingleTenantHsmInstance. (STATE_UNSPECIFIED, CREATING, PENDING_TWO_FACTOR_AUTH_REGISTRATION, ACTIVE, DISABLING, DISABLED, DELETING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="unrefreshedDurationUntilDisable" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The system-defined duration that an instance can remain unrefreshed until it is automatically disabled. This will have a value of 730 days.</td>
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
    <td>Identifier. The resource name for this SingleTenantHsmInstance in the format `projects/*/locations/*/singleTenantHsmInstances/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the SingleTenantHsmInstance was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="disableTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the instance will be automatically disabled if not refreshed. This field is updated upon creation and after each successful refresh operation and enable. A RefreshSingleTenantHsmInstance operation must be made via a SingleTenantHsmInstanceProposal before this time otherwise the SingleTenantHsmInstance will become disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="keyPortabilityEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Immutable. Indicates whether key portability is enabled for the SingleTenantHsmInstance. This can only be set at creation time. Key portability features are disabled by default.</td>
</tr>
<tr>
    <td><CopyableCode code="quorumAuth" /></td>
    <td><code>object</code></td>
    <td>Required. The quorum auth configuration for the SingleTenantHsmInstance. (id: QuorumAuth)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the SingleTenantHsmInstance. (STATE_UNSPECIFIED, CREATING, PENDING_TWO_FACTOR_AUTH_REGISTRATION, ACTIVE, DISABLING, DISABLED, DELETING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="unrefreshedDurationUntilDisable" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. The system-defined duration that an instance can remain unrefreshed until it is automatically disabled. This will have a value of 730 days.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-single_tenant_hsm_instances_id"><code>single_tenant_hsm_instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns metadata for a given SingleTenantHsmInstance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists SingleTenantHsmInstances.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-single_tenant_hsm_instance_id"><code>single_tenant_hsm_instance_id</code></a></td>
    <td>Creates a new SingleTenantHsmInstance in a given Project and Location. User must create a RegisterTwoFactorAuthKeys proposal with this single-tenant HSM instance to finish setup of the instance.</td>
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
<tr id="parameter-single_tenant_hsm_instance_id">
    <td><CopyableCode code="single_tenant_hsm_instance_id" /></td>
    <td><code>string</code></td>
    <td> (wire: singleTenantHsmInstanceId)</td>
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

Returns metadata for a given SingleTenantHsmInstance.

```sql
SELECT
name,
createTime,
deleteTime,
disableTime,
keyPortabilityEnabled,
quorumAuth,
state,
unrefreshedDurationUntilDisable
FROM google.cloudkms.single_tenant_hsm_instances
WHERE locations_id = '{{ locations_id }}' -- required
AND single_tenant_hsm_instances_id = '{{ single_tenant_hsm_instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists SingleTenantHsmInstances.

```sql
SELECT
name,
createTime,
deleteTime,
disableTime,
keyPortabilityEnabled,
quorumAuth,
state,
unrefreshedDurationUntilDisable
FROM google.cloudkms.single_tenant_hsm_instances
WHERE locations_id = '{{ locations_id }}' -- required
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

Creates a new SingleTenantHsmInstance in a given Project and Location. User must create a RegisterTwoFactorAuthKeys proposal with this single-tenant HSM instance to finish setup of the instance.

```sql
INSERT INTO google.cloudkms.single_tenant_hsm_instances (
data__keyPortabilityEnabled,
data__name,
data__quorumAuth,
locations_id,
projectsId,
single_tenant_hsm_instance_id
)
SELECT 
{{ keyPortabilityEnabled }},
'{{ name }}',
'{{ quorumAuth }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ single_tenant_hsm_instance_id }}'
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
- name: single_tenant_hsm_instances
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the single_tenant_hsm_instances resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the single_tenant_hsm_instances resource.
    - name: keyPortabilityEnabled
      value: {{ keyPortabilityEnabled }}
      description: |
        Optional. Immutable. Indicates whether key portability is enabled for the SingleTenantHsmInstance. This can only be set at creation time. Key portability features are disabled by default.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this SingleTenantHsmInstance in the format \`projects/*/locations/*/singleTenantHsmInstances/*\`.
    - name: quorumAuth
      description: |
        Required. The quorum auth configuration for the SingleTenantHsmInstance.
      value:
        requiredApproverCount: {{ requiredApproverCount }}
        totalApproverCount: {{ totalApproverCount }}
        twoFactorPublicKeyPems:
          - "{{ twoFactorPublicKeyPems }}"
    - name: single_tenant_hsm_instance_id
      value: "{{ single_tenant_hsm_instance_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>
