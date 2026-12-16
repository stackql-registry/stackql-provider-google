--- 
title: custom_constraints
hide_title: false
hide_table_of_contents: false
keywords:
  - custom_constraints
  - orgpolicy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the custom_constraints resource in the google orgpolicy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>custom_constraints</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="custom_constraints" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.orgpolicy.custom_constraints" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_custom_constraints_get"
    values={[
        { label: 'organizations_custom_constraints_get', value: 'organizations_custom_constraints_get' },
        { label: 'organizations_custom_constraints_list', value: 'organizations_custom_constraints_list' }
    ]}
>
<TabItem value="organizations_custom_constraints_get">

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
    <td>Immutable. Name of the constraint. This is unique within the organization. The name must be of the form: * `organizations/&#123;organization_id&#125;/customConstraints/&#123;custom_constraint_id&#125;` Example: `organizations/123/customConstraints/custom.createOnlyE2TypeVms` The max length is 71 characters and the minimum length is 1. Note that the prefix `organizations/&#123;organization_id&#125;/customConstraints/custom.` is not counted.</td>
</tr>
<tr>
    <td><CopyableCode code="actionType" /></td>
    <td><code>string</code></td>
    <td>Allow or deny type. (ACTION_TYPE_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>string</code></td>
    <td>A Common Expression Language (CEL) condition which is used in the evaluation of the constraint. For example: `resource.instanceName.matches("(production|test)_(.+_)?[\d]+")` or, `resource.management.auto_upgrade == true` The max length of the condition is 1,500 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Detailed information about this custom policy constraint. The max length of the description is 2000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>One line display name for the UI. The max length of the display_name is 200 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="methodTypes" /></td>
    <td><code>array</code></td>
    <td>All the operations being applied for this constraint.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceTypes" /></td>
    <td><code>array</code></td>
    <td>Immutable. The resource instance type on which this policy applies. Format will be of the form : `/` Example: * `compute.googleapis.com/Instance`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time this custom constraint was updated. This represents the last time that the `CreateCustomConstraint` or `UpdateCustomConstraint` methods were called.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_custom_constraints_list">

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
    <td>Immutable. Name of the constraint. This is unique within the organization. The name must be of the form: * `organizations/&#123;organization_id&#125;/customConstraints/&#123;custom_constraint_id&#125;` Example: `organizations/123/customConstraints/custom.createOnlyE2TypeVms` The max length is 71 characters and the minimum length is 1. Note that the prefix `organizations/&#123;organization_id&#125;/customConstraints/custom.` is not counted.</td>
</tr>
<tr>
    <td><CopyableCode code="actionType" /></td>
    <td><code>string</code></td>
    <td>Allow or deny type. (ACTION_TYPE_UNSPECIFIED, ALLOW, DENY)</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>string</code></td>
    <td>A Common Expression Language (CEL) condition which is used in the evaluation of the constraint. For example: `resource.instanceName.matches("(production|test)_(.+_)?[\d]+")` or, `resource.management.auto_upgrade == true` The max length of the condition is 1,500 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Detailed information about this custom policy constraint. The max length of the description is 2000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>One line display name for the UI. The max length of the display_name is 200 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="methodTypes" /></td>
    <td><code>array</code></td>
    <td>All the operations being applied for this constraint.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceTypes" /></td>
    <td><code>array</code></td>
    <td>Immutable. The resource instance type on which this policy applies. Format will be of the form : `/` Example: * `compute.googleapis.com/Instance`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time this custom constraint was updated. This represents the last time that the `CreateCustomConstraint` or `UpdateCustomConstraint` methods were called.</td>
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
    <td><a href="#organizations_custom_constraints_get"><CopyableCode code="organizations_custom_constraints_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-custom_constraints_id"><code>custom_constraints_id</code></a></td>
    <td></td>
    <td>Gets a custom or managed constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the custom or managed constraint does not exist.</td>
</tr>
<tr>
    <td><a href="#organizations_custom_constraints_list"><CopyableCode code="organizations_custom_constraints_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Retrieves all of the custom constraints that exist on a particular organization resource.</td>
</tr>
<tr>
    <td><a href="#organizations_custom_constraints_create"><CopyableCode code="organizations_custom_constraints_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the organization does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.ALREADY_EXISTS` if the constraint already exists on the given organization.</td>
</tr>
<tr>
    <td><a href="#organizations_custom_constraints_patch"><CopyableCode code="organizations_custom_constraints_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-custom_constraints_id"><code>custom_constraints_id</code></a></td>
    <td></td>
    <td>Updates a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint does not exist. Note: the supplied policy will perform a full overwrite of all fields.</td>
</tr>
<tr>
    <td><a href="#organizations_custom_constraints_delete"><CopyableCode code="organizations_custom_constraints_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-custom_constraints_id"><code>custom_constraints_id</code></a></td>
    <td></td>
    <td>Deletes a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint does not exist.</td>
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
<tr id="parameter-custom_constraints_id">
    <td><CopyableCode code="custom_constraints_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customConstraintsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_custom_constraints_get"
    values={[
        { label: 'organizations_custom_constraints_get', value: 'organizations_custom_constraints_get' },
        { label: 'organizations_custom_constraints_list', value: 'organizations_custom_constraints_list' }
    ]}
>
<TabItem value="organizations_custom_constraints_get">

Gets a custom or managed constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the custom or managed constraint does not exist.

```sql
SELECT
name,
actionType,
condition,
description,
displayName,
methodTypes,
resourceTypes,
updateTime
FROM google.orgpolicy.custom_constraints
WHERE organizations_id = '{{ organizations_id }}' -- required
AND custom_constraints_id = '{{ custom_constraints_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_custom_constraints_list">

Retrieves all of the custom constraints that exist on a particular organization resource.

```sql
SELECT
name,
actionType,
condition,
description,
displayName,
methodTypes,
resourceTypes,
updateTime
FROM google.orgpolicy.custom_constraints
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_custom_constraints_create"
    values={[
        { label: 'organizations_custom_constraints_create', value: 'organizations_custom_constraints_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_custom_constraints_create">

Creates a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the organization does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.ALREADY_EXISTS` if the constraint already exists on the given organization.

```sql
INSERT INTO google.orgpolicy.custom_constraints (
data__actionType,
data__condition,
data__description,
data__displayName,
data__methodTypes,
data__name,
data__resourceTypes,
organizations_id
)
SELECT 
'{{ actionType }}',
'{{ condition }}',
'{{ description }}',
'{{ displayName }}',
'{{ methodTypes }}',
'{{ name }}',
'{{ resourceTypes }}',
'{{ organizations_id }}'
RETURNING
name,
actionType,
condition,
description,
displayName,
methodTypes,
resourceTypes,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: custom_constraints
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the custom_constraints resource.
    - name: actionType
      value: "{{ actionType }}"
      description: |
        Allow or deny type.
      valid_values: ['ACTION_TYPE_UNSPECIFIED', 'ALLOW', 'DENY']
    - name: condition
      value: "{{ condition }}"
      description: |
        A Common Expression Language (CEL) condition which is used in the evaluation of the constraint. For example: \`resource.instanceName.matches("(production|test)_(.+_)?[d]+")\` or, \`resource.management.auto_upgrade == true\` The max length of the condition is 1,500 characters.
    - name: description
      value: "{{ description }}"
      description: |
        Detailed information about this custom policy constraint. The max length of the description is 2000 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        One line display name for the UI. The max length of the display_name is 200 characters.
    - name: methodTypes
      value:
        - "{{ methodTypes }}"
      description: |
        All the operations being applied for this constraint.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Name of the constraint. This is unique within the organization. The name must be of the form: * \`organizations/{organization_id}/customConstraints/{custom_constraint_id}\` Example: \`organizations/123/customConstraints/custom.createOnlyE2TypeVms\` The max length is 71 characters and the minimum length is 1. Note that the prefix \`organizations/{organization_id}/customConstraints/custom.\` is not counted.
    - name: resourceTypes
      value:
        - "{{ resourceTypes }}"
      description: |
        Immutable. The resource instance type on which this policy applies. Format will be of the form : \`/\` Example: * \`compute.googleapis.com/Instance\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_custom_constraints_patch"
    values={[
        { label: 'organizations_custom_constraints_patch', value: 'organizations_custom_constraints_patch' }
    ]}
>
<TabItem value="organizations_custom_constraints_patch">

Updates a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint does not exist. Note: the supplied policy will perform a full overwrite of all fields.

```sql
UPDATE google.orgpolicy.custom_constraints
SET 
data__actionType = '{{ actionType }}',
data__condition = '{{ condition }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__methodTypes = '{{ methodTypes }}',
data__name = '{{ name }}',
data__resourceTypes = '{{ resourceTypes }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND custom_constraints_id = '{{ custom_constraints_id }}' --required
RETURNING
name,
actionType,
condition,
description,
displayName,
methodTypes,
resourceTypes,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_custom_constraints_delete"
    values={[
        { label: 'organizations_custom_constraints_delete', value: 'organizations_custom_constraints_delete' }
    ]}
>
<TabItem value="organizations_custom_constraints_delete">

Deletes a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint does not exist.

```sql
DELETE FROM google.orgpolicy.custom_constraints
WHERE organizations_id = '{{ organizations_id }}' --required
AND custom_constraints_id = '{{ custom_constraints_id }}' --required
;
```
</TabItem>
</Tabs>
