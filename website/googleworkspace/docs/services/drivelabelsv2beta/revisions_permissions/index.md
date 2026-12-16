--- 
title: revisions_permissions
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions_permissions
  - drivelabelsv2beta
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions_permissions resource in the googleworkspace drivelabelsv2beta service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>revisions_permissions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="revisions_permissions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivelabelsv2beta.revisions_permissions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#update_permissions"><CopyableCode code="update_permissions" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-labels_id"><code>labels_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td><a href="#parameter-use_admin_access"><code>use_admin_access</code></a></td>
    <td>Updates a label's permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.</td>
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
<tr id="parameter-labels_id">
    <td><CopyableCode code="labels_id" /></td>
    <td><code>string</code></td>
    <td> (wire: labelsId)</td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
</tr>
<tr id="parameter-use_admin_access">
    <td><CopyableCode code="use_admin_access" /></td>
    <td><code>boolean</code></td>
    <td> (wire: useAdminAccess)</td>
</tr>
</tbody>
</table>

## `UPDATE` examples

<Tabs
    defaultValue="update_permissions"
    values={[
        { label: 'update_permissions', value: 'update_permissions' }
    ]}
>
<TabItem value="update_permissions">

Updates a label's permissions. If a permission for the indicated principal doesn't exist, a label permission is created, otherwise the existing permission is updated. Permissions affect the label resource as a whole, aren't revisioned, and don't require publishing.

```sql
UPDATE googleworkspace.drivelabelsv2beta.revisions_permissions
SET 
data__audience = '{{ audience }}',
data__email = '{{ email }}',
data__group = '{{ group }}',
data__name = '{{ name }}',
data__person = '{{ person }}',
data__role = '{{ role }}'
WHERE 
labels_id = '{{ labels_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND use_admin_access = {{ use_admin_access}}
RETURNING
name,
audience,
email,
group,
person,
role;
```
</TabItem>
</Tabs>
