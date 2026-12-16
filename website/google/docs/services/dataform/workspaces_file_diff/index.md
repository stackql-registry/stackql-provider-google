--- 
title: workspaces_file_diff
hide_title: false
hide_table_of_contents: false
keywords:
  - workspaces_file_diff
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workspaces_file_diff resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workspaces_file_diff</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workspaces_file_diff" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.workspaces_file_diff" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_file_diff"
    values={[
        { label: 'fetch_file_diff', value: 'fetch_file_diff' }
    ]}
>
<TabItem value="fetch_file_diff">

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
    <td><CopyableCode code="formattedDiff" /></td>
    <td><code>string</code></td>
    <td>The raw formatted Git diff for the file.</td>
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
    <td><a href="#fetch_file_diff"><CopyableCode code="fetch_file_diff" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-workspaces_id"><code>workspaces_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-path"><code>path</code></a></td>
    <td>Fetches Git diff for an uncommitted file in a Workspace.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-workspaces_id">
    <td><CopyableCode code="workspaces_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workspacesId)</td>
</tr>
<tr id="parameter-path">
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_file_diff"
    values={[
        { label: 'fetch_file_diff', value: 'fetch_file_diff' }
    ]}
>
<TabItem value="fetch_file_diff">

Fetches Git diff for an uncommitted file in a Workspace.

```sql
SELECT
formattedDiff
FROM google.dataform.workspaces_file_diff
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND workspaces_id = '{{ workspaces_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND path = '{{ path }}'
;
```
</TabItem>
</Tabs>
