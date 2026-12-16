--- 
title: appgroups_balance
hide_title: false
hide_table_of_contents: false
keywords:
  - appgroups_balance
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the appgroups_balance resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>appgroups_balance</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="appgroups_balance" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.appgroups_balance" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_appgroups_get_balance"
    values={[
        { label: 'organizations_appgroups_get_balance', value: 'organizations_appgroups_get_balance' }
    ]}
>
<TabItem value="organizations_appgroups_get_balance">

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
    <td><CopyableCode code="wallets" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all wallets. Each individual wallet stores the account balance for a particular currency.</td>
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
    <td><a href="#organizations_appgroups_get_balance"><CopyableCode code="organizations_appgroups_get_balance" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-appgroups_id"><code>appgroups_id</code></a></td>
    <td></td>
    <td>Gets the account balance for the AppGroup.</td>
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
<tr id="parameter-appgroups_id">
    <td><CopyableCode code="appgroups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appgroupsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_appgroups_get_balance"
    values={[
        { label: 'organizations_appgroups_get_balance', value: 'organizations_appgroups_get_balance' }
    ]}
>
<TabItem value="organizations_appgroups_get_balance">

Gets the account balance for the AppGroup.

```sql
SELECT
wallets
FROM google.apigee.appgroups_balance
WHERE organizations_id = '{{ organizations_id }}' -- required
AND appgroups_id = '{{ appgroups_id }}' -- required
;
```
</TabItem>
</Tabs>
