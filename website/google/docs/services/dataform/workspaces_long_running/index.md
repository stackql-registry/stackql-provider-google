--- 
title: workspaces_long_running
hide_title: false
hide_table_of_contents: false
keywords:
  - workspaces_long_running
  - dataform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workspaces_long_running resource in the google dataform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workspaces_long_running</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workspaces_long_running" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataform.workspaces_long_running" /></td></tr>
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
    <td><a href="#create_long_running"><CopyableCode code="create_long_running" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-workspace_id"><code>workspace_id</code></a></td>
    <td>Creates a new Workspace in a given Repository asynchronously.</td>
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
<tr id="parameter-workspace_id">
    <td><CopyableCode code="workspace_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workspaceId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_long_running"
    values={[
        { label: 'create_long_running', value: 'create_long_running' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_long_running">

Creates a new Workspace in a given Repository asynchronously.

```sql
INSERT INTO google.dataform.workspaces_long_running (
data__disableMoves,
data__name,
locations_id,
repositories_id,
projectsId,
workspace_id
)
SELECT 
{{ disableMoves }},
'{{ name }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}',
'{{ workspace_id }}'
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
- name: workspaces_long_running
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workspaces_long_running resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the workspaces_long_running resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workspaces_long_running resource.
    - name: disableMoves
      value: {{ disableMoves }}
      description: |
        Optional. If set to true, workspaces will not be moved if its linked Repository is moved. Instead, it will be deleted.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The workspace's name.
    - name: workspace_id
      value: "{{ workspace_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>
