--- 
title: orgunits
hide_title: false
hide_table_of_contents: false
keywords:
  - orgunits
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the orgunits resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>orgunits</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="orgunits" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.orgunits" /></td></tr>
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
    <td>The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="blockInheritance" /></td>
    <td><code>boolean</code></td>
    <td>This field is deprecated and setting its value has no effect.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the organizational unit.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Orgunits resources, the value is `admin#directory#orgUnit`. (default: admin#directory#orgUnit)</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitId" /></td>
    <td><code>string</code></td>
    <td>The unique ID of the organizational unit.</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitPath" /></td>
    <td><code>string</code></td>
    <td>The full path to the organizational unit. The `orgUnitPath` is a derived property. When listed, it is derived from `parentOrgunitPath` and organizational unit's `name`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an `orgUnitPath`, either update the name of the organization or the `parentOrgunitPath`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](https://developers.google.com/workspace/admin/directory/v1/guides/manage-users.html#update_user).</td>
</tr>
<tr>
    <td><CopyableCode code="parentOrgUnitId" /></td>
    <td><code>string</code></td>
    <td>The unique ID of the parent organizational unit. Required, unless `parentOrgUnitPath` is set.</td>
</tr>
<tr>
    <td><CopyableCode code="parentOrgUnitPath" /></td>
    <td><code>string</code></td>
    <td>The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless `parentOrgUnitId` is set.</td>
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
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The type of the API resource. For Org Unit resources, the type is `admin#directory#orgUnits`. (default: admin#directory#orgUnits)</td>
</tr>
<tr>
    <td><CopyableCode code="organizationUnits" /></td>
    <td><code>array</code></td>
    <td>A list of organizational unit objects.</td>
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
    <td><a href="#parameter-customer_id"><code>customer_id</code></a>, <a href="#parameter-orgunits_id"><code>orgunits_id</code></a></td>
    <td></td>
    <td>Retrieves an organizational unit.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a></td>
    <td><a href="#parameter-org_unit_path"><code>org_unit_path</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Retrieves a list of all organizational units for an account.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a></td>
    <td></td>
    <td>Adds an organizational unit.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a>, <a href="#parameter-orgunits_id"><code>orgunits_id</code></a></td>
    <td></td>
    <td>Updates an organizational unit. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch)</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a>, <a href="#parameter-orgunits_id"><code>orgunits_id</code></a></td>
    <td></td>
    <td>Updates an organizational unit.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a>, <a href="#parameter-orgunits_id"><code>orgunits_id</code></a></td>
    <td></td>
    <td>Removes an organizational unit.</td>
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
<tr id="parameter-customer_id">
    <td><CopyableCode code="customer_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customerId)</td>
</tr>
<tr id="parameter-orgunits_id">
    <td><CopyableCode code="orgunits_id" /></td>
    <td><code>string</code></td>
    <td> (wire: orgunitsId)</td>
</tr>
<tr id="parameter-org_unit_path">
    <td><CopyableCode code="org_unit_path" /></td>
    <td><code>string</code></td>
    <td> (wire: orgUnitPath)</td>
</tr>
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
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

Retrieves an organizational unit.

```sql
SELECT
name,
blockInheritance,
description,
etag,
kind,
orgUnitId,
orgUnitPath,
parentOrgUnitId,
parentOrgUnitPath
FROM googleadmin.directory.orgunits
WHERE customer_id = '{{ customer_id }}' -- required
AND orgunits_id = '{{ orgunits_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of all organizational units for an account.

```sql
SELECT
etag,
kind,
organizationUnits
FROM googleadmin.directory.orgunits
WHERE customer_id = '{{ customer_id }}' -- required
AND org_unit_path = '{{ org_unit_path }}'
AND type = '{{ type }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Adds an organizational unit.

```sql
INSERT INTO googleadmin.directory.orgunits (
data__blockInheritance,
data__description,
data__etag,
data__kind,
data__name,
data__orgUnitId,
data__orgUnitPath,
data__parentOrgUnitId,
data__parentOrgUnitPath,
customer_id
)
SELECT 
{{ blockInheritance }},
'{{ description }}',
'{{ etag }}',
'{{ kind }}',
'{{ name }}',
'{{ orgUnitId }}',
'{{ orgUnitPath }}',
'{{ parentOrgUnitId }}',
'{{ parentOrgUnitPath }}',
'{{ customer_id }}'
RETURNING
name,
blockInheritance,
description,
etag,
kind,
orgUnitId,
orgUnitPath,
parentOrgUnitId,
parentOrgUnitPath
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: orgunits
  props:
    - name: customer_id
      value: "{{ customer_id }}"
      description: Required parameter for the orgunits resource.
    - name: blockInheritance
      value: {{ blockInheritance }}
      description: |
        This field is deprecated and setting its value has no effect.
    - name: description
      value: "{{ description }}"
      description: |
        Description of the organizational unit.
    - name: etag
      value: "{{ etag }}"
      description: |
        ETag of the resource.
    - name: kind
      value: "{{ kind }}"
      description: |
        The type of the API resource. For Orgunits resources, the value is \`admin#directory#orgUnit\`.
      default: admin#directory#orgUnit
    - name: name
      value: "{{ name }}"
      description: |
        The organizational unit's path name. For example, an organizational unit's name within the /corp/support/sales_support parent path is sales_support. Required.
    - name: orgUnitId
      value: "{{ orgUnitId }}"
      description: |
        The unique ID of the organizational unit.
    - name: orgUnitPath
      value: "{{ orgUnitPath }}"
      description: |
        The full path to the organizational unit. The \`orgUnitPath\` is a derived property. When listed, it is derived from \`parentOrgunitPath\` and organizational unit's \`name\`. For example, for an organizational unit named 'apps' under parent organization '/engineering', the orgUnitPath is '/engineering/apps'. In order to edit an \`orgUnitPath\`, either update the name of the organization or the \`parentOrgunitPath\`. A user's organizational unit determines which Google Workspace services the user has access to. If the user is moved to a new organization, the user's access changes. For more information about organization structures, see the [administration help center](https://support.google.com/a/answer/4352075). For more information about moving a user to a different organization, see [Update a user](https://developers.google.com/workspace/admin/directory/v1/guides/manage-users.html#update_user).
    - name: parentOrgUnitId
      value: "{{ parentOrgUnitId }}"
      description: |
        The unique ID of the parent organizational unit. Required, unless \`parentOrgUnitPath\` is set.
    - name: parentOrgUnitPath
      value: "{{ parentOrgUnitPath }}"
      description: |
        The organizational unit's parent path. For example, /corp/sales is the parent path for /corp/sales/sales_support organizational unit. Required, unless \`parentOrgUnitId\` is set.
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

Updates an organizational unit. This method supports [patch semantics](https://developers.google.com/workspace/admin/directory/v1/guides/performance#patch)

```sql
UPDATE googleadmin.directory.orgunits
SET 
data__blockInheritance = {{ blockInheritance }},
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__orgUnitId = '{{ orgUnitId }}',
data__orgUnitPath = '{{ orgUnitPath }}',
data__parentOrgUnitId = '{{ parentOrgUnitId }}',
data__parentOrgUnitPath = '{{ parentOrgUnitPath }}'
WHERE 
customer_id = '{{ customer_id }}' --required
AND orgunits_id = '{{ orgunits_id }}' --required
RETURNING
name,
blockInheritance,
description,
etag,
kind,
orgUnitId,
orgUnitPath,
parentOrgUnitId,
parentOrgUnitPath;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates an organizational unit.

```sql
REPLACE googleadmin.directory.orgunits
SET 
data__blockInheritance = {{ blockInheritance }},
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__orgUnitId = '{{ orgUnitId }}',
data__orgUnitPath = '{{ orgUnitPath }}',
data__parentOrgUnitId = '{{ parentOrgUnitId }}',
data__parentOrgUnitPath = '{{ parentOrgUnitPath }}'
WHERE 
customer_id = '{{ customer_id }}' --required
AND orgunits_id = '{{ orgunits_id }}' --required
RETURNING
name,
blockInheritance,
description,
etag,
kind,
orgUnitId,
orgUnitPath,
parentOrgUnitId,
parentOrgUnitPath;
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

Removes an organizational unit.

```sql
DELETE FROM googleadmin.directory.orgunits
WHERE customer_id = '{{ customer_id }}' --required
AND orgunits_id = '{{ orgunits_id }}' --required
;
```
</TabItem>
</Tabs>
