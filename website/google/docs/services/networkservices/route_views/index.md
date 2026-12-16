--- 
title: route_views
hide_title: false
hide_table_of_contents: false
keywords:
  - route_views
  - networkservices
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the route_views resource in the google networkservices service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>route_views</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="route_views" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkservices.route_views" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_meshes_route_views_get', value: 'projects_locations_meshes_route_views_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_meshes_route_views_list', value: 'projects_locations_meshes_route_views_list' }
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
    <td>Output only. Identifier. Full path name of the GatewayRouteView resource. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/gateways/&#123;gateway&#125;/routeViews/&#123;route_view&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="routeId" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id for the route.</td>
</tr>
<tr>
    <td><CopyableCode code="routeLocation" /></td>
    <td><code>string</code></td>
    <td>Output only. Location where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeProjectNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Project number where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route: HttpRoute,GrpcRoute,TcpRoute, or TlsRoute</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_meshes_route_views_get">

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
    <td>Output only. Identifier. Full path name of the MeshRouteView resource. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/meshes/&#123;mesh&#125;/routeViews/&#123;route_view&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="routeId" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id for the route.</td>
</tr>
<tr>
    <td><CopyableCode code="routeLocation" /></td>
    <td><code>string</code></td>
    <td>Output only. Location where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeProjectNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Project number where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route: HttpRoute,GrpcRoute,TcpRoute, or TlsRoute</td>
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
    <td>Output only. Identifier. Full path name of the GatewayRouteView resource. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/gateways/&#123;gateway&#125;/routeViews/&#123;route_view&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="routeId" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id for the route.</td>
</tr>
<tr>
    <td><CopyableCode code="routeLocation" /></td>
    <td><code>string</code></td>
    <td>Output only. Location where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeProjectNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Project number where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route: HttpRoute,GrpcRoute,TcpRoute, or TlsRoute</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_meshes_route_views_list">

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
    <td>Output only. Identifier. Full path name of the MeshRouteView resource. Format: projects/&#123;project_number&#125;/locations/&#123;location&#125;/meshes/&#123;mesh&#125;/routeViews/&#123;route_view&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="routeId" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource id for the route.</td>
</tr>
<tr>
    <td><CopyableCode code="routeLocation" /></td>
    <td><code>string</code></td>
    <td>Output only. Location where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeProjectNumber" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Project number where the route exists.</td>
</tr>
<tr>
    <td><CopyableCode code="routeType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of the route: HttpRoute,GrpcRoute,TcpRoute, or TlsRoute</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateways_id"><code>gateways_id</code></a>, <a href="#parameter-route_views_id"><code>route_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a single RouteView of a Gateway.</td>
</tr>
<tr>
    <td><a href="#projects_locations_meshes_route_views_get"><CopyableCode code="projects_locations_meshes_route_views_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-meshes_id"><code>meshes_id</code></a>, <a href="#parameter-route_views_id"><code>route_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a single RouteView of a Mesh.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-gateways_id"><code>gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RouteViews</td>
</tr>
<tr>
    <td><a href="#projects_locations_meshes_route_views_list"><CopyableCode code="projects_locations_meshes_route_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-meshes_id"><code>meshes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RouteViews</td>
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
<tr id="parameter-gateways_id">
    <td><CopyableCode code="gateways_id" /></td>
    <td><code>string</code></td>
    <td> (wire: gatewaysId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-meshes_id">
    <td><CopyableCode code="meshes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: meshesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-route_views_id">
    <td><CopyableCode code="route_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: routeViewsId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_meshes_route_views_get', value: 'projects_locations_meshes_route_views_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_meshes_route_views_list', value: 'projects_locations_meshes_route_views_list' }
    ]}
>
<TabItem value="get">

Get a single RouteView of a Gateway.

```sql
SELECT
name,
routeId,
routeLocation,
routeProjectNumber,
routeType
FROM google.networkservices.route_views
WHERE locations_id = '{{ locations_id }}' -- required
AND gateways_id = '{{ gateways_id }}' -- required
AND route_views_id = '{{ route_views_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_meshes_route_views_get">

Get a single RouteView of a Mesh.

```sql
SELECT
name,
routeId,
routeLocation,
routeProjectNumber,
routeType
FROM google.networkservices.route_views
WHERE locations_id = '{{ locations_id }}' -- required
AND meshes_id = '{{ meshes_id }}' -- required
AND route_views_id = '{{ route_views_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RouteViews

```sql
SELECT
name,
routeId,
routeLocation,
routeProjectNumber,
routeType
FROM google.networkservices.route_views
WHERE locations_id = '{{ locations_id }}' -- required
AND gateways_id = '{{ gateways_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_meshes_route_views_list">

Lists RouteViews

```sql
SELECT
name,
routeId,
routeLocation,
routeProjectNumber,
routeType
FROM google.networkservices.route_views
WHERE locations_id = '{{ locations_id }}' -- required
AND meshes_id = '{{ meshes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
