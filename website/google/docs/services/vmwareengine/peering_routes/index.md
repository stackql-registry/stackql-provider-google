--- 
title: peering_routes
hide_title: false
hide_table_of_contents: false
keywords:
  - peering_routes
  - vmwareengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the peering_routes resource in the google vmwareengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>peering_routes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="peering_routes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmwareengine.peering_routes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'projects_locations_private_connections_peering_routes_list', value: 'projects_locations_private_connections_peering_routes_list' }
    ]}
>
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
    <td><CopyableCode code="destRange" /></td>
    <td><code>string</code></td>
    <td>Output only. Destination range of the peering route in CIDR notation.</td>
</tr>
<tr>
    <td><CopyableCode code="direction" /></td>
    <td><code>string</code></td>
    <td>Output only. Direction of the routes exchanged with the peer network, from the VMware Engine network perspective: * Routes of direction `INCOMING` are imported from the peer network. * Routes of direction `OUTGOING` are exported from the intranet VPC network of the VMware Engine network. (DIRECTION_UNSPECIFIED, INCOMING, OUTGOING)</td>
</tr>
<tr>
    <td><CopyableCode code="imported" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if the peering route has been imported from a peered VPC network; false otherwise. The import happens if the field `NetworkPeering.importCustomRoutes` is true for this network, `NetworkPeering.exportCustomRoutes` is true for the peer VPC network, and the import does not result in a route conflict.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region containing the next hop of the peering route. This field only applies to dynamic routes in the peer VPC network.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The priority of the peering route.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route in the peer VPC network. (TYPE_UNSPECIFIED, DYNAMIC_PEERING_ROUTE, STATIC_PEERING_ROUTE, SUBNET_PEERING_ROUTE)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_private_connections_peering_routes_list">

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
    <td><CopyableCode code="destRange" /></td>
    <td><code>string</code></td>
    <td>Output only. Destination range of the peering route in CIDR notation.</td>
</tr>
<tr>
    <td><CopyableCode code="direction" /></td>
    <td><code>string</code></td>
    <td>Output only. Direction of the routes exchanged with the peer network, from the VMware Engine network perspective: * Routes of direction `INCOMING` are imported from the peer network. * Routes of direction `OUTGOING` are exported from the intranet VPC network of the VMware Engine network. (DIRECTION_UNSPECIFIED, INCOMING, OUTGOING)</td>
</tr>
<tr>
    <td><CopyableCode code="imported" /></td>
    <td><code>boolean</code></td>
    <td>Output only. True if the peering route has been imported from a peered VPC network; false otherwise. The import happens if the field `NetworkPeering.importCustomRoutes` is true for this network, `NetworkPeering.exportCustomRoutes` is true for the peer VPC network, and the import does not result in a route conflict.</td>
</tr>
<tr>
    <td><CopyableCode code="nextHopRegion" /></td>
    <td><code>string</code></td>
    <td>Output only. Region containing the next hop of the peering route. This field only applies to dynamic routes in the peer VPC network.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The priority of the peering route.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route in the peer VPC network. (TYPE_UNSPECIFIED, DYNAMIC_PEERING_ROUTE, STATIC_PEERING_ROUTE, SUBNET_PEERING_ROUTE)</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_peerings_id"><code>network_peerings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the network peering routes exchanged over a peering connection. NetworkPeering is a global resource and location can only be global.</td>
</tr>
<tr>
    <td><a href="#projects_locations_private_connections_peering_routes_list"><CopyableCode code="projects_locations_private_connections_peering_routes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-private_connections_id"><code>private_connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the private connection routes exchanged over a peering connection.</td>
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
<tr id="parameter-network_peerings_id">
    <td><CopyableCode code="network_peerings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networkPeeringsId)</td>
</tr>
<tr id="parameter-private_connections_id">
    <td><CopyableCode code="private_connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: privateConnectionsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'projects_locations_private_connections_peering_routes_list', value: 'projects_locations_private_connections_peering_routes_list' }
    ]}
>
<TabItem value="list">

Lists the network peering routes exchanged over a peering connection. NetworkPeering is a global resource and location can only be global.

```sql
SELECT
destRange,
direction,
imported,
nextHopRegion,
priority,
type
FROM google.vmwareengine.peering_routes
WHERE locations_id = '{{ locations_id }}' -- required
AND network_peerings_id = '{{ network_peerings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_private_connections_peering_routes_list">

Lists the private connection routes exchanged over a peering connection.

```sql
SELECT
destRange,
direction,
imported,
nextHopRegion,
priority,
type
FROM google.vmwareengine.peering_routes
WHERE locations_id = '{{ locations_id }}' -- required
AND private_connections_id = '{{ private_connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
