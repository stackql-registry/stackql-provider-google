--- 
title: notes
hide_title: false
hide_table_of_contents: false
keywords:
  - notes
  - firebasecrashlytics
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the notes resource in the firebase firebasecrashlytics service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>notes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="notes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.firebasecrashlytics.notes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Output only. Identifier. Format: "projects/&#123;project&#125;/apps/app/issues/&#123;issue&#125;/notes/&#123;note&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>string</code></td>
    <td>Output only. The email of the author of the note.</td>
</tr>
<tr>
    <td><CopyableCode code="body" /></td>
    <td><code>string</code></td>
    <td>Immutable. The body of the note.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the note was created.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-issues_id"><code>issues_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all notes for a certain issue, sorted in descending order by timestamp.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-issues_id"><code>issues_id</code></a></td>
    <td></td>
    <td>Create a new note for an issue.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-issues_id"><code>issues_id</code></a>, <a href="#parameter-notes_id"><code>notes_id</code></a></td>
    <td></td>
    <td>Delete a note by its name.</td>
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
<tr id="parameter-apps_id">
    <td><CopyableCode code="apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appsId)</td>
</tr>
<tr id="parameter-issues_id">
    <td><CopyableCode code="issues_id" /></td>
    <td><code>string</code></td>
    <td> (wire: issuesId)</td>
</tr>
<tr id="parameter-notes_id">
    <td><CopyableCode code="notes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: notesId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List all notes for a certain issue, sorted in descending order by timestamp.

```sql
SELECT
name,
author,
body,
createTime
FROM firebase.firebasecrashlytics.notes
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND issues_id = '{{ issues_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new note for an issue.

```sql
INSERT INTO firebase.firebasecrashlytics.notes (
data__body,
projects_id,
apps_id,
issues_id
)
SELECT 
'{{ body }}',
'{{ projects_id }}',
'{{ apps_id }}',
'{{ issues_id }}'
RETURNING
name,
author,
body,
createTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: notes
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the notes resource.
    - name: apps_id
      value: "{{ apps_id }}"
      description: Required parameter for the notes resource.
    - name: issues_id
      value: "{{ issues_id }}"
      description: Required parameter for the notes resource.
    - name: body
      value: "{{ body }}"
      description: |
        Immutable. The body of the note.
`}</CodeBlock>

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

Delete a note by its name.

```sql
DELETE FROM firebase.firebasecrashlytics.notes
WHERE projects_id = '{{ projects_id }}' --required
AND apps_id = '{{ apps_id }}' --required
AND issues_id = '{{ issues_id }}' --required
AND notes_id = '{{ notes_id }}' --required
;
```
</TabItem>
</Tabs>
