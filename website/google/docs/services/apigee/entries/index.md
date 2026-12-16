--- 
title: entries
hide_title: false
hide_table_of_contents: false
keywords:
  - entries
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entries resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.entries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_apis_keyvaluemaps_entries_get"
    values={[
        { label: 'organizations_apis_keyvaluemaps_entries_get', value: 'organizations_apis_keyvaluemaps_entries_get' },
        { label: 'organizations_environments_keyvaluemaps_entries_get', value: 'organizations_environments_keyvaluemaps_entries_get' },
        { label: 'organizations_apis_keyvaluemaps_entries_list', value: 'organizations_apis_keyvaluemaps_entries_list' },
        { label: 'organizations_environments_keyvaluemaps_entries_list', value: 'organizations_environments_keyvaluemaps_entries_list' },
        { label: 'organizations_keyvaluemaps_entries_get', value: 'organizations_keyvaluemaps_entries_get' },
        { label: 'organizations_keyvaluemaps_entries_list', value: 'organizations_keyvaluemaps_entries_list' }
    ]}
>
<TabItem value="organizations_apis_keyvaluemaps_entries_get">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_get">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_apis_keyvaluemaps_entries_list">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_list">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_get">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_list">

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
    <td>Resource URI that can be used to identify the scope of the key value map entries.</td>
</tr>
<tr>
    <td><CopyableCode code="value" /></td>
    <td><code>string</code></td>
    <td>Required. Data or payload that is being retrieved and associated with the unique key.</td>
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
    <td><a href="#organizations_apis_keyvaluemaps_entries_get"><CopyableCode code="organizations_apis_keyvaluemaps_entries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_keyvaluemaps_entries_get"><CopyableCode code="organizations_environments_keyvaluemaps_entries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_apis_keyvaluemaps_entries_list"><CopyableCode code="organizations_apis_keyvaluemaps_entries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_keyvaluemaps_entries_list"><CopyableCode code="organizations_environments_keyvaluemaps_entries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_keyvaluemaps_entries_get"><CopyableCode code="organizations_keyvaluemaps_entries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_keyvaluemaps_entries_list"><CopyableCode code="organizations_keyvaluemaps_entries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_apis_keyvaluemaps_entries_create"><CopyableCode code="organizations_apis_keyvaluemaps_entries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td></td>
    <td>Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_keyvaluemaps_entries_create"><CopyableCode code="organizations_environments_keyvaluemaps_entries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td></td>
    <td>Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_keyvaluemaps_entries_create"><CopyableCode code="organizations_keyvaluemaps_entries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a></td>
    <td></td>
    <td>Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_apis_keyvaluemaps_entries_update"><CopyableCode code="organizations_apis_keyvaluemaps_entries_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Update key value entry scoped to an organization, environment, or API proxy for an existing key.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_keyvaluemaps_entries_update"><CopyableCode code="organizations_environments_keyvaluemaps_entries_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Update key value entry scoped to an organization, environment, or API proxy for an existing key.</td>
</tr>
<tr>
    <td><a href="#organizations_keyvaluemaps_entries_update"><CopyableCode code="organizations_keyvaluemaps_entries_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Update key value entry scoped to an organization, environment, or API proxy for an existing key.</td>
</tr>
<tr>
    <td><a href="#organizations_apis_keyvaluemaps_entries_delete"><CopyableCode code="organizations_apis_keyvaluemaps_entries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_keyvaluemaps_entries_delete"><CopyableCode code="organizations_environments_keyvaluemaps_entries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.</td>
</tr>
<tr>
    <td><a href="#organizations_keyvaluemaps_entries_delete"><CopyableCode code="organizations_keyvaluemaps_entries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-keyvaluemaps_id"><code>keyvaluemaps_id</code></a>, <a href="#parameter-entries_id"><code>entries_id</code></a></td>
    <td></td>
    <td>Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.</td>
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
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
<tr id="parameter-entries_id">
    <td><CopyableCode code="entries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entriesId)</td>
</tr>
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-keyvaluemaps_id">
    <td><CopyableCode code="keyvaluemaps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: keyvaluemapsId)</td>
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
    defaultValue="organizations_apis_keyvaluemaps_entries_get"
    values={[
        { label: 'organizations_apis_keyvaluemaps_entries_get', value: 'organizations_apis_keyvaluemaps_entries_get' },
        { label: 'organizations_environments_keyvaluemaps_entries_get', value: 'organizations_environments_keyvaluemaps_entries_get' },
        { label: 'organizations_apis_keyvaluemaps_entries_list', value: 'organizations_apis_keyvaluemaps_entries_list' },
        { label: 'organizations_environments_keyvaluemaps_entries_list', value: 'organizations_environments_keyvaluemaps_entries_list' },
        { label: 'organizations_keyvaluemaps_entries_get', value: 'organizations_keyvaluemaps_entries_get' },
        { label: 'organizations_keyvaluemaps_entries_list', value: 'organizations_keyvaluemaps_entries_list' }
    ]}
>
<TabItem value="organizations_apis_keyvaluemaps_entries_get">

Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND entries_id = '{{ entries_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_get">

Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND entries_id = '{{ entries_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_apis_keyvaluemaps_entries_list">

Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_list">

Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_get">

Get the key value entry value for a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND entries_id = '{{ entries_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_list">

Lists key value entries for key values maps scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
SELECT
name,
value
FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_apis_keyvaluemaps_entries_create"
    values={[
        { label: 'organizations_apis_keyvaluemaps_entries_create', value: 'organizations_apis_keyvaluemaps_entries_create' },
        { label: 'organizations_environments_keyvaluemaps_entries_create', value: 'organizations_environments_keyvaluemaps_entries_create' },
        { label: 'organizations_keyvaluemaps_entries_create', value: 'organizations_keyvaluemaps_entries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_apis_keyvaluemaps_entries_create">

Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
INSERT INTO google.apigee.entries (
data__name,
data__value,
organizations_id,
apis_id,
keyvaluemaps_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ organizations_id }}',
'{{ apis_id }}',
'{{ keyvaluemaps_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_create">

Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
INSERT INTO google.apigee.entries (
data__name,
data__value,
organizations_id,
environments_id,
keyvaluemaps_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ organizations_id }}',
'{{ environments_id }}',
'{{ keyvaluemaps_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_create">

Creates key value entries in a key value map scoped to an organization, environment, or API proxy. **Note**: Supported for Apigee hybrid 1.8.x and higher.

```sql
INSERT INTO google.apigee.entries (
data__name,
data__value,
organizations_id,
keyvaluemaps_id
)
SELECT 
'{{ name }}',
'{{ value }}',
'{{ organizations_id }}',
'{{ keyvaluemaps_id }}'
RETURNING
name,
value
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: entries
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the entries resource.
    - name: apis_id
      value: "{{ apis_id }}"
      description: Required parameter for the entries resource.
    - name: keyvaluemaps_id
      value: "{{ keyvaluemaps_id }}"
      description: Required parameter for the entries resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the entries resource.
    - name: name
      value: "{{ name }}"
      description: |
        Resource URI that can be used to identify the scope of the key value map entries.
    - name: value
      value: "{{ value }}"
      description: |
        Required. Data or payload that is being retrieved and associated with the unique key.
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="organizations_apis_keyvaluemaps_entries_update"
    values={[
        { label: 'organizations_apis_keyvaluemaps_entries_update', value: 'organizations_apis_keyvaluemaps_entries_update' },
        { label: 'organizations_environments_keyvaluemaps_entries_update', value: 'organizations_environments_keyvaluemaps_entries_update' },
        { label: 'organizations_keyvaluemaps_entries_update', value: 'organizations_keyvaluemaps_entries_update' }
    ]}
>
<TabItem value="organizations_apis_keyvaluemaps_entries_update">

Update key value entry scoped to an organization, environment, or API proxy for an existing key.

```sql
REPLACE google.apigee.entries
SET 
data__name = '{{ name }}',
data__value = '{{ value }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
RETURNING
name,
value;
```
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_update">

Update key value entry scoped to an organization, environment, or API proxy for an existing key.

```sql
REPLACE google.apigee.entries
SET 
data__name = '{{ name }}',
data__value = '{{ value }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
RETURNING
name,
value;
```
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_update">

Update key value entry scoped to an organization, environment, or API proxy for an existing key.

```sql
REPLACE google.apigee.entries
SET 
data__name = '{{ name }}',
data__value = '{{ value }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
RETURNING
name,
value;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_apis_keyvaluemaps_entries_delete"
    values={[
        { label: 'organizations_apis_keyvaluemaps_entries_delete', value: 'organizations_apis_keyvaluemaps_entries_delete' },
        { label: 'organizations_environments_keyvaluemaps_entries_delete', value: 'organizations_environments_keyvaluemaps_entries_delete' },
        { label: 'organizations_keyvaluemaps_entries_delete', value: 'organizations_keyvaluemaps_entries_delete' }
    ]}
>
<TabItem value="organizations_apis_keyvaluemaps_entries_delete">

Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.

```sql
DELETE FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_environments_keyvaluemaps_entries_delete">

Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.

```sql
DELETE FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_keyvaluemaps_entries_delete">

Deletes a key value entry from a key value map scoped to an organization, environment, or API proxy. **Notes:** * After you delete the key value entry, the policy consuming the entry will continue to function with its cached values for a few minutes. This is expected behavior. * Supported for Apigee hybrid 1.8.x and higher.

```sql
DELETE FROM google.apigee.entries
WHERE organizations_id = '{{ organizations_id }}' --required
AND keyvaluemaps_id = '{{ keyvaluemaps_id }}' --required
AND entries_id = '{{ entries_id }}' --required
;
```
</TabItem>
</Tabs>
