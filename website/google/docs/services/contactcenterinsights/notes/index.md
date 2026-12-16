--- 
title: notes
hide_title: false
hide_table_of_contents: false
keywords:
  - notes
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the notes resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.notes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list">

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
    <td>Identifier. The resource name of the note. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;/notes/&#123;note&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="assessmentNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated to the entire parent assessment. (id: GoogleCloudContactcenterinsightsV1NoteAssessmentNote)</td>
</tr>
<tr>
    <td><CopyableCode code="content" /></td>
    <td><code>string</code></td>
    <td>The note content.</td>
</tr>
<tr>
    <td><CopyableCode code="conversationTurnNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated with a conversation turn. (id: GoogleCloudContactcenterinsightsV1NoteConversationTurnNote)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the note was created.</td>
</tr>
<tr>
    <td><CopyableCode code="noteCreator" /></td>
    <td><code>object</code></td>
    <td>Output only. The user that created the note. (id: GoogleCloudContactcenterinsightsV1UserInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="qaQuestionNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated with a QA question in one of the conversation's scorecard results. (id: GoogleCloudContactcenterinsightsV1NoteQaQuestionNote)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the note was last updated.</td>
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
    <td>Identifier. The resource name of the note. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;/notes/&#123;note&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="assessmentNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated to the entire parent assessment. (id: GoogleCloudContactcenterinsightsV1NoteAssessmentNote)</td>
</tr>
<tr>
    <td><CopyableCode code="content" /></td>
    <td><code>string</code></td>
    <td>The note content.</td>
</tr>
<tr>
    <td><CopyableCode code="conversationTurnNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated with a conversation turn. (id: GoogleCloudContactcenterinsightsV1NoteConversationTurnNote)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the note was created.</td>
</tr>
<tr>
    <td><CopyableCode code="noteCreator" /></td>
    <td><code>object</code></td>
    <td>Output only. The user that created the note. (id: GoogleCloudContactcenterinsightsV1UserInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="qaQuestionNote" /></td>
    <td><code>object</code></td>
    <td>The note is associated with a QA question in one of the conversation's scorecard results. (id: GoogleCloudContactcenterinsightsV1NoteQaQuestionNote)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the note was last updated.</td>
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
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Notes.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Notes.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create Note.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create Note.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-notes_id"><code>notes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update Note.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-notes_id"><code>notes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update Note.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-notes_id"><code>notes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Note.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-notes_id"><code>notes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Note.</td>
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
<tr id="parameter-assessments_id">
    <td><CopyableCode code="assessments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assessmentsId)</td>
</tr>
<tr id="parameter-authorized_view_sets_id">
    <td><CopyableCode code="authorized_view_sets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewSetsId)</td>
</tr>
<tr id="parameter-authorized_views_id">
    <td><CopyableCode code="authorized_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewsId)</td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-notes_id">
    <td><CopyableCode code="notes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: notesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_list">

List Notes.

```sql
SELECT
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime
FROM google.contactcenterinsights.notes
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND assessments_id = '{{ assessments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

List Notes.

```sql
SELECT
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime
FROM google.contactcenterinsights.notes
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND assessments_id = '{{ assessments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_create">

Create Note.

```sql
INSERT INTO google.contactcenterinsights.notes (
data__assessmentNote,
data__content,
data__conversationTurnNote,
data__name,
data__qaQuestionNote,
locations_id,
authorized_view_sets_id,
authorized_views_id,
conversations_id,
assessments_id,
projectsId
)
SELECT 
'{{ assessmentNote }}',
'{{ content }}',
'{{ conversationTurnNote }}',
'{{ name }}',
'{{ qaQuestionNote }}',
'{{ locations_id }}',
'{{ authorized_view_sets_id }}',
'{{ authorized_views_id }}',
'{{ conversations_id }}',
'{{ assessments_id }}',
'{{ projectsId }}'
RETURNING
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime
;
```
</TabItem>
<TabItem value="create">

Create Note.

```sql
INSERT INTO google.contactcenterinsights.notes (
data__assessmentNote,
data__content,
data__conversationTurnNote,
data__name,
data__qaQuestionNote,
locations_id,
conversations_id,
assessments_id,
projectsId
)
SELECT 
'{{ assessmentNote }}',
'{{ content }}',
'{{ conversationTurnNote }}',
'{{ name }}',
'{{ qaQuestionNote }}',
'{{ locations_id }}',
'{{ conversations_id }}',
'{{ assessments_id }}',
'{{ projectsId }}'
RETURNING
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: notes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the notes resource.
    - name: authorized_view_sets_id
      value: "{{ authorized_view_sets_id }}"
      description: Required parameter for the notes resource.
    - name: authorized_views_id
      value: "{{ authorized_views_id }}"
      description: Required parameter for the notes resource.
    - name: conversations_id
      value: "{{ conversations_id }}"
      description: Required parameter for the notes resource.
    - name: assessments_id
      value: "{{ assessments_id }}"
      description: Required parameter for the notes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the notes resource.
    - name: assessmentNote
      value: "{{ assessmentNote }}"
      description: |
        The note is associated to the entire parent assessment.
    - name: content
      value: "{{ content }}"
      description: |
        The note content.
    - name: conversationTurnNote
      description: |
        The note is associated with a conversation turn.
      value:
        turnIndex: {{ turnIndex }}
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the note. Format: projects/{project}/locations/{location}/conversations/{conversation}/assessments/{assessment}/notes/{note}
    - name: qaQuestionNote
      description: |
        The note is associated with a QA question in one of the conversation's scorecard results.
      value:
        qaQuestion: "{{ qaQuestion }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_patch">

Update Note.

```sql
UPDATE google.contactcenterinsights.notes
SET 
data__assessmentNote = '{{ assessmentNote }}',
data__content = '{{ content }}',
data__conversationTurnNote = '{{ conversationTurnNote }}',
data__name = '{{ name }}',
data__qaQuestionNote = '{{ qaQuestionNote }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND notes_id = '{{ notes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime;
```
</TabItem>
<TabItem value="patch">

Update Note.

```sql
UPDATE google.contactcenterinsights.notes
SET 
data__assessmentNote = '{{ assessmentNote }}',
data__content = '{{ content }}',
data__conversationTurnNote = '{{ conversationTurnNote }}',
data__name = '{{ name }}',
data__qaQuestionNote = '{{ qaQuestionNote }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND notes_id = '{{ notes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
assessmentNote,
content,
conversationTurnNote,
createTime,
noteCreator,
qaQuestionNote,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_notes_delete">

Deletes a Note.

```sql
DELETE FROM google.contactcenterinsights.notes
WHERE locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND notes_id = '{{ notes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete">

Deletes a Note.

```sql
DELETE FROM google.contactcenterinsights.notes
WHERE locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND notes_id = '{{ notes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
