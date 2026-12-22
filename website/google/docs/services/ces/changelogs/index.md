--- 
title: changelogs
hide_title: false
hide_table_of_contents: false
keywords:
  - changelogs
  - ces
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the changelogs resource in the google ces service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>changelogs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="changelogs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ces.changelogs" /></td></tr>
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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The unique identifier of the changelog. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/changelogs/&#123;changelog&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Output only. The action that was performed on the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the change author.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the change was made.</td>
</tr>
<tr>
    <td><CopyableCode code="dependentResources" /></td>
    <td><code>array</code></td>
    <td>Output only. The dependent resources that were changed.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description of the change. which typically captures the changed fields in the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the change. It typically should be the display name of the resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="newResource" /></td>
    <td><code>object</code></td>
    <td>Output only. The new resource after the change.</td>
</tr>
<tr>
    <td><CopyableCode code="originalResource" /></td>
    <td><code>object</code></td>
    <td>Output only. The original resource before the change.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="sequenceNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The monotonically increasing sequence number of the changelog.</td>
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
    <td>Identifier. The unique identifier of the changelog. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/changelogs/&#123;changelog&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Output only. The action that was performed on the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>string</code></td>
    <td>Output only. Email address of the change author.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the change was made.</td>
</tr>
<tr>
    <td><CopyableCode code="dependentResources" /></td>
    <td><code>array</code></td>
    <td>Output only. The dependent resources that were changed.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description of the change. which typically captures the changed fields in the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the change. It typically should be the display name of the resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="newResource" /></td>
    <td><code>object</code></td>
    <td>Output only. The new resource after the change.</td>
</tr>
<tr>
    <td><CopyableCode code="originalResource" /></td>
    <td><code>object</code></td>
    <td>Output only. The original resource before the change.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the resource that was changed.</td>
</tr>
<tr>
    <td><CopyableCode code="sequenceNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The monotonically increasing sequence number of the changelog.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-changelogs_id"><code>changelogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the specified changelog.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists the changelogs of the specified app.</td>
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
<tr id="parameter-changelogs_id">
    <td><CopyableCode code="changelogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: changelogsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets the specified changelog.

```sql
SELECT
name,
action,
author,
createTime,
dependentResources,
description,
displayName,
newResource,
originalResource,
resource,
resourceType,
sequenceNumber
FROM google.ces.changelogs
WHERE locations_id = '{{ locations_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND changelogs_id = '{{ changelogs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the changelogs of the specified app.

```sql
SELECT
name,
action,
author,
createTime,
dependentResources,
description,
displayName,
newResource,
originalResource,
resource,
resourceType,
sequenceNumber
FROM google.ces.changelogs
WHERE locations_id = '{{ locations_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>
