--- 
title: git_repository_links_pull_request_review_comment
hide_title: false
hide_table_of_contents: false
keywords:
  - git_repository_links_pull_request_review_comment
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the git_repository_links_pull_request_review_comment resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>git_repository_links_pull_request_review_comment</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="git_repository_links_pull_request_review_comment" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.git_repository_links_pull_request_review_comment" /></td></tr>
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
    <td><a href="#add_pull_request_review_comment"><CopyableCode code="add_pull_request_review_comment" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-git_repository_links_id"><code>git_repository_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Add a review comment (inline on diff) to a Pull Request.</td>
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
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
</tr>
<tr id="parameter-git_repository_links_id">
    <td><CopyableCode code="git_repository_links_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gitRepositoryLinksId)</td>
</tr>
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
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="add_pull_request_review_comment"
    values={[
        { label: 'add_pull_request_review_comment', value: 'add_pull_request_review_comment' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_pull_request_review_comment">

Add a review comment (inline on diff) to a Pull Request.

```sql
INSERT INTO google.developerconnect.git_repository_links_pull_request_review_comment (
data__comment,
data__commitId,
data__pullRequestId,
locations_id,
connections_id,
git_repository_links_id,
projectsId
)
SELECT 
'{{ comment }}',
'{{ commitId }}',
'{{ pullRequestId }}',
'{{ locations_id }}',
'{{ connections_id }}',
'{{ git_repository_links_id }}',
'{{ projectsId }}'
RETURNING
id,
author,
body,
commitId,
createTime,
firstLine,
lastLine,
path,
side,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: git_repository_links_pull_request_review_comment
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the git_repository_links_pull_request_review_comment resource.
    - name: connections_id
      value: "{{ connections_id }}"
      description: Required parameter for the git_repository_links_pull_request_review_comment resource.
    - name: git_repository_links_id
      value: "{{ git_repository_links_id }}"
      description: Required parameter for the git_repository_links_pull_request_review_comment resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the git_repository_links_pull_request_review_comment resource.
    - name: comment
      description: |
        Required. The review comment to add. Input fields used: \`body\`, \`path\`, \`first_line\`, \`last_line\`, \`side\`.
      value:
        author: "{{ author }}"
        body: "{{ body }}"
        commitId: "{{ commitId }}"
        createTime: "{{ createTime }}"
        firstLine: {{ firstLine }}
        id: "{{ id }}"
        lastLine: {{ lastLine }}
        path: "{{ path }}"
        side: "{{ side }}"
        updateTime: "{{ updateTime }}"
    - name: commitId
      value: "{{ commitId }}"
      description: |
        Optional. The SHA of a commit in the pull request to comment on. If not specified, defaults to the HEAD commit of the pull request. Set this only to comment on a specific, known commit in the pull request.
    - name: pullRequestId
      value: "{{ pullRequestId }}"
      description: |
        Required. The ID of the Pull Request.
`}</CodeBlock>

</TabItem>
</Tabs>
