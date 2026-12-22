--- 
title: auto_protection_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - auto_protection_policies
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the auto_protection_policies resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>auto_protection_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="auto_protection_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.auto_protection_policies" /></td></tr>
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
    <td>Output only. Identifier. The resource name of the AutoProtectionPolicy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanDetails" /></td>
    <td><code>array</code></td>
    <td>Required. The backup plan details for matching resources.</td>
</tr>
<tr>
    <td><CopyableCode code="bindingSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of total count of different containers covered through this policy. (id: BindingSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="criteria" /></td>
    <td><code>object</code></td>
    <td>Required. The criteria for matching resources. (id: Criteria)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the policy. The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The etag for the policy. If this is provided on update, it must match the server's etag.</td>
</tr>
<tr>
    <td><CopyableCode code="policyEvaluationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of last policy evaluation when job was run per workload type. (id: PolicyEvaluationSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the AutoProtectionPolicy. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the policy was last updated.</td>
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
    <td>Output only. Identifier. The resource name of the AutoProtectionPolicy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="backupPlanDetails" /></td>
    <td><code>array</code></td>
    <td>Required. The backup plan details for matching resources.</td>
</tr>
<tr>
    <td><CopyableCode code="bindingSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of total count of different containers covered through this policy. (id: BindingSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="criteria" /></td>
    <td><code>object</code></td>
    <td>Required. The criteria for matching resources. (id: Criteria)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the policy. The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. The etag for the policy. If this is provided on update, it must match the server's etag.</td>
</tr>
<tr>
    <td><CopyableCode code="policyEvaluationSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of last policy evaluation when job was run per workload type. (id: PolicyEvaluationSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the AutoProtectionPolicy. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the policy was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single AutoProtectionPolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AutoProtectionPolicies for a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-auto_protection_policy_id"><code>auto_protection_policy_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new AutoProtectionPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single AutoProtectionPolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single AutoProtectionPolicy.</td>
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
<tr id="parameter-auto_protection_policies_id">
    <td><CopyableCode code="auto_protection_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPoliciesId)</td>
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
<tr id="parameter-auto_protection_policy_id">
    <td><CopyableCode code="auto_protection_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPolicyId)</td>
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

Gets details of a single AutoProtectionPolicy.

```sql
SELECT
name,
backupPlanDetails,
bindingSummary,
createTime,
criteria,
description,
etag,
policyEvaluationSummary,
state,
updateTime
FROM google.backupdr.auto_protection_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AutoProtectionPolicies for a given project and location.

```sql
SELECT
name,
backupPlanDetails,
bindingSummary,
createTime,
criteria,
description,
etag,
policyEvaluationSummary,
state,
updateTime
FROM google.backupdr.auto_protection_policies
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

Creates a new AutoProtectionPolicy in a given project and location.

```sql
INSERT INTO google.backupdr.auto_protection_policies (
data__backupPlanDetails,
data__criteria,
data__description,
data__etag,
locations_id,
projectsId,
auto_protection_policy_id,
request_id
)
SELECT 
'{{ backupPlanDetails }}',
'{{ criteria }}',
'{{ description }}',
'{{ etag }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ auto_protection_policy_id }}',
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
- name: auto_protection_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the auto_protection_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the auto_protection_policies resource.
    - name: backupPlanDetails
      description: |
        Required. The backup plan details for matching resources.
      value:
        - backupPlan: "{{ backupPlan }}"
          resourceType: "{{ resourceType }}"
    - name: criteria
      description: |
        Required. The criteria for matching resources.
      value:
        matchingConditions:
          - labelCondition:
              key: "{{ key }}"
              values:
                - "{{ values }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the policy. The description must be at most 2048 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Output only. The etag for the policy. If this is provided on update, it must match the server's etag.
    - name: auto_protection_policy_id
      value: "{{ auto_protection_policy_id }}"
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

Updates the parameters of a single AutoProtectionPolicy.

```sql
UPDATE google.backupdr.auto_protection_policies
SET 
data__backupPlanDetails = '{{ backupPlanDetails }}',
data__criteria = '{{ criteria }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' --required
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

Deletes a single AutoProtectionPolicy.

```sql
DELETE FROM google.backupdr.auto_protection_policies
WHERE locations_id = '{{ locations_id }}' --required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
