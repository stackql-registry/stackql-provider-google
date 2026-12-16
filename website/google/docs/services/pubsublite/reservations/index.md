--- 
title: reservations
hide_title: false
hide_table_of_contents: false
keywords:
  - reservations
  - pubsublite
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the reservations resource in the google pubsublite service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>reservations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="reservations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.pubsublite.reservations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="admin_projects_locations_reservations_get"
    values={[
        { label: 'admin_projects_locations_reservations_get', value: 'admin_projects_locations_reservations_get' },
        { label: 'admin_projects_locations_reservations_list', value: 'admin_projects_locations_reservations_list' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_get">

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
    <td>The name of the reservation. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/reservations/&#123;reservation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="throughputCapacity" /></td>
    <td><code>string (int64)</code></td>
    <td>The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="admin_projects_locations_reservations_list">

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
    <td>The name of the reservation. Structured like: projects/&#123;project_number&#125;/locations/&#123;location&#125;/reservations/&#123;reservation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="throughputCapacity" /></td>
    <td><code>string (int64)</code></td>
    <td>The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.</td>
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
    <td><a href="#admin_projects_locations_reservations_get"><CopyableCode code="admin_projects_locations_reservations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a></td>
    <td></td>
    <td>Returns the reservation configuration.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_reservations_list"><CopyableCode code="admin_projects_locations_reservations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns the list of reservations for the given project.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_reservations_create"><CopyableCode code="admin_projects_locations_reservations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-reservation_id"><code>reservation_id</code></a></td>
    <td>Creates a new reservation.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_reservations_patch"><CopyableCode code="admin_projects_locations_reservations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates properties of the specified reservation.</td>
</tr>
<tr>
    <td><a href="#admin_projects_locations_reservations_delete"><CopyableCode code="admin_projects_locations_reservations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a></td>
    <td></td>
    <td>Deletes the specified reservation.</td>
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
<tr id="parameter-reservations_id">
    <td><CopyableCode code="reservations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationsId)</td>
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
<tr id="parameter-reservation_id">
    <td><CopyableCode code="reservation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationId)</td>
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
    defaultValue="admin_projects_locations_reservations_get"
    values={[
        { label: 'admin_projects_locations_reservations_get', value: 'admin_projects_locations_reservations_get' },
        { label: 'admin_projects_locations_reservations_list', value: 'admin_projects_locations_reservations_list' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_get">

Returns the reservation configuration.

```sql
SELECT
name,
throughputCapacity
FROM google.pubsublite.reservations
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND reservations_id = '{{ reservations_id }}' -- required
;
```
</TabItem>
<TabItem value="admin_projects_locations_reservations_list">

Returns the list of reservations for the given project.

```sql
SELECT
name,
throughputCapacity
FROM google.pubsublite.reservations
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
    defaultValue="admin_projects_locations_reservations_create"
    values={[
        { label: 'admin_projects_locations_reservations_create', value: 'admin_projects_locations_reservations_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_create">

Creates a new reservation.

```sql
INSERT INTO google.pubsublite.reservations (
data__name,
data__throughputCapacity,
projects_id,
locations_id,
reservation_id
)
SELECT 
'{{ name }}',
'{{ throughputCapacity }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ reservation_id }}'
RETURNING
name,
throughputCapacity
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: reservations
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the reservations resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the reservations resource.
    - name: name
      value: "{{ name }}"
      description: |
        The name of the reservation. Structured like: projects/{project_number}/locations/{location}/reservations/{reservation_id}
    - name: throughputCapacity
      value: "{{ throughputCapacity }}"
      description: |
        The reserved throughput capacity. Every unit of throughput capacity is equivalent to 1 MiB/s of published messages or 2 MiB/s of subscribed messages. Any topics which are declared as using capacity from a Reservation will consume resources from this reservation instead of being charged individually.
    - name: reservation_id
      value: "{{ reservation_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="admin_projects_locations_reservations_patch"
    values={[
        { label: 'admin_projects_locations_reservations_patch', value: 'admin_projects_locations_reservations_patch' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_patch">

Updates properties of the specified reservation.

```sql
UPDATE google.pubsublite.reservations
SET 
data__name = '{{ name }}',
data__throughputCapacity = '{{ throughputCapacity }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND reservations_id = '{{ reservations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
throughputCapacity;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="admin_projects_locations_reservations_delete"
    values={[
        { label: 'admin_projects_locations_reservations_delete', value: 'admin_projects_locations_reservations_delete' }
    ]}
>
<TabItem value="admin_projects_locations_reservations_delete">

Deletes the specified reservation.

```sql
DELETE FROM google.pubsublite.reservations
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND reservations_id = '{{ reservations_id }}' --required
;
```
</TabItem>
</Tabs>
