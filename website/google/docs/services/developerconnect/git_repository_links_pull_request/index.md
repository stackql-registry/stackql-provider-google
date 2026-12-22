--- 
title: git_repository_links_pull_request
hide_title: false
hide_table_of_contents: false
keywords:
  - git_repository_links_pull_request
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the git_repository_links_pull_request resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>git_repository_links_pull_request</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="git_repository_links_pull_request" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.git_repository_links_pull_request" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_pull_request"
    values={[
        { label: 'fetch_pull_request', value: 'fetch_pull_request' }
    ]}
>
<TabItem value="fetch_pull_request">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Optional. The ID of the PR, assigned by the SCM provider (for example, "45"). Ignored by `OpenGitRepositoryLinkPullRequest`.</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>string</code></td>
    <td>Output only. The username of the author.</td>
</tr>
<tr>
    <td><CopyableCode code="baseRef" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the target (base) branch that the changes are merged into.</td>
</tr>
<tr>
    <td><CopyableCode code="body" /></td>
    <td><code>string</code></td>
    <td>Optional. The body description of the PR.</td>
</tr>
<tr>
    <td><CopyableCode code="closeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the PR was closed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the PR was created.</td>
</tr>
<tr>
    <td><CopyableCode code="declineTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the PR was declined. Only set for SCM providers that support declining pull requests. Never set for GitHub, GitHub Enterprise, GitLab, or GitLab Enterprise, where a pull request closed without being merged is `CLOSED`.</td>
</tr>
<tr>
    <td><CopyableCode code="headRef" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the source (head) branch that contains the changes.</td>
</tr>
<tr>
    <td><CopyableCode code="htmlUrl" /></td>
    <td><code>string</code></td>
    <td>Output only. The HTML URL of the pull request on the SCM provider.</td>
</tr>
<tr>
    <td><CopyableCode code="mergeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the PR was merged.</td>
</tr>
<tr>
    <td><CopyableCode code="mergeability" /></td>
    <td><code>string</code></td>
    <td>Output only. The mergeability state of the pull request. (MERGEABILITY_UNSPECIFIED, MERGEABLE, CONFLICTING, COMPUTING)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the PR. (STATE_UNSPECIFIED, OPEN, CLOSED, MERGED, DECLINED)</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Required. The title of the PR.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the PR was updated.</td>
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
    <td><a href="#fetch_pull_request"><CopyableCode code="fetch_pull_request" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-git_repository_links_id"><code>git_repository_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-pull_request_id"><code>pull_request_id</code></a></td>
    <td>Fetch Pull Request details from a Git repository link.</td>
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
<tr id="parameter-pull_request_id">
    <td><CopyableCode code="pull_request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: pullRequestId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_pull_request"
    values={[
        { label: 'fetch_pull_request', value: 'fetch_pull_request' }
    ]}
>
<TabItem value="fetch_pull_request">

Fetch Pull Request details from a Git repository link.

```sql
SELECT
id,
author,
baseRef,
body,
closeTime,
createTime,
declineTime,
headRef,
htmlUrl,
mergeTime,
mergeability,
state,
title,
updateTime
FROM google.developerconnect.git_repository_links_pull_request
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND git_repository_links_id = '{{ git_repository_links_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND pull_request_id = '{{ pull_request_id }}'
;
```
</TabItem>
</Tabs>
