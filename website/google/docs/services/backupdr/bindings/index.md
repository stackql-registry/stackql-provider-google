--- 
title: bindings
hide_title: false
hide_table_of_contents: false
keywords:
  - bindings
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the bindings resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>bindings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="bindings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.bindings" /></td></tr>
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
    <td>Output only. Identifier. The resource name of the AutoProtectionPolicyBinding. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;/bindings/&#123;binding&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bindingEvaluationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summaries of the last policy application when the job has run, with one entry per resource type specified in the AutoProtectionPolicy. (id: BindingEvaluationSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the binding was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the binding. The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The etag for the binding. If this is provided on update, it must match the server's etag.</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource Id of target container on which policy will be applied. Format: projects/&#123;project_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the AutoProtectionPolicyBinding. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETION_INITIATED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the binding was last updated.</td>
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
    <td>Output only. Identifier. The resource name of the AutoProtectionPolicyBinding. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;/bindings/&#123;binding&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bindingEvaluationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summaries of the last policy application when the job has run, with one entry per resource type specified in the AutoProtectionPolicy. (id: BindingEvaluationSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the binding was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the binding. The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The etag for the binding. If this is provided on update, it must match the server's etag.</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Resource Id of target container on which policy will be applied. Format: projects/&#123;project_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the AutoProtectionPolicyBinding. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETION_INITIATED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the binding was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-bindings_id"><code>bindings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the auto protection policy binding read from the CCFE tables.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns the auto protection policy bindings read from the CCFE tables.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-auto_protection_policy_binding_id"><code>auto_protection_policy_binding_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new AutoProtectionPolicyBinding in a given project and location.</td>
</tr>
<tr>
    <td><a href="#initiate_delete"><CopyableCode code="initiate_delete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-autoProtectionPoliciesId"><code>autoProtectionPoliciesId</code></a>, <a href="#parameter-bindingsId"><code>bindingsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Initiates delete for AutoProtectionPolicy Binding</td>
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
<tr id="parameter-autoProtectionPoliciesId">
    <td><CopyableCode code="autoProtectionPoliciesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-auto_protection_policies_id">
    <td><CopyableCode code="auto_protection_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPoliciesId)</td>
</tr>
<tr id="parameter-bindingsId">
    <td><CopyableCode code="bindingsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-bindings_id">
    <td><CopyableCode code="bindings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bindingsId)</td>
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
<tr id="parameter-auto_protection_policy_binding_id">
    <td><CopyableCode code="auto_protection_policy_binding_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPolicyBindingId)</td>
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

Returns the auto protection policy binding read from the CCFE tables.

```sql
SELECT
name,
bindingEvaluationSummary,
createTime,
description,
etag,
scope,
state,
updateTime
FROM google.backupdr.bindings
WHERE locations_id = '{{ locations_id }}' -- required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' -- required
AND bindings_id = '{{ bindings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns the auto protection policy bindings read from the CCFE tables.

```sql
SELECT
name,
bindingEvaluationSummary,
createTime,
description,
etag,
scope,
state,
updateTime
FROM google.backupdr.bindings
WHERE locations_id = '{{ locations_id }}' -- required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' -- required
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

Creates a new AutoProtectionPolicyBinding in a given project and location.

```sql
INSERT INTO google.backupdr.bindings (
data__description,
data__etag,
data__scope,
locations_id,
auto_protection_policies_id,
projectsId,
auto_protection_policy_binding_id,
request_id
)
SELECT 
'{{ description }}',
'{{ etag }}',
'{{ scope }}',
'{{ locations_id }}',
'{{ auto_protection_policies_id }}',
'{{ projectsId }}',
'{{ auto_protection_policy_binding_id }}',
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
- name: bindings
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the bindings resource.
    - name: auto_protection_policies_id
      value: "{{ auto_protection_policies_id }}"
      description: Required parameter for the bindings resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the bindings resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the binding. The description must be at most 2048 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Output only. The etag for the binding. If this is provided on update, it must match the server's etag.
    - name: scope
      value: "{{ scope }}"
      description: |
        Required. Immutable. Resource Id of target container on which policy will be applied. Format: projects/{project_id}
    - name: auto_protection_policy_binding_id
      value: "{{ auto_protection_policy_binding_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="initiate_delete"
    values={[
        { label: 'initiate_delete', value: 'initiate_delete' }
    ]}
>
<TabItem value="initiate_delete">

Initiates delete for AutoProtectionPolicy Binding

```sql
EXEC google.backupdr.bindings.initiate_delete 
@locationsId='{{ locationsId }}' --required, 
@autoProtectionPoliciesId='{{ autoProtectionPoliciesId }}' --required, 
@bindingsId='{{ bindingsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
