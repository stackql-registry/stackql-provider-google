--- 
title: reservation_sub_blocks
hide_title: false
hide_table_of_contents: false
keywords:
  - reservation_sub_blocks
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the reservation_sub_blocks resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>reservation_sub_blocks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="reservation_sub_blocks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.reservation_sub_blocks" /></td></tr>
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
    <td><CopyableCode code="resource" /></td>
    <td><code>object</code></td>
    <td>Represents a reservation subBlock resource. (id: ReservationSubBlock)</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of reservation subBlock resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Type of the resource. Alwayscompute#reservationSubBlock for a list of reservation subBlocks. (default: compute#reservationSubBlock)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Informational warning message.</td>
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
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a>, <a href="#parameter-reservation_blocks_id"><code>reservation_blocks_id</code></a>, <a href="#parameter-reservation_sub_block"><code>reservation_sub_block</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Retrieves information about the specified reservation subBlock.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-reservations_id"><code>reservations_id</code></a>, <a href="#parameter-reservation_blocks_id"><code>reservation_blocks_id</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of reservation subBlocks under a single reservation.</td>
</tr>
<tr>
    <td><a href="#perform_maintenance"><CopyableCode code="perform_maintenance" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-reservationsId"><code>reservationsId</code></a>, <a href="#parameter-reservationBlocksId"><code>reservationBlocksId</code></a>, <a href="#parameter-reservationSubBlock"><code>reservationSubBlock</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Allows customers to perform maintenance on a reservation subBlock</td>
</tr>
<tr>
    <td><a href="#report_faulty"><CopyableCode code="report_faulty" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-reservationsId"><code>reservationsId</code></a>, <a href="#parameter-reservationBlocksId"><code>reservationBlocksId</code></a>, <a href="#parameter-reservationSubBlock"><code>reservationSubBlock</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-requestId"><code>requestId</code></a></td>
    <td>Allows customers to report a faulty subBlock.</td>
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
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-reservationBlocksId">
    <td><CopyableCode code="reservationBlocksId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-reservationSubBlock">
    <td><CopyableCode code="reservationSubBlock" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-reservation_blocks_id">
    <td><CopyableCode code="reservation_blocks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationBlocksId)</td>
</tr>
<tr id="parameter-reservation_sub_block">
    <td><CopyableCode code="reservation_sub_block" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationSubBlock)</td>
</tr>
<tr id="parameter-reservationsId">
    <td><CopyableCode code="reservationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-reservations_id">
    <td><CopyableCode code="reservations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reservationsId)</td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-requestId">
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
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

Retrieves information about the specified reservation subBlock.

```sql
SELECT
resource
FROM google.compute.reservation_sub_blocks
WHERE zone = '{{ zone }}' -- required
AND reservations_id = '{{ reservations_id }}' -- required
AND reservation_blocks_id = '{{ reservation_blocks_id }}' -- required
AND reservation_sub_block = '{{ reservation_sub_block }}' -- required
AND project = '{{ project }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of reservation subBlocks under a single reservation.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.reservation_sub_blocks
WHERE zone = '{{ zone }}' -- required
AND reservations_id = '{{ reservations_id }}' -- required
AND reservation_blocks_id = '{{ reservation_blocks_id }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="perform_maintenance"
    values={[
        { label: 'perform_maintenance', value: 'perform_maintenance' },
        { label: 'report_faulty', value: 'report_faulty' }
    ]}
>
<TabItem value="perform_maintenance">

Allows customers to perform maintenance on a reservation subBlock

```sql
EXEC google.compute.reservation_sub_blocks.perform_maintenance 
@zone='{{ zone }}' --required, 
@reservationsId='{{ reservationsId }}' --required, 
@reservationBlocksId='{{ reservationBlocksId }}' --required, 
@reservationSubBlock='{{ reservationSubBlock }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}'
;
```
</TabItem>
<TabItem value="report_faulty">

Allows customers to report a faulty subBlock.

```sql
EXEC google.compute.reservation_sub_blocks.report_faulty 
@zone='{{ zone }}' --required, 
@reservationsId='{{ reservationsId }}' --required, 
@reservationBlocksId='{{ reservationBlocksId }}' --required, 
@reservationSubBlock='{{ reservationSubBlock }}' --required, 
@project='{{ project }}' --required, 
@requestId='{{ requestId }}' 
@@json=
'{
"disruptionSchedule": "{{ disruptionSchedule }}", 
"failureComponent": "{{ failureComponent }}", 
"faultReasons": "{{ faultReasons }}"
}'
;
```
</TabItem>
</Tabs>
