--- 
title: caches
hide_title: false
hide_table_of_contents: false
keywords:
  - caches
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the caches resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>caches</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="caches" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.caches" /></td></tr>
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
    <td><a href="#organizations_environments_caches_delete"><CopyableCode code="organizations_environments_caches_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-caches_id"><code>caches_id</code></a></td>
    <td></td>
    <td>Deletes a cache.</td>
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
<tr id="parameter-caches_id">
    <td><CopyableCode code="caches_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cachesId)</td>
</tr>
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
</tbody>
</table>

## `DELETE` examples

<Tabs
    defaultValue="organizations_environments_caches_delete"
    values={[
        { label: 'organizations_environments_caches_delete', value: 'organizations_environments_caches_delete' }
    ]}
>
<TabItem value="organizations_environments_caches_delete">

Deletes a cache.

```sql
DELETE FROM google.apigee.caches
WHERE organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND caches_id = '{{ caches_id }}' --required
;
```
</TabItem>
</Tabs>
