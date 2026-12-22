--- 
title: features
hide_title: false
hide_table_of_contents: false
keywords:
  - features
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the features resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>features</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="features" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.features" /></td></tr>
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
    <td>The name of the feature.</td>
</tr>
<tr>
    <td><CopyableCode code="etags" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Kind of resource this is. (default: admin#directory#resources#features#Feature)</td>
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
    <td>The name of the feature.</td>
</tr>
<tr>
    <td><CopyableCode code="etags" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Kind of resource this is. (default: admin#directory#resources#features#Feature)</td>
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
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-feature_key"><code>feature_key</code></a></td>
    <td></td>
    <td>Retrieves a feature.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Retrieves a list of features for an account.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a></td>
    <td></td>
    <td>Inserts a feature.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-feature_key"><code>feature_key</code></a></td>
    <td></td>
    <td>Patches a feature.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-feature_key"><code>feature_key</code></a></td>
    <td></td>
    <td>Updates a feature.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-feature_key"><code>feature_key</code></a></td>
    <td></td>
    <td>Deletes a feature.</td>
</tr>
<tr>
    <td><a href="#rename"><CopyableCode code="rename" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-oldName"><code>oldName</code></a></td>
    <td></td>
    <td>Renames a feature.</td>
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
<tr id="parameter-customer">
    <td><CopyableCode code="customer" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-feature_key">
    <td><CopyableCode code="feature_key" /></td>
    <td><code>string</code></td>
    <td> (wire: featureKey)</td>
</tr>
<tr id="parameter-oldName">
    <td><CopyableCode code="oldName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Retrieves a feature.

```sql
SELECT
name,
etags,
kind
FROM googleadmin.directory.features
WHERE customer = '{{ customer }}' -- required
AND feature_key = '{{ feature_key }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of features for an account.

```sql
SELECT
name,
etags,
kind
FROM googleadmin.directory.features
WHERE customer = '{{ customer }}' -- required
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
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

Inserts a feature.

```sql
INSERT INTO googleadmin.directory.features (
data__etags,
data__kind,
data__name,
customer
)
SELECT 
'{{ etags }}',
'{{ kind }}',
'{{ name }}',
'{{ customer }}'
RETURNING
name,
etags,
kind
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: features
  props:
    - name: customer
      value: "{{ customer }}"
      description: Required parameter for the features resource.
    - name: etags
      value: "{{ etags }}"
      description: |
        ETag of the resource.
    - name: kind
      value: "{{ kind }}"
      description: |
        Kind of resource this is.
      default: admin#directory#resources#features#Feature
    - name: name
      value: "{{ name }}"
      description: |
        The name of the feature.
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

Patches a feature.

```sql
UPDATE googleadmin.directory.features
SET 
data__etags = '{{ etags }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}'
WHERE 
customer = '{{ customer }}' --required
AND feature_key = '{{ feature_key }}' --required
RETURNING
name,
etags,
kind;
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

Updates a feature.

```sql
REPLACE googleadmin.directory.features
SET 
data__etags = '{{ etags }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}'
WHERE 
customer = '{{ customer }}' --required
AND feature_key = '{{ feature_key }}' --required
RETURNING
name,
etags,
kind;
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

Deletes a feature.

```sql
DELETE FROM googleadmin.directory.features
WHERE customer = '{{ customer }}' --required
AND feature_key = '{{ feature_key }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="rename"
    values={[
        { label: 'rename', value: 'rename' }
    ]}
>
<TabItem value="rename">

Renames a feature.

```sql
EXEC googleadmin.directory.features.rename 
@customer='{{ customer }}' --required, 
@oldName='{{ oldName }}' --required 
@@json=
'{
"newName": "{{ newName }}"
}'
;
```
</TabItem>
</Tabs>
