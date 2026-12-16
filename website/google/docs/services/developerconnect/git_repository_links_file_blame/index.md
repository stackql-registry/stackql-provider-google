--- 
title: git_repository_links_file_blame
hide_title: false
hide_table_of_contents: false
keywords:
  - git_repository_links_file_blame
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the git_repository_links_file_blame resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>git_repository_links_file_blame</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="git_repository_links_file_blame" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.git_repository_links_file_blame" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch_file_blame"
    values={[
        { label: 'fetch_file_blame', value: 'fetch_file_blame' }
    ]}
>
<TabItem value="fetch_file_blame">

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
    <td><CopyableCode code="ranges" /></td>
    <td><code>array</code></td>
    <td>The list of blame ranges for the file.</td>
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
    <td><a href="#fetch_file_blame"><CopyableCode code="fetch_file_blame" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-git_repository_links_id"><code>git_repository_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-first_line"><code>first_line</code></a>, <a href="#parameter-last_line"><code>last_line</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-ref"><code>ref</code></a></td>
    <td>Fetches blame information for a file or line range in a file.</td>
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
<tr id="parameter-first_line">
    <td><CopyableCode code="first_line" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: firstLine)</td>
</tr>
<tr id="parameter-last_line">
    <td><CopyableCode code="last_line" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: lastLine)</td>
</tr>
<tr id="parameter-path">
    <td><CopyableCode code="path" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ref">
    <td><CopyableCode code="ref" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch_file_blame"
    values={[
        { label: 'fetch_file_blame', value: 'fetch_file_blame' }
    ]}
>
<TabItem value="fetch_file_blame">

Fetches blame information for a file or line range in a file.

```sql
SELECT
ranges
FROM google.developerconnect.git_repository_links_file_blame
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND git_repository_links_id = '{{ git_repository_links_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND first_line = '{{ first_line }}'
AND last_line = '{{ last_line }}'
AND path = '{{ path }}'
AND ref = '{{ ref }}'
;
```
</TabItem>
</Tabs>
