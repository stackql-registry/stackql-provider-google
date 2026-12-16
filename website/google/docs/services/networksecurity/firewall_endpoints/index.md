--- 
title: firewall_endpoints
hide_title: false
hide_table_of_contents: false
keywords:
  - firewall_endpoints
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the firewall_endpoints resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>firewall_endpoints</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="firewall_endpoints" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.firewall_endpoints" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_firewall_endpoints_get"
    values={[
        { label: 'organizations_locations_firewall_endpoints_get', value: 'organizations_locations_firewall_endpoints_get' },
        { label: 'projects_locations_firewall_endpoints_get', value: 'projects_locations_firewall_endpoints_get' },
        { label: 'organizations_locations_firewall_endpoints_list', value: 'organizations_locations_firewall_endpoints_list' },
        { label: 'projects_locations_firewall_endpoints_list', value: 'projects_locations_firewall_endpoints_list' }
    ]}
>
<TabItem value="organizations_locations_firewall_endpoints_get">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedNetworks" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use the `network` field in the `associations` message instead. List of networks that are associated with this endpoint in the local zone. This is a projection of the firewall endpoint association resources pointing at this endpoint. A network only appears in this list after traffic routing is fully configured. Format: `projects/&#123;project&#125;/global/networks/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of firewall endpoint association resources that are associated with this endpoint. An association only appears in this list after traffic routing is fully configured.</td>
</tr>
<tr>
    <td><CopyableCode code="billingProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. Project to charge for the deployed firewall endpoint. This field must be specified when creating the endpoint in the organization scope, and should be omitted otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the firewall endpoint. The maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the endpoint. (id: FirewallEndpointEndpointSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciling is in progress, recommended per https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for Advanced malware sandbox (WildFire) analysis. (id: FirewallEndpointWildfireSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_get">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedNetworks" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use the `network` field in the `associations` message instead. List of networks that are associated with this endpoint in the local zone. This is a projection of the firewall endpoint association resources pointing at this endpoint. A network only appears in this list after traffic routing is fully configured. Format: `projects/&#123;project&#125;/global/networks/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of firewall endpoint association resources that are associated with this endpoint. An association only appears in this list after traffic routing is fully configured.</td>
</tr>
<tr>
    <td><CopyableCode code="billingProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. Project to charge for the deployed firewall endpoint. This field must be specified when creating the endpoint in the organization scope, and should be omitted otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the firewall endpoint. The maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the endpoint. (id: FirewallEndpointEndpointSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciling is in progress, recommended per https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for Advanced malware sandbox (WildFire) analysis. (id: FirewallEndpointWildfireSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_firewall_endpoints_list">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedNetworks" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use the `network` field in the `associations` message instead. List of networks that are associated with this endpoint in the local zone. This is a projection of the firewall endpoint association resources pointing at this endpoint. A network only appears in this list after traffic routing is fully configured. Format: `projects/&#123;project&#125;/global/networks/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of firewall endpoint association resources that are associated with this endpoint. An association only appears in this list after traffic routing is fully configured.</td>
</tr>
<tr>
    <td><CopyableCode code="billingProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. Project to charge for the deployed firewall endpoint. This field must be specified when creating the endpoint in the organization scope, and should be omitted otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the firewall endpoint. The maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the endpoint. (id: FirewallEndpointEndpointSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciling is in progress, recommended per https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for Advanced malware sandbox (WildFire) analysis. (id: FirewallEndpointWildfireSettings)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_list">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedNetworks" /></td>
    <td><code>array</code></td>
    <td>Output only. Deprecated: Use the `network` field in the `associations` message instead. List of networks that are associated with this endpoint in the local zone. This is a projection of the firewall endpoint association resources pointing at this endpoint. A network only appears in this list after traffic routing is fully configured. Format: `projects/&#123;project&#125;/global/networks/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="associations" /></td>
    <td><code>array</code></td>
    <td>Output only. List of firewall endpoint association resources that are associated with this endpoint. An association only appears in this list after traffic routing is fully configured.</td>
</tr>
<tr>
    <td><CopyableCode code="billingProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. Project to charge for the deployed firewall endpoint. This field must be specified when creating the endpoint in the organization scope, and should be omitted otherwise.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the firewall endpoint. The maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for the endpoint. (id: FirewallEndpointEndpointSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciling is in progress, recommended per https://google.aip.dev/128.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the endpoint. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for Advanced malware sandbox (WildFire) analysis. (id: FirewallEndpointWildfireSettings)</td>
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
    <td><a href="#organizations_locations_firewall_endpoints_get"><CopyableCode code="organizations_locations_firewall_endpoints_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a></td>
    <td></td>
    <td>Gets details of a single organization endpoint.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoints_get"><CopyableCode code="projects_locations_firewall_endpoints_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single project endpoint.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_firewall_endpoints_list"><CopyableCode code="organizations_locations_firewall_endpoints_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists firewall endpoints in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoints_list"><CopyableCode code="projects_locations_firewall_endpoints_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists firewall endpoints in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_firewall_endpoints_create"><CopyableCode code="organizations_locations_firewall_endpoints_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-firewall_endpoint_id"><code>firewall_endpoint_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new firewall endpoint in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoints_create"><CopyableCode code="projects_locations_firewall_endpoints_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-firewall_endpoint_id"><code>firewall_endpoint_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new firewall endpoint in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_firewall_endpoints_patch"><CopyableCode code="organizations_locations_firewall_endpoints_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single organization endpoint.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoints_patch"><CopyableCode code="projects_locations_firewall_endpoints_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single project endpoint.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_firewall_endpoints_delete"><CopyableCode code="organizations_locations_firewall_endpoints_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single organization endpoint.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoints_delete"><CopyableCode code="projects_locations_firewall_endpoints_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoints_id"><code>firewall_endpoints_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single project endpoint.</td>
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
<tr id="parameter-firewall_endpoints_id">
    <td><CopyableCode code="firewall_endpoints_id" /></td>
    <td><code>string</code></td>
    <td> (wire: firewallEndpointsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
<tr id="parameter-firewall_endpoint_id">
    <td><CopyableCode code="firewall_endpoint_id" /></td>
    <td><code>string</code></td>
    <td> (wire: firewallEndpointId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_firewall_endpoints_get"
    values={[
        { label: 'organizations_locations_firewall_endpoints_get', value: 'organizations_locations_firewall_endpoints_get' },
        { label: 'projects_locations_firewall_endpoints_get', value: 'projects_locations_firewall_endpoints_get' },
        { label: 'organizations_locations_firewall_endpoints_list', value: 'organizations_locations_firewall_endpoints_list' },
        { label: 'projects_locations_firewall_endpoints_list', value: 'projects_locations_firewall_endpoints_list' }
    ]}
>
<TabItem value="organizations_locations_firewall_endpoints_get">

Gets details of a single organization endpoint.

```sql
SELECT
name,
associatedNetworks,
associations,
billingProjectId,
createTime,
description,
endpointSettings,
labels,
reconciling,
satisfiesPzi,
satisfiesPzs,
state,
updateTime,
wildfireSettings
FROM google.networksecurity.firewall_endpoints
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_get">

Gets details of a single project endpoint.

```sql
SELECT
name,
associatedNetworks,
associations,
billingProjectId,
createTime,
description,
endpointSettings,
labels,
reconciling,
satisfiesPzi,
satisfiesPzs,
state,
updateTime,
wildfireSettings
FROM google.networksecurity.firewall_endpoints
WHERE locations_id = '{{ locations_id }}' -- required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_firewall_endpoints_list">

Lists firewall endpoints in a given organization and location.

```sql
SELECT
name,
associatedNetworks,
associations,
billingProjectId,
createTime,
description,
endpointSettings,
labels,
reconciling,
satisfiesPzi,
satisfiesPzs,
state,
updateTime,
wildfireSettings
FROM google.networksecurity.firewall_endpoints
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_list">

Lists firewall endpoints in a given project and location.

```sql
SELECT
name,
associatedNetworks,
associations,
billingProjectId,
createTime,
description,
endpointSettings,
labels,
reconciling,
satisfiesPzi,
satisfiesPzs,
state,
updateTime,
wildfireSettings
FROM google.networksecurity.firewall_endpoints
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_firewall_endpoints_create"
    values={[
        { label: 'organizations_locations_firewall_endpoints_create', value: 'organizations_locations_firewall_endpoints_create' },
        { label: 'projects_locations_firewall_endpoints_create', value: 'projects_locations_firewall_endpoints_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_firewall_endpoints_create">

Creates a new firewall endpoint in a given organization and location.

```sql
INSERT INTO google.networksecurity.firewall_endpoints (
data__billingProjectId,
data__description,
data__endpointSettings,
data__labels,
data__name,
data__wildfireSettings,
organizations_id,
locations_id,
firewall_endpoint_id,
request_id,
validate_only
)
SELECT 
'{{ billingProjectId }}',
'{{ description }}',
'{{ endpointSettings }}',
'{{ labels }}',
'{{ name }}',
'{{ wildfireSettings }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ firewall_endpoint_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_create">

Creates a new firewall endpoint in a given project and location.

```sql
INSERT INTO google.networksecurity.firewall_endpoints (
data__billingProjectId,
data__description,
data__endpointSettings,
data__labels,
data__name,
data__wildfireSettings,
locations_id,
projectsId,
firewall_endpoint_id,
request_id,
validate_only
)
SELECT 
'{{ billingProjectId }}',
'{{ description }}',
'{{ endpointSettings }}',
'{{ labels }}',
'{{ name }}',
'{{ wildfireSettings }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ firewall_endpoint_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: firewall_endpoints
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the firewall_endpoints resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the firewall_endpoints resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the firewall_endpoints resource.
    - name: billingProjectId
      value: "{{ billingProjectId }}"
      description: |
        Optional. Project to charge for the deployed firewall endpoint. This field must be specified when creating the endpoint in the organization scope, and should be omitted otherwise.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the firewall endpoint. The maximum length is 2048 characters.
    - name: endpointSettings
      description: |
        Optional. Settings for the endpoint.
      value:
        contentCloudRegion: "{{ contentCloudRegion }}"
        httpPartialResponseBlocked: {{ httpPartialResponseBlocked }}
        jumboFramesEnabled: {{ jumboFramesEnabled }}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key-value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The name of the resource.
    - name: wildfireSettings
      description: |
        Optional. Settings for Advanced malware sandbox (WildFire) analysis.
      value:
        enabled: {{ enabled }}
        wildfireInlineCloudAnalysisSettings:
          maxAnalysisDuration: "{{ maxAnalysisDuration }}"
          submissionTimeoutLoggingDisabled: {{ submissionTimeoutLoggingDisabled }}
          timeoutAction: "{{ timeoutAction }}"
        wildfireRealtimeLookupDuration: "{{ wildfireRealtimeLookupDuration }}"
        wildfireRealtimeLookupTimeoutAction: "{{ wildfireRealtimeLookupTimeoutAction }}"
        wildfireRegion: "{{ wildfireRegion }}"
    - name: firewall_endpoint_id
      value: "{{ firewall_endpoint_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_firewall_endpoints_patch"
    values={[
        { label: 'organizations_locations_firewall_endpoints_patch', value: 'organizations_locations_firewall_endpoints_patch' },
        { label: 'projects_locations_firewall_endpoints_patch', value: 'projects_locations_firewall_endpoints_patch' }
    ]}
>
<TabItem value="organizations_locations_firewall_endpoints_patch">

Updates a single organization endpoint.

```sql
UPDATE google.networksecurity.firewall_endpoints
SET 
data__billingProjectId = '{{ billingProjectId }}',
data__description = '{{ description }}',
data__endpointSettings = '{{ endpointSettings }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__wildfireSettings = '{{ wildfireSettings }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_patch">

Updates a single project endpoint.

```sql
UPDATE google.networksecurity.firewall_endpoints
SET 
data__billingProjectId = '{{ billingProjectId }}',
data__description = '{{ description }}',
data__endpointSettings = '{{ endpointSettings }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__wildfireSettings = '{{ wildfireSettings }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_firewall_endpoints_delete"
    values={[
        { label: 'organizations_locations_firewall_endpoints_delete', value: 'organizations_locations_firewall_endpoints_delete' },
        { label: 'projects_locations_firewall_endpoints_delete', value: 'projects_locations_firewall_endpoints_delete' }
    ]}
>
<TabItem value="organizations_locations_firewall_endpoints_delete">

Deletes a single organization endpoint.

```sql
DELETE FROM google.networksecurity.firewall_endpoints
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoints_delete">

Deletes a single project endpoint.

```sql
DELETE FROM google.networksecurity.firewall_endpoints
WHERE locations_id = '{{ locations_id }}' --required
AND firewall_endpoints_id = '{{ firewall_endpoints_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
