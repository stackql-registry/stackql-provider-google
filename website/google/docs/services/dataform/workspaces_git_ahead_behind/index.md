--- 
title: workspaces_git_ahead_behind
hide_title: false
hide_table_of_contents: false
keywords:
  - workspaces_git_ahead_behind
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workspaces_git_ahead_behind resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workspaces_git_ahead_behind</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workspaces_git_ahead_behind" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.workspaces_git_ahead_behind" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_git_ahead_behind"
    values={[
        { label: 'fetch_git_ahead_behind', value: 'fetch_git_ahead_behind' }
    ]}
>
<TabItem value="fetch_git_ahead_behind">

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
    <td><CopyableCode code="commitsAhead" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of commits in the remote branch that are not in the workspace.</td>
</tr>
<tr>
    <td><CopyableCode code="commitsBehind" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of commits in the workspace that are not in the remote branch.</td>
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
    <td><a href="#fetch_git_ahead_behind"><CopyableCode code="fetch_git_ahead_behind" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-workspaces_id"><code>workspaces_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-remote_branch"><code>remote_branch</code></a></td>
    <td>Fetches Git ahead/behind against a remote branch.</td>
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
<tr id="parameter-remote_branch">
    <td><CopyableCode code="remote_branch" /></td>
    <td><code>string</code></td>
    <td> (wire: remoteBranch)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_git_ahead_behind"
    values={[
        { label: 'fetch_git_ahead_behind', value: 'fetch_git_ahead_behind' }
    ]}
>
<TabItem value="fetch_git_ahead_behind">

Fetches Git ahead/behind against a remote branch.

```sql
SELECT
commitsAhead,
commitsBehind
FROM google.dataform.workspaces_git_ahead_behind
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND workspaces_id = '{{ workspaces_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND remote_branch = '{{ remote_branch }}'
;
```
</TabItem>
</Tabs>
