--- 
title: topics_partitions
hide_title: false
hide_table_of_contents: false
keywords:
  - topics_partitions
  - pubsublite
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the topics_partitions resource in the google pubsublite service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>topics_partitions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="topics_partitions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.pubsublite.topics_partitions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="admin_projects_locations_topics_get_partitions"
    values={[
        { label: 'admin_projects_locations_topics_get_partitions', value: 'admin_projects_locations_topics_get_partitions' }
    ]}
>
<TabItem value="admin_projects_locations_topics_get_partitions">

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
    <td><CopyableCode code="partitionCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of partitions in the topic.</td>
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
    <td><a href="#admin_projects_locations_topics_get_partitions"><CopyableCode code="admin_projects_locations_topics_get_partitions" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-topics_id"><code>topics_id</code></a></td>
    <td></td>
    <td>Returns the partition information for the requested topic.</td>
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
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-topics_id">
    <td><CopyableCode code="topics_id" /></td>
    <td><code>string</code></td>
    <td> (wire: topicsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="admin_projects_locations_topics_get_partitions"
    values={[
        { label: 'admin_projects_locations_topics_get_partitions', value: 'admin_projects_locations_topics_get_partitions' }
    ]}
>
<TabItem value="admin_projects_locations_topics_get_partitions">

Returns the partition information for the requested topic.

```sql
SELECT
partitionCount
FROM google.pubsublite.topics_partitions
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND topics_id = '{{ topics_id }}' -- required
;
```
</TabItem>
</Tabs>
