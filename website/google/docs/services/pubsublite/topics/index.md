--- 
title: topics
hide_title: false
hide_table_of_contents: false
keywords:
  - topics
  - pubsublite
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the topics resource in the google pubsublite service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>topics</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="topics" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.pubsublite.topics" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="admin_projects_locations_reservations_topics_list"
    values={[
        { label: 'admin_projects_locations_reservations_topics_list', value: 'admin_projects_locations_reservations_topics_list' },
        { label: 'admin_projects_locations_topics_get', value: 'admin_projects_locations_topics_get' },
        { label: 'admin_projects_locations_topics_list', value: 'admin_projects_locations_topics_list' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_topics_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="admin_projects_locations_topics_get">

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
    <td>The name of the topic. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/topics/&#123;topic_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="partitionConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's partitions. (id: PartitionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's Reservation usage. (id: ReservationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's message retention. (id: RetentionConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="admin_projects_locations_topics_list">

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
    <td>The name of the topic. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/topics/&#123;topic_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="partitionConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's partitions. (id: PartitionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's Reservation usage. (id: ReservationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionConfig" /></td>
    <td><code>object</code></td>
    <td>The settings for this topic's message retention. (id: RetentionConfig)</td>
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
    <td><a href="#admin_projects_locations_reservations_topics_list"><CopyableCode code="admin_projects_locations_reservations_topics_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the topics attached to the specified reservation.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_topics_get"><CopyableCode code="admin_projects_locations_topics_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-topics_id"><code>topics_id</code></a></td>
    <td></td>
    <td>Returns the topic configuration.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_topics_list"><CopyableCode code="admin_projects_locations_topics_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns the list of topics for the given project.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_topics_create"><CopyableCode code="admin_projects_locations_topics_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-topic_id"><code>topic_id</code></a></td>
    <td>Creates a new topic.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_topics_patch"><CopyableCode code="admin_projects_locations_topics_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-topics_id"><code>topics_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates properties of the specified topic.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_topics_delete"><CopyableCode code="admin_projects_locations_topics_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-topics_id"><code>topics_id</code></a></td>
    <td></td>
    <td>Deletes the specified topic.</td>
</tr>
<tr>
    <td><a href="#topic_stats_projects_locations_topics_compute_head_cursor"><CopyableCode code="topic_stats_projects_locations_topics_compute_head_cursor" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-topicsId"><code>topicsId</code></a></td>
    <td></td>
    <td>Compute the head cursor for the partition. The head cursor's offset is guaranteed to be less than or equal to all messages which have not yet been acknowledged as published, and greater than the offset of any message whose publish has already been acknowledged. It is zero if there have never been messages in the partition.</td>
</tr>
<tr>
    <td><a href="#topic_stats_projects_locations_topics_compute_message_stats"><CopyableCode code="topic_stats_projects_locations_topics_compute_message_stats" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-topicsId"><code>topicsId</code></a></td>
    <td></td>
    <td>Compute statistics about a range of messages in a given topic and partition.</td>
</tr>
<tr>
    <td><a href="#topic_stats_projects_locations_topics_compute_time_cursor"><CopyableCode code="topic_stats_projects_locations_topics_compute_time_cursor" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-topicsId"><code>topicsId</code></a></td>
    <td></td>
    <td>Compute the corresponding cursor for a publish or event time in a topic partition.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-reservations_id">
    <td><CopyableCode code="reservations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationsId)</td>
</tr>
<tr id="parameter-topicsId">
    <td><CopyableCode code="topicsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-topics_id">
    <td><CopyableCode code="topics_id" /></td>
    <td><code>string</code></td>
    <td> (wire: topicsId)</td>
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
<tr id="parameter-topic_id">
    <td><CopyableCode code="topic_id" /></td>
    <td><code>string</code></td>
    <td> (wire: topicId)</td>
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
    defaultValue="admin_projects_locations_reservations_topics_list"
    values={[
        { label: 'admin_projects_locations_reservations_topics_list', value: 'admin_projects_locations_reservations_topics_list' },
        { label: 'admin_projects_locations_topics_get', value: 'admin_projects_locations_topics_get' },
        { label: 'admin_projects_locations_topics_list', value: 'admin_projects_locations_topics_list' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_topics_list">

Lists the topics attached to the specified reservation.

```sql
SELECT
*
FROM google.pubsublite.topics
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND reservations_id = '{{ reservations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="admin_projects_locations_topics_get">

Returns the topic configuration.

```sql
SELECT
name,
partitionConfig,
reservationConfig,
retentionConfig
FROM google.pubsublite.topics
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND topics_id = '{{ topics_id }}' -- required
;
```
</TabItem>
<TabItem value="admin_projects_locations_topics_list">

Returns the list of topics for the given project.

```sql
SELECT
name,
partitionConfig,
reservationConfig,
retentionConfig
FROM google.pubsublite.topics
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="admin_projects_locations_topics_create"
    values={[
        { label: 'admin_projects_locations_topics_create', value: 'admin_projects_locations_topics_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="admin_projects_locations_topics_create">

Creates a new topic.

```sql
INSERT INTO google.pubsublite.topics (
data__name,
data__partitionConfig,
data__reservationConfig,
data__retentionConfig,
projects_id,
locations_id,
topic_id
)
SELECT 
'{{ name }}',
'{{ partitionConfig }}',
'{{ reservationConfig }}',
'{{ retentionConfig }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ topic_id }}'
RETURNING
name,
partitionConfig,
reservationConfig,
retentionConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: topics
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the topics resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the topics resource.
    - name: name
      value: "{{ name }}"
      description: |
        The name of the topic. Structured like: projects/{project_number}/locations/{location}/topics/{topic_id}
    - name: partitionConfig
      description: |
        The settings for this topic's partitions.
      value:
        capacity:
          publishMibPerSec: {{ publishMibPerSec }}
          subscribeMibPerSec: {{ subscribeMibPerSec }}
        count: "{{ count }}"
        scale: {{ scale }}
    - name: reservationConfig
      description: |
        The settings for this topic's Reservation usage.
      value:
        throughputReservation: "{{ throughputReservation }}"
    - name: retentionConfig
      description: |
        The settings for this topic's message retention.
      value:
        perPartitionBytes: "{{ perPartitionBytes }}"
        period: "{{ period }}"
    - name: topic_id
      value: "{{ topic_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="admin_projects_locations_topics_patch"
    values={[
        { label: 'admin_projects_locations_topics_patch', value: 'admin_projects_locations_topics_patch' }
    ]}
>
<TabItem value="admin_projects_locations_topics_patch">

Updates properties of the specified topic.

```sql
UPDATE google.pubsublite.topics
SET 
data__name = '{{ name }}',
data__partitionConfig = '{{ partitionConfig }}',
data__reservationConfig = '{{ reservationConfig }}',
data__retentionConfig = '{{ retentionConfig }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND topics_id = '{{ topics_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
partitionConfig,
reservationConfig,
retentionConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="admin_projects_locations_topics_delete"
    values={[
        { label: 'admin_projects_locations_topics_delete', value: 'admin_projects_locations_topics_delete' }
    ]}
>
<TabItem value="admin_projects_locations_topics_delete">

Deletes the specified topic.

```sql
DELETE FROM google.pubsublite.topics
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND topics_id = '{{ topics_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="topic_stats_projects_locations_topics_compute_head_cursor"
    values={[
        { label: 'topic_stats_projects_locations_topics_compute_head_cursor', value: 'topic_stats_projects_locations_topics_compute_head_cursor' },
        { label: 'topic_stats_projects_locations_topics_compute_message_stats', value: 'topic_stats_projects_locations_topics_compute_message_stats' },
        { label: 'topic_stats_projects_locations_topics_compute_time_cursor', value: 'topic_stats_projects_locations_topics_compute_time_cursor' }
    ]}
>
<TabItem value="topic_stats_projects_locations_topics_compute_head_cursor">

Compute the head cursor for the partition. The head cursor's offset is guaranteed to be less than or equal to all messages which have not yet been acknowledged as published, and greater than the offset of any message whose publish has already been acknowledged. It is zero if there have never been messages in the partition.

```sql
EXEC google.pubsublite.topics.topic_stats_projects_locations_topics_compute_head_cursor 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@topicsId='{{ topicsId }}' --required 
@@json=
'{
"partition": "{{ partition }}"
}'
;
```
</TabItem>
<TabItem value="topic_stats_projects_locations_topics_compute_message_stats">

Compute statistics about a range of messages in a given topic and partition.

```sql
EXEC google.pubsublite.topics.topic_stats_projects_locations_topics_compute_message_stats 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@topicsId='{{ topicsId }}' --required 
@@json=
'{
"endCursor": "{{ endCursor }}", 
"partition": "{{ partition }}", 
"startCursor": "{{ startCursor }}"
}'
;
```
</TabItem>
<TabItem value="topic_stats_projects_locations_topics_compute_time_cursor">

Compute the corresponding cursor for a publish or event time in a topic partition.

```sql
EXEC google.pubsublite.topics.topic_stats_projects_locations_topics_compute_time_cursor 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@topicsId='{{ topicsId }}' --required 
@@json=
'{
"partition": "{{ partition }}", 
"target": "{{ target }}"
}'
;
```
</TabItem>
</Tabs>
