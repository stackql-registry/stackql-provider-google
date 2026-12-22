--- 
title: debugsession_data
hide_title: false
hide_table_of_contents: false
keywords:
  - debugsession_data
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the debugsession_data resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>debugsession_data</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="debugsession_data" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.debugsession_data" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_data_get"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_data_get', value: 'organizations_environments_apis_revisions_debugsessions_data_get' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_data_get">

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
    <td><CopyableCode code="completed" /></td>
    <td><code>boolean</code></td>
    <td>Flag indicating whether a transaction is completed or not</td>
</tr>
<tr>
    <td><CopyableCode code="point" /></td>
    <td><code>array</code></td>
    <td>List of debug data collected by runtime plane at various defined points in the flow.</td>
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
    <td><a href="#organizations_environments_apis_revisions_debugsessions_data_get"><CopyableCode code="organizations_environments_apis_revisions_debugsessions_data_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-debugsessions_id"><code>debugsessions_id</code></a>, <a href="#parameter-data_id"><code>data_id</code></a></td>
    <td></td>
    <td>Gets the debug data from a transaction.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_apis_revisions_debugsessions_delete_data"><CopyableCode code="organizations_environments_apis_revisions_debugsessions_delete_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-environmentsId"><code>environmentsId</code></a>, <a href="#parameter-apisId"><code>apisId</code></a>, <a href="#parameter-revisionsId"><code>revisionsId</code></a>, <a href="#parameter-debugsessionsId"><code>debugsessionsId</code></a></td>
    <td></td>
    <td>Deletes the data from a debug session. This does not cancel the debug session or prevent further data from being collected if the session is still active in runtime pods.</td>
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
<tr id="parameter-apisId">
    <td><CopyableCode code="apisId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
<tr id="parameter-data_id">
    <td><CopyableCode code="data_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataId)</td>
</tr>
<tr id="parameter-debugsessionsId">
    <td><CopyableCode code="debugsessionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-debugsessions_id">
    <td><CopyableCode code="debugsessions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: debugsessionsId)</td>
</tr>
<tr id="parameter-environmentsId">
    <td><CopyableCode code="environmentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-revisionsId">
    <td><CopyableCode code="revisionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_data_get"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_data_get', value: 'organizations_environments_apis_revisions_debugsessions_data_get' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_data_get">

Gets the debug data from a transaction.

```sql
SELECT
completed,
point
FROM google.apigee.debugsession_data
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND debugsessions_id = '{{ debugsessions_id }}' -- required
AND data_id = '{{ data_id }}' -- required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="organizations_environments_apis_revisions_debugsessions_delete_data"
    values={[
        { label: 'organizations_environments_apis_revisions_debugsessions_delete_data', value: 'organizations_environments_apis_revisions_debugsessions_delete_data' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_debugsessions_delete_data">

Deletes the data from a debug session. This does not cancel the debug session or prevent further data from being collected if the session is still active in runtime pods.

```sql
EXEC google.apigee.debugsession_data.organizations_environments_apis_revisions_debugsessions_delete_data 
@organizationsId='{{ organizationsId }}' --required, 
@environmentsId='{{ environmentsId }}' --required, 
@apisId='{{ apisId }}' --required, 
@revisionsId='{{ revisionsId }}' --required, 
@debugsessionsId='{{ debugsessionsId }}' --required
;
```
</TabItem>
</Tabs>
