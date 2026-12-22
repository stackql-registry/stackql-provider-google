--- 
title: firewall_policies_associations
hide_title: false
hide_table_of_contents: false
keywords:
  - firewall_policies_associations
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the firewall_policies_associations resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>firewall_policies_associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="firewall_policies_associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.firewall_policies_associations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_network_firewall_policies_get_association"
    values={[
        { label: 'region_network_firewall_policies_get_association', value: 'region_network_firewall_policies_get_association' },
        { label: 'get_association', value: 'get_association' },
        { label: 'firewall_policies_get_association', value: 'firewall_policies_get_association' },
        { label: 'list_associations', value: 'list_associations' }
    ]}
>
<TabItem value="region_network_firewall_policies_get_association">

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
    <td>The name for an association.</td>
</tr>
<tr>
    <td><CopyableCode code="attachmentTarget" /></td>
    <td><code>string</code></td>
    <td>The target that the firewall policy is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Deprecated, please use short name instead. The display name of the firewall policy of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="firewallPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The firewall policy ID of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>An integer indicating the priority of an association. The priority must be a positive value between 1 and 2147483647. Firewall Policies are evaluated from highest to lowest priority where 1 is the highest priority and 2147483647 is the lowest priority. The default value is `1000`. If two associations have the same priority then lexicographical order on association names is applied.</td>
</tr>
<tr>
    <td><CopyableCode code="shortName" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The short name of the firewall policy of the association.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_association">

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
    <td>The name for an association.</td>
</tr>
<tr>
    <td><CopyableCode code="attachmentTarget" /></td>
    <td><code>string</code></td>
    <td>The target that the firewall policy is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Deprecated, please use short name instead. The display name of the firewall policy of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="firewallPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The firewall policy ID of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>An integer indicating the priority of an association. The priority must be a positive value between 1 and 2147483647. Firewall Policies are evaluated from highest to lowest priority where 1 is the highest priority and 2147483647 is the lowest priority. The default value is `1000`. If two associations have the same priority then lexicographical order on association names is applied.</td>
</tr>
<tr>
    <td><CopyableCode code="shortName" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The short name of the firewall policy of the association.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="firewall_policies_get_association">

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
    <td>The name for an association.</td>
</tr>
<tr>
    <td><CopyableCode code="attachmentTarget" /></td>
    <td><code>string</code></td>
    <td>The target that the firewall policy is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Deprecated, please use short name instead. The display name of the firewall policy of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="firewallPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The firewall policy ID of the association.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>An integer indicating the priority of an association. The priority must be a positive value between 1 and 2147483647. Firewall Policies are evaluated from highest to lowest priority where 1 is the highest priority and 2147483647 is the lowest priority. The default value is `1000`. If two associations have the same priority then lexicographical order on association names is applied.</td>
</tr>
<tr>
    <td><CopyableCode code="shortName" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] The short name of the firewall policy of the association.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_associations">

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
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>A list of associations.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of firewallPolicy associations. Alwayscompute#FirewallPoliciesListAssociations for lists of firewallPolicy associations. (default: compute#firewallPoliciesListAssociationsResponse)</td>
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
    <td><a href="#region_network_firewall_policies_get_association"><CopyableCode code="region_network_firewall_policies_get_association" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td>Gets an association with the specified name.</td>
</tr>
<tr>
    <td><a href="#get_association"><CopyableCode code="get_association" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td>Gets an association with the specified name.</td>
</tr>
<tr>
    <td><a href="#firewall_policies_get_association"><CopyableCode code="firewall_policies_get_association" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td>Gets an association with the specified name.</td>
</tr>
<tr>
    <td><a href="#list_associations"><CopyableCode code="list_associations" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-include_inherited_policies"><code>include_inherited_policies</code></a>, <a href="#parameter-target_resource"><code>target_resource</code></a></td>
    <td>Lists associations of a specified target, i.e., organization or folder.</td>
</tr>
<tr>
    <td><a href="#region_network_firewall_policies_add_association"><CopyableCode code="region_network_firewall_policies_add_association" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-associated_policy_to_be_replaced"><code>associated_policy_to_be_replaced</code></a>, <a href="#parameter-replace_existing_association"><code>replace_existing_association</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Inserts an association for the specified network firewall policy.</td>
</tr>
<tr>
    <td><a href="#add_association"><CopyableCode code="add_association" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-replace_existing_association"><code>replace_existing_association</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Inserts an association for the specified firewall policy.</td>
</tr>
<tr>
    <td><a href="#firewall_policies_add_association"><CopyableCode code="firewall_policies_add_association" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-replace_existing_association"><code>replace_existing_association</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Inserts an association for the specified firewall policy.</td>
</tr>
<tr>
    <td><a href="#patch_association"><CopyableCode code="patch_association" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates an association for the specified network firewall policy.</td>
</tr>
<tr>
    <td><a href="#region_network_firewall_policies_remove_association"><CopyableCode code="region_network_firewall_policies_remove_association" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes an association for the specified network firewall policy.</td>
</tr>
<tr>
    <td><a href="#remove_association"><CopyableCode code="remove_association" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes an association for the specified firewall policy.</td>
</tr>
<tr>
    <td><a href="#firewall_policies_remove_association"><CopyableCode code="firewall_policies_remove_association" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-firewall_policy"><code>firewall_policy</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes an association for the specified firewall policy.</td>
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
<tr id="parameter-firewall_policy">
    <td><CopyableCode code="firewall_policy" /></td>
    <td><code>string</code></td>
    <td> (wire: firewallPolicy)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-associated_policy_to_be_replaced">
    <td><CopyableCode code="associated_policy_to_be_replaced" /></td>
    <td><code>string</code></td>
    <td> (wire: associatedPolicyToBeReplaced)</td>
</tr>
<tr id="parameter-include_inherited_policies">
    <td><CopyableCode code="include_inherited_policies" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeInheritedPolicies)</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-replace_existing_association">
    <td><CopyableCode code="replace_existing_association" /></td>
    <td><code>boolean</code></td>
    <td> (wire: replaceExistingAssociation)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-target_resource">
    <td><CopyableCode code="target_resource" /></td>
    <td><code>string</code></td>
    <td> (wire: targetResource)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="region_network_firewall_policies_get_association"
    values={[
        { label: 'region_network_firewall_policies_get_association', value: 'region_network_firewall_policies_get_association' },
        { label: 'get_association', value: 'get_association' },
        { label: 'firewall_policies_get_association', value: 'firewall_policies_get_association' },
        { label: 'list_associations', value: 'list_associations' }
    ]}
>
<TabItem value="region_network_firewall_policies_get_association">

Gets an association with the specified name.

```sql
SELECT
name,
attachmentTarget,
displayName,
firewallPolicyId,
priority,
shortName
FROM google.compute.firewall_policies_associations
WHERE region = '{{ region }}' -- required
AND firewall_policy = '{{ firewall_policy }}' -- required
AND project = '{{ project }}' -- required
AND name = '{{ name }}'
;
```
</TabItem>
<TabItem value="get_association">

Gets an association with the specified name.

```sql
SELECT
name,
attachmentTarget,
displayName,
firewallPolicyId,
priority,
shortName
FROM google.compute.firewall_policies_associations
WHERE project = '{{ project }}' -- required
AND firewall_policy = '{{ firewall_policy }}' -- required
AND name = '{{ name }}'
;
```
</TabItem>
<TabItem value="firewall_policies_get_association">

Gets an association with the specified name.

```sql
SELECT
name,
attachmentTarget,
displayName,
firewallPolicyId,
priority,
shortName
FROM google.compute.firewall_policies_associations
WHERE firewall_policy = '{{ firewall_policy }}' -- required
AND name = '{{ name }}'
;
```
</TabItem>
<TabItem value="list_associations">

Lists associations of a specified target, i.e., organization or folder.

```sql
SELECT
associations,
kind
FROM google.compute.firewall_policies_associations
WHERE include_inherited_policies = '{{ include_inherited_policies }}'
AND target_resource = '{{ target_resource }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="region_network_firewall_policies_add_association"
    values={[
        { label: 'region_network_firewall_policies_add_association', value: 'region_network_firewall_policies_add_association' },
        { label: 'add_association', value: 'add_association' },
        { label: 'firewall_policies_add_association', value: 'firewall_policies_add_association' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_network_firewall_policies_add_association">

Inserts an association for the specified network firewall policy.

```sql
INSERT INTO google.compute.firewall_policies_associations (
data__attachmentTarget,
data__displayName,
data__name,
data__priority,
region,
firewall_policy,
project,
associated_policy_to_be_replaced,
replace_existing_association,
request_id
)
SELECT 
'{{ attachmentTarget }}',
'{{ displayName }}',
'{{ name }}',
{{ priority }},
'{{ region }}',
'{{ firewall_policy }}',
'{{ project }}',
'{{ associated_policy_to_be_replaced }}',
'{{ replace_existing_association }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="add_association">

Inserts an association for the specified firewall policy.

```sql
INSERT INTO google.compute.firewall_policies_associations (
data__attachmentTarget,
data__displayName,
data__name,
data__priority,
project,
firewall_policy,
replace_existing_association,
request_id
)
SELECT 
'{{ attachmentTarget }}',
'{{ displayName }}',
'{{ name }}',
{{ priority }},
'{{ project }}',
'{{ firewall_policy }}',
'{{ replace_existing_association }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="firewall_policies_add_association">

Inserts an association for the specified firewall policy.

```sql
INSERT INTO google.compute.firewall_policies_associations (
data__attachmentTarget,
data__displayName,
data__name,
data__priority,
firewall_policy,
replace_existing_association,
request_id
)
SELECT 
'{{ attachmentTarget }}',
'{{ displayName }}',
'{{ name }}',
{{ priority }},
'{{ firewall_policy }}',
'{{ replace_existing_association }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: firewall_policies_associations
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the firewall_policies_associations resource.
    - name: firewall_policy
      value: "{{ firewall_policy }}"
      description: Required parameter for the firewall_policies_associations resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the firewall_policies_associations resource.
    - name: attachmentTarget
      value: "{{ attachmentTarget }}"
      description: |
        The target that the firewall policy is attached to.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        [Output Only] Deprecated, please use short name instead. The display name
        of the firewall policy of the association.
    - name: name
      value: "{{ name }}"
      description: |
        The name for an association.
    - name: priority
      value: {{ priority }}
      description: |
        An integer indicating the priority of an association. The priority
        must be a positive value between 1 and 2147483647.
        Firewall Policies are evaluated from highest to lowest priority where 1
        is the highest priority and 2147483647 is the lowest priority.
        The default value is \`1000\`. If two associations have the same priority
        then lexicographical order on association names is applied.
    - name: associated_policy_to_be_replaced
      value: "{{ associated_policy_to_be_replaced }}"
    - name: replace_existing_association
      value: {{ replace_existing_association }}
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch_association"
    values={[
        { label: 'patch_association', value: 'patch_association' }
    ]}
>
<TabItem value="patch_association">

Updates an association for the specified network firewall policy.

```sql
UPDATE google.compute.firewall_policies_associations
SET 
data__attachmentTarget = '{{ attachmentTarget }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__priority = {{ priority }}
WHERE 
region = '{{ region }}' --required
AND firewall_policy = '{{ firewall_policy }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="region_network_firewall_policies_remove_association"
    values={[
        { label: 'region_network_firewall_policies_remove_association', value: 'region_network_firewall_policies_remove_association' },
        { label: 'remove_association', value: 'remove_association' },
        { label: 'firewall_policies_remove_association', value: 'firewall_policies_remove_association' }
    ]}
>
<TabItem value="region_network_firewall_policies_remove_association">

Removes an association for the specified network firewall policy.

```sql
DELETE FROM google.compute.firewall_policies_associations
WHERE region = '{{ region }}' --required
AND firewall_policy = '{{ firewall_policy }}' --required
AND project = '{{ project }}' --required
AND name = '{{ name }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="remove_association">

Removes an association for the specified firewall policy.

```sql
DELETE FROM google.compute.firewall_policies_associations
WHERE project = '{{ project }}' --required
AND firewall_policy = '{{ firewall_policy }}' --required
AND name = '{{ name }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="firewall_policies_remove_association">

Removes an association for the specified firewall policy.

```sql
DELETE FROM google.compute.firewall_policies_associations
WHERE firewall_policy = '{{ firewall_policy }}' --required
AND name = '{{ name }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
