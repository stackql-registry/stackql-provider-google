--- 
title: group_aliases
hide_title: false
hide_table_of_contents: false
keywords:
  - group_aliases
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the group_aliases resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>group_aliases</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="group_aliases" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.group_aliases" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><CopyableCode code="aliases" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: admin#directory#aliases)</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Lists all aliases for a group.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a></td>
    <td></td>
    <td>Adds an alias for the group.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-group_key"><code>group_key</code></a>, <a href="#parameter-alias"><code>alias</code></a></td>
    <td></td>
    <td>Removes an alias.</td>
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
<tr id="parameter-alias">
    <td><CopyableCode code="alias" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-group_key">
    <td><CopyableCode code="group_key" /></td>
    <td><code>string</code></td>
    <td> (wire: groupKey)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists all aliases for a group.

```sql
SELECT
aliases,
etag,
kind
FROM googleadmin.directory.group_aliases
WHERE group_key = '{{ group_key }}' -- required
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

Adds an alias for the group.

```sql
INSERT INTO googleadmin.directory.group_aliases (
data__alias,
data__etag,
data__id,
data__kind,
data__primaryEmail,
group_key
)
SELECT 
'{{ alias }}',
'{{ etag }}',
'{{ id }}',
'{{ kind }}',
'{{ primaryEmail }}',
'{{ group_key }}'
RETURNING
id,
alias,
etag,
kind,
primaryEmail
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: group_aliases
  props:
    - name: group_key
      value: "{{ group_key }}"
      description: Required parameter for the group_aliases resource.
    - name: alias
      value: "{{ alias }}"
    - name: etag
      value: "{{ etag }}"
    - name: id
      value: "{{ id }}"
    - name: kind
      value: "{{ kind }}"
      default: admin#directory#alias
    - name: primaryEmail
      value: "{{ primaryEmail }}"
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

Removes an alias.

```sql
DELETE FROM googleadmin.directory.group_aliases
WHERE group_key = '{{ group_key }}' --required
AND alias = '{{ alias }}' --required
;
```
</TabItem>
</Tabs>
