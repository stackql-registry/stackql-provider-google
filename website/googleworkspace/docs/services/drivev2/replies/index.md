--- 
title: replies
hide_title: false
hide_table_of_contents: false
keywords:
  - replies
  - drivev2
  - googleworkspace
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the replies resource in the googleworkspace drivev2 service using SQL"
custom_edit_url: null
image: /img/stackql-googleworkspace-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>replies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="replies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleworkspace.drivev2.replies" /></td></tr>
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
    <td><CopyableCode code="author" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="content" /></td>
    <td><code>string</code></td>
    <td>The plain text content used to create this reply. This is not HTML safe and should only be used as a starting point to make edits to a reply's content. This field is required on inserts if no verb is specified (resolve/reopen).</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The date when this reply was first created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Whether this reply has been deleted. If a reply has been deleted the content will be cleared and this will only represent a reply that once existed.</td>
</tr>
<tr>
    <td><CopyableCode code="htmlContent" /></td>
    <td><code>string</code></td>
    <td>HTML formatted content for this reply.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always drive#commentReply. (default: drive#commentReply)</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The date when this reply was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="replyId" /></td>
    <td><code>string</code></td>
    <td>The ID of the reply.</td>
</tr>
<tr>
    <td><CopyableCode code="verb" /></td>
    <td><code>string</code></td>
    <td>The action this reply performed to the parent comment. When creating a new reply this is the action to be perform tSo the parent comment. Possible values are: * `resolve` - To resolve a comment. * `reopen` - To reopen (un-resolve) a comment.</td>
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
    <td><CopyableCode code="author" /></td>
    <td><code>object</code></td>
    <td>Information about a Drive user. (id: User)</td>
</tr>
<tr>
    <td><CopyableCode code="content" /></td>
    <td><code>string</code></td>
    <td>The plain text content used to create this reply. This is not HTML safe and should only be used as a starting point to make edits to a reply's content. This field is required on inserts if no verb is specified (resolve/reopen).</td>
</tr>
<tr>
    <td><CopyableCode code="createdDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The date when this reply was first created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Whether this reply has been deleted. If a reply has been deleted the content will be cleared and this will only represent a reply that once existed.</td>
</tr>
<tr>
    <td><CopyableCode code="htmlContent" /></td>
    <td><code>string</code></td>
    <td>HTML formatted content for this reply.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>This is always drive#commentReply. (default: drive#commentReply)</td>
</tr>
<tr>
    <td><CopyableCode code="modifiedDate" /></td>
    <td><code>string (date-time)</code></td>
    <td>The date when this reply was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="replyId" /></td>
    <td><code>string</code></td>
    <td>The ID of the reply.</td>
</tr>
<tr>
    <td><CopyableCode code="verb" /></td>
    <td><code>string</code></td>
    <td>The action this reply performed to the parent comment. When creating a new reply this is the action to be perform tSo the parent comment. Possible values are: * `resolve` - To resolve a comment. * `reopen` - To reopen (un-resolve) a comment.</td>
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
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a>, <a href="#parameter-reply_id"><code>reply_id</code></a></td>
    <td><a href="#parameter-include_deleted"><code>include_deleted</code></a></td>
    <td>Gets a reply.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a></td>
    <td><a href="#parameter-include_deleted"><code>include_deleted</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all of the replies to a comment.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a></td>
    <td></td>
    <td>Creates a new reply to the given comment.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a>, <a href="#parameter-reply_id"><code>reply_id</code></a></td>
    <td></td>
    <td>Updates an existing reply.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a>, <a href="#parameter-reply_id"><code>reply_id</code></a></td>
    <td></td>
    <td>Updates an existing reply.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-file_id"><code>file_id</code></a>, <a href="#parameter-comment_id"><code>comment_id</code></a>, <a href="#parameter-reply_id"><code>reply_id</code></a></td>
    <td></td>
    <td>Deletes a reply.</td>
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
<tr id="parameter-comment_id">
    <td><CopyableCode code="comment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: commentId)</td>
</tr>
<tr id="parameter-file_id">
    <td><CopyableCode code="file_id" /></td>
    <td><code>string</code></td>
    <td> (wire: fileId)</td>
</tr>
<tr id="parameter-reply_id">
    <td><CopyableCode code="reply_id" /></td>
    <td><code>string</code></td>
    <td> (wire: replyId)</td>
</tr>
<tr id="parameter-include_deleted">
    <td><CopyableCode code="include_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeDeleted)</td>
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

Gets a reply.

```sql
SELECT
author,
content,
createdDate,
deleted,
htmlContent,
kind,
modifiedDate,
replyId,
verb
FROM googleworkspace.drivev2.replies
WHERE file_id = '{{ file_id }}' -- required
AND comment_id = '{{ comment_id }}' -- required
AND reply_id = '{{ reply_id }}' -- required
AND include_deleted = '{{ include_deleted }}'
;
```
</TabItem>
<TabItem value="list">

Lists all of the replies to a comment.

```sql
SELECT
author,
content,
createdDate,
deleted,
htmlContent,
kind,
modifiedDate,
replyId,
verb
FROM googleworkspace.drivev2.replies
WHERE file_id = '{{ file_id }}' -- required
AND comment_id = '{{ comment_id }}' -- required
AND include_deleted = '{{ include_deleted }}'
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

Creates a new reply to the given comment.

```sql
INSERT INTO googleworkspace.drivev2.replies (
data__author,
data__content,
data__createdDate,
data__deleted,
data__htmlContent,
data__kind,
data__modifiedDate,
data__replyId,
data__verb,
file_id,
comment_id
)
SELECT 
'{{ author }}',
'{{ content }}',
'{{ createdDate }}',
{{ deleted }},
'{{ htmlContent }}',
'{{ kind }}',
'{{ modifiedDate }}',
'{{ replyId }}',
'{{ verb }}',
'{{ file_id }}',
'{{ comment_id }}'
RETURNING
author,
content,
createdDate,
deleted,
htmlContent,
kind,
modifiedDate,
replyId,
verb
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: replies
  props:
    - name: file_id
      value: "{{ file_id }}"
      description: Required parameter for the replies resource.
    - name: comment_id
      value: "{{ comment_id }}"
      description: Required parameter for the replies resource.
    - name: author
      description: |
        Information about a Drive user.
      value:
        displayName: "{{ displayName }}"
        emailAddress: "{{ emailAddress }}"
        isAuthenticatedUser: {{ isAuthenticatedUser }}
        kind: "{{ kind }}"
        permissionId: "{{ permissionId }}"
        picture:
          url: "{{ url }}"
    - name: content
      value: "{{ content }}"
      description: |
        The plain text content used to create this reply. This is not HTML safe and should only be used as a starting point to make edits to a reply's content. This field is required on inserts if no verb is specified (resolve/reopen).
    - name: createdDate
      value: "{{ createdDate }}"
      description: |
        The date when this reply was first created.
    - name: deleted
      value: {{ deleted }}
      description: |
        Whether this reply has been deleted. If a reply has been deleted the content will be cleared and this will only represent a reply that once existed.
    - name: htmlContent
      value: "{{ htmlContent }}"
      description: |
        HTML formatted content for this reply.
    - name: kind
      value: "{{ kind }}"
      description: |
        This is always drive#commentReply.
      default: drive#commentReply
    - name: modifiedDate
      value: "{{ modifiedDate }}"
      description: |
        The date when this reply was last modified.
    - name: replyId
      value: "{{ replyId }}"
      description: |
        The ID of the reply.
    - name: verb
      value: "{{ verb }}"
      description: |
        The action this reply performed to the parent comment. When creating a new reply this is the action to be perform tSo the parent comment. Possible values are: * \`resolve\` - To resolve a comment. * \`reopen\` - To reopen (un-resolve) a comment.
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

Updates an existing reply.

```sql
UPDATE googleworkspace.drivev2.replies
SET 
data__author = '{{ author }}',
data__content = '{{ content }}',
data__createdDate = '{{ createdDate }}',
data__deleted = {{ deleted }},
data__htmlContent = '{{ htmlContent }}',
data__kind = '{{ kind }}',
data__modifiedDate = '{{ modifiedDate }}',
data__replyId = '{{ replyId }}',
data__verb = '{{ verb }}'
WHERE 
file_id = '{{ file_id }}' --required
AND comment_id = '{{ comment_id }}' --required
AND reply_id = '{{ reply_id }}' --required
RETURNING
author,
content,
createdDate,
deleted,
htmlContent,
kind,
modifiedDate,
replyId,
verb;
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

Updates an existing reply.

```sql
REPLACE googleworkspace.drivev2.replies
SET 
data__author = '{{ author }}',
data__content = '{{ content }}',
data__createdDate = '{{ createdDate }}',
data__deleted = {{ deleted }},
data__htmlContent = '{{ htmlContent }}',
data__kind = '{{ kind }}',
data__modifiedDate = '{{ modifiedDate }}',
data__replyId = '{{ replyId }}',
data__verb = '{{ verb }}'
WHERE 
file_id = '{{ file_id }}' --required
AND comment_id = '{{ comment_id }}' --required
AND reply_id = '{{ reply_id }}' --required
RETURNING
author,
content,
createdDate,
deleted,
htmlContent,
kind,
modifiedDate,
replyId,
verb;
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

Deletes a reply.

```sql
DELETE FROM googleworkspace.drivev2.replies
WHERE file_id = '{{ file_id }}' --required
AND comment_id = '{{ comment_id }}' --required
AND reply_id = '{{ reply_id }}' --required
;
```
</TabItem>
</Tabs>
