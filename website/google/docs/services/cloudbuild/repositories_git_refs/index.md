--- 
title: repositories_git_refs
hide_title: false
hide_table_of_contents: false
keywords:
  - repositories_git_refs
  - cloudbuild
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the repositories_git_refs resource in the google cloudbuild service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>repositories_git_refs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="repositories_git_refs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudbuild.repositories_git_refs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_connections_repositories_fetch_git_refs"
    values={[
        { label: 'projects_locations_connections_repositories_fetch_git_refs', value: 'projects_locations_connections_repositories_fetch_git_refs' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_fetch_git_refs">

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
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>A token identifying a page of results the server should return.</td>
</tr>
<tr>
    <td><CopyableCode code="refNames" /></td>
    <td><code>array</code></td>
    <td>Name of the refs fetched.</td>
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
    <td><a href="#projects_locations_connections_repositories_fetch_git_refs"><CopyableCode code="projects_locations_connections_repositories_fetch_git_refs" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-ref_type"><code>ref_type</code></a></td>
    <td>Fetch the list of branches or tags for a given repository.</td>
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
<tr id="parameter-ref_type">
    <td><CopyableCode code="ref_type" /></td>
    <td><code>string</code></td>
    <td> (wire: refType)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_connections_repositories_fetch_git_refs"
    values={[
        { label: 'projects_locations_connections_repositories_fetch_git_refs', value: 'projects_locations_connections_repositories_fetch_git_refs' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_fetch_git_refs">

Fetch the list of branches or tags for a given repository.

```sql
SELECT
nextPageToken,
refNames
FROM google.cloudbuild.repositories_git_refs
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND ref_type = '{{ ref_type }}'
;
```
</TabItem>
</Tabs>
