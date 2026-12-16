--- 
title: internal_operator_session
hide_title: false
hide_table_of_contents: false
keywords:
  - internal_operator_session
  - geminicloudassist
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the internal_operator_session resource in the google geminicloudassist service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>internal_operator_session</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="internal_operator_session" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.geminicloudassist.internal_operator_session" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_operator_session"
    values={[
        { label: 'fetch_operator_session', value: 'fetch_operator_session' }
    ]}
>
<TabItem value="fetch_operator_session">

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
    <td><CopyableCode code="activeTaskId" /></td>
    <td><code>string</code></td>
    <td>The ID of the in-progress turn, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Token for the next page of turns. Empty if there are no more turns.</td>
</tr>
<tr>
    <td><CopyableCode code="session" /></td>
    <td><code>object</code></td>
    <td>Session metadata. (id: OperatorSessionSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="turns" /></td>
    <td><code>array</code></td>
    <td>One page of the session's turns, oldest first.</td>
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
    <td><a href="#fetch_operator_session"><CopyableCode code="fetch_operator_session" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td></td>
    <td>Calls the get_session tool.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_operator_session"
    values={[
        { label: 'fetch_operator_session', value: 'fetch_operator_session' }
    ]}
>
<TabItem value="fetch_operator_session">

Calls the get_session tool.

```sql
SELECT
activeTaskId,
nextPageToken,
session,
turns
FROM google.geminicloudassist.internal_operator_session
;
```
</TabItem>
</Tabs>
