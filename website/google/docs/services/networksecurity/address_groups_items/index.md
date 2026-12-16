--- 
title: address_groups_items
hide_title: false
hide_table_of_contents: false
keywords:
  - address_groups_items
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the address_groups_items resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>address_groups_items</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="address_groups_items" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.address_groups_items" /></td></tr>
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
    <td><a href="#organizations_locations_address_groups_add_items"><CopyableCode code="organizations_locations_address_groups_add_items" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a></td>
    <td></td>
    <td>Adds items to an address group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_add_items"><CopyableCode code="projects_locations_address_groups_add_items" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Adds items to an address group.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_address_groups_remove_items"><CopyableCode code="organizations_locations_address_groups_remove_items" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a></td>
    <td></td>
    <td>Removes items from an address group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_address_groups_remove_items"><CopyableCode code="projects_locations_address_groups_remove_items" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-address_groups_id"><code>address_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Removes items from an address group.</td>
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
<tr id="parameter-address_groups_id">
    <td><CopyableCode code="address_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: addressGroupsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_address_groups_add_items"
    values={[
        { label: 'organizations_locations_address_groups_add_items', value: 'organizations_locations_address_groups_add_items' },
        { label: 'projects_locations_address_groups_add_items', value: 'projects_locations_address_groups_add_items' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_address_groups_add_items">

Adds items to an address group.

```sql
INSERT INTO google.networksecurity.address_groups_items (
data__items,
data__requestId,
organizations_id,
locations_id,
address_groups_id
)
SELECT 
'{{ items }}',
'{{ requestId }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ address_groups_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_add_items">

Adds items to an address group.

```sql
INSERT INTO google.networksecurity.address_groups_items (
data__items,
data__requestId,
locations_id,
address_groups_id,
projectsId
)
SELECT 
'{{ items }}',
'{{ requestId }}',
'{{ locations_id }}',
'{{ address_groups_id }}',
'{{ projectsId }}'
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
- name: address_groups_items
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the address_groups_items resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the address_groups_items resource.
    - name: address_groups_id
      value: "{{ address_groups_id }}"
      description: Required parameter for the address_groups_items resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the address_groups_items resource.
    - name: items
      value:
        - "{{ items }}"
      description: |
        Required. List of items to add.
    - name: requestId
      value: "{{ requestId }}"
      description: |
        Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_address_groups_remove_items"
    values={[
        { label: 'organizations_locations_address_groups_remove_items', value: 'organizations_locations_address_groups_remove_items' },
        { label: 'projects_locations_address_groups_remove_items', value: 'projects_locations_address_groups_remove_items' }
    ]}
>
<TabItem value="organizations_locations_address_groups_remove_items">

Removes items from an address group.

```sql
DELETE FROM google.networksecurity.address_groups_items
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_address_groups_remove_items">

Removes items from an address group.

```sql
DELETE FROM google.networksecurity.address_groups_items
WHERE locations_id = '{{ locations_id }}' --required
AND address_groups_id = '{{ address_groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
