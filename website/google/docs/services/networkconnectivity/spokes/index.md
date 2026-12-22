--- 
title: spokes
hide_title: false
hide_table_of_contents: false
keywords:
  - spokes
  - networkconnectivity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the spokes resource in the google networkconnectivity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>spokes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="spokes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkconnectivity.spokes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'list_spokes', value: 'list_spokes' }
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
    <td>Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/&#123;project_number&#125;/locations/&#123;region&#125;/spokes/&#123;spoke_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="fieldPathsPendingUpdate" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of fields waiting for hub administrator's approval.</td>
</tr>
<tr>
    <td><CopyableCode code="gateway" /></td>
    <td><code>object</code></td>
    <td>Optional. This is a gateway that can apply specialized processing to traffic going through it. (id: Gateway)</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the group that this spoke is associated with.</td>
</tr>
<tr>
    <td><CopyableCode code="hub" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the hub that this spoke is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional labels in key-value pair format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).</td>
</tr>
<tr>
    <td><CopyableCode code="linkedInterconnectAttachments" /></td>
    <td><code>object</code></td>
    <td>Optional. VLAN attachments that are associated with the spoke. (id: LinkedInterconnectAttachments)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedProducerVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. The linked producer VPC that is associated with the spoke. (id: LinkedProducerVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedRouterApplianceInstances" /></td>
    <td><code>object</code></td>
    <td>Optional. Router appliance instances that are associated with the spoke. (id: LinkedRouterApplianceInstances)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. VPC network that is associated with the spoke. (id: LinkedVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpnTunnels" /></td>
    <td><code>object</code></td>
    <td>Optional. VPN tunnels that are associated with the spoke. (id: LinkedVpnTunnels)</td>
</tr>
<tr>
    <td><CopyableCode code="reasons" /></td>
    <td><code>array</code></td>
    <td>Output only. The reasons for current state of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="spokeType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of resource associated with the spoke. (SPOKE_TYPE_UNSPECIFIED, VPN_TUNNEL, INTERCONNECT_ATTACHMENT, ROUTER_APPLIANCE, VPC_NETWORK, GATEWAY, PRODUCER_VPC_NETWORK)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current lifecycle state of this spoke. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ACCEPTING, REJECTING, UPDATING, INACTIVE, OBSOLETE, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="uniqueId" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different `unique_id`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was last updated.</td>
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
    <td>Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/&#123;project_number&#125;/locations/&#123;region&#125;/spokes/&#123;spoke_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="fieldPathsPendingUpdate" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of fields waiting for hub administrator's approval.</td>
</tr>
<tr>
    <td><CopyableCode code="gateway" /></td>
    <td><code>object</code></td>
    <td>Optional. This is a gateway that can apply specialized processing to traffic going through it. (id: Gateway)</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the group that this spoke is associated with.</td>
</tr>
<tr>
    <td><CopyableCode code="hub" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the hub that this spoke is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional labels in key-value pair format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).</td>
</tr>
<tr>
    <td><CopyableCode code="linkedInterconnectAttachments" /></td>
    <td><code>object</code></td>
    <td>Optional. VLAN attachments that are associated with the spoke. (id: LinkedInterconnectAttachments)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedProducerVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. The linked producer VPC that is associated with the spoke. (id: LinkedProducerVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedRouterApplianceInstances" /></td>
    <td><code>object</code></td>
    <td>Optional. Router appliance instances that are associated with the spoke. (id: LinkedRouterApplianceInstances)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. VPC network that is associated with the spoke. (id: LinkedVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpnTunnels" /></td>
    <td><code>object</code></td>
    <td>Optional. VPN tunnels that are associated with the spoke. (id: LinkedVpnTunnels)</td>
</tr>
<tr>
    <td><CopyableCode code="reasons" /></td>
    <td><code>array</code></td>
    <td>Output only. The reasons for current state of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="spokeType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of resource associated with the spoke. (SPOKE_TYPE_UNSPECIFIED, VPN_TUNNEL, INTERCONNECT_ATTACHMENT, ROUTER_APPLIANCE, VPC_NETWORK, GATEWAY, PRODUCER_VPC_NETWORK)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current lifecycle state of this spoke. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ACCEPTING, REJECTING, UPDATING, INACTIVE, OBSOLETE, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="uniqueId" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different `unique_id`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_spokes">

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
    <td>Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/&#123;project_number&#125;/locations/&#123;region&#125;/spokes/&#123;spoke_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="fieldPathsPendingUpdate" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of fields waiting for hub administrator's approval.</td>
</tr>
<tr>
    <td><CopyableCode code="gateway" /></td>
    <td><code>object</code></td>
    <td>Optional. This is a gateway that can apply specialized processing to traffic going through it. (id: Gateway)</td>
</tr>
<tr>
    <td><CopyableCode code="group" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the group that this spoke is associated with.</td>
</tr>
<tr>
    <td><CopyableCode code="hub" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of the hub that this spoke is attached to.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional labels in key-value pair format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).</td>
</tr>
<tr>
    <td><CopyableCode code="linkedInterconnectAttachments" /></td>
    <td><code>object</code></td>
    <td>Optional. VLAN attachments that are associated with the spoke. (id: LinkedInterconnectAttachments)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedProducerVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. The linked producer VPC that is associated with the spoke. (id: LinkedProducerVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedRouterApplianceInstances" /></td>
    <td><code>object</code></td>
    <td>Optional. Router appliance instances that are associated with the spoke. (id: LinkedRouterApplianceInstances)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpcNetwork" /></td>
    <td><code>object</code></td>
    <td>Optional. VPC network that is associated with the spoke. (id: LinkedVpcNetwork)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedVpnTunnels" /></td>
    <td><code>object</code></td>
    <td>Optional. VPN tunnels that are associated with the spoke. (id: LinkedVpnTunnels)</td>
</tr>
<tr>
    <td><CopyableCode code="reasons" /></td>
    <td><code>array</code></td>
    <td>Output only. The reasons for current state of the spoke.</td>
</tr>
<tr>
    <td><CopyableCode code="spokeType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of resource associated with the spoke. (SPOKE_TYPE_UNSPECIFIED, VPN_TUNNEL, INTERCONNECT_ATTACHMENT, ROUTER_APPLIANCE, VPC_NETWORK, GATEWAY, PRODUCER_VPC_NETWORK)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current lifecycle state of this spoke. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, ACCEPTING, REJECTING, UPDATING, INACTIVE, OBSOLETE, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="uniqueId" /></td>
    <td><code>string</code></td>
    <td>Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different `unique_id`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the spoke was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-spokes_id"><code>spokes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details about a Network Connectivity Center spoke.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the Network Connectivity Center spokes in a specified project and location.</td>
</tr>
<tr>
    <td><a href="#list_spokes"><CopyableCode code="list_spokes" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-hubs_id"><code>hubs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-spoke_locations"><code>spoke_locations</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists the Network Connectivity Center spokes associated with a specified hub and location. The list includes both spokes that are attached to the hub and spokes that have been proposed but not yet accepted.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-spoke_id"><code>spoke_id</code></a></td>
    <td>Creates a Network Connectivity Center spoke.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-spokes_id"><code>spokes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a Network Connectivity Center spoke.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-spokes_id"><code>spokes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a Network Connectivity Center spoke.</td>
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
<tr id="parameter-hubs_id">
    <td><CopyableCode code="hubs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: hubsId)</td>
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
<tr id="parameter-spokes_id">
    <td><CopyableCode code="spokes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: spokesId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-spoke_id">
    <td><CopyableCode code="spoke_id" /></td>
    <td><code>string</code></td>
    <td> (wire: spokeId)</td>
</tr>
<tr id="parameter-spoke_locations">
    <td><CopyableCode code="spoke_locations" /></td>
    <td><code>string</code></td>
    <td> (wire: spokeLocations)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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
        { label: 'list', value: 'list' },
        { label: 'list_spokes', value: 'list_spokes' }
    ]}
>
<TabItem value="get">

Gets details about a Network Connectivity Center spoke.

```sql
SELECT
name,
createTime,
description,
etag,
fieldPathsPendingUpdate,
gateway,
group,
hub,
labels,
linkedInterconnectAttachments,
linkedProducerVpcNetwork,
linkedRouterApplianceInstances,
linkedVpcNetwork,
linkedVpnTunnels,
reasons,
spokeType,
state,
uniqueId,
updateTime
FROM google.networkconnectivity.spokes
WHERE locations_id = '{{ locations_id }}' -- required
AND spokes_id = '{{ spokes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the Network Connectivity Center spokes in a specified project and location.

```sql
SELECT
name,
createTime,
description,
etag,
fieldPathsPendingUpdate,
gateway,
group,
hub,
labels,
linkedInterconnectAttachments,
linkedProducerVpcNetwork,
linkedRouterApplianceInstances,
linkedVpcNetwork,
linkedVpnTunnels,
reasons,
spokeType,
state,
uniqueId,
updateTime
FROM google.networkconnectivity.spokes
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list_spokes">

Lists the Network Connectivity Center spokes associated with a specified hub and location. The list includes both spokes that are attached to the hub and spokes that have been proposed but not yet accepted.

```sql
SELECT
name,
createTime,
description,
etag,
fieldPathsPendingUpdate,
gateway,
group,
hub,
labels,
linkedInterconnectAttachments,
linkedProducerVpcNetwork,
linkedRouterApplianceInstances,
linkedVpcNetwork,
linkedVpnTunnels,
reasons,
spokeType,
state,
uniqueId,
updateTime
FROM google.networkconnectivity.spokes
WHERE hubs_id = '{{ hubs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND spoke_locations = '{{ spoke_locations }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Network Connectivity Center spoke.

```sql
INSERT INTO google.networkconnectivity.spokes (
data__description,
data__etag,
data__gateway,
data__group,
data__hub,
data__labels,
data__linkedInterconnectAttachments,
data__linkedProducerVpcNetwork,
data__linkedRouterApplianceInstances,
data__linkedVpcNetwork,
data__linkedVpnTunnels,
data__name,
locations_id,
projectsId,
request_id,
spoke_id
)
SELECT 
'{{ description }}',
'{{ etag }}',
'{{ gateway }}',
'{{ group }}',
'{{ hub }}',
'{{ labels }}',
'{{ linkedInterconnectAttachments }}',
'{{ linkedProducerVpcNetwork }}',
'{{ linkedRouterApplianceInstances }}',
'{{ linkedVpcNetwork }}',
'{{ linkedVpnTunnels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ spoke_id }}'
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
- name: spokes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the spokes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the spokes resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. An optional description of the spoke.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: gateway
      description: |
        Optional. This is a gateway that can apply specialized processing to traffic going through it.
      value:
        capacity: "{{ capacity }}"
        cloudRouters:
          - "{{ cloudRouters }}"
        ipRangeReservations:
          - ipRange: "{{ ipRange }}"
        sacAttachment: "{{ sacAttachment }}"
    - name: group
      value: "{{ group }}"
      description: |
        Optional. The name of the group that this spoke is associated with.
    - name: hub
      value: "{{ hub }}"
      description: |
        Immutable. The name of the hub that this spoke is attached to.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional labels in key-value pair format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).
    - name: linkedInterconnectAttachments
      description: |
        Optional. VLAN attachments that are associated with the spoke.
      value:
        excludeExportRanges:
          - "{{ excludeExportRanges }}"
        excludeImportRanges:
          - "{{ excludeImportRanges }}"
        includeExportRanges:
          - "{{ includeExportRanges }}"
        includeImportRanges:
          - "{{ includeImportRanges }}"
        proposedExcludeExportRanges:
          - "{{ proposedExcludeExportRanges }}"
        proposedExcludeImportRanges:
          - "{{ proposedExcludeImportRanges }}"
        proposedIncludeExportRanges:
          - "{{ proposedIncludeExportRanges }}"
        proposedIncludeImportRanges:
          - "{{ proposedIncludeImportRanges }}"
        siteToSiteDataTransfer: {{ siteToSiteDataTransfer }}
        uris:
          - "{{ uris }}"
        vpcNetwork: "{{ vpcNetwork }}"
    - name: linkedProducerVpcNetwork
      description: |
        Optional. The linked producer VPC that is associated with the spoke.
      value:
        excludeExportRanges:
          - "{{ excludeExportRanges }}"
        includeExportRanges:
          - "{{ includeExportRanges }}"
        network: "{{ network }}"
        peering: "{{ peering }}"
        producerNetwork: "{{ producerNetwork }}"
        proposedExcludeExportRanges:
          - "{{ proposedExcludeExportRanges }}"
        proposedIncludeExportRanges:
          - "{{ proposedIncludeExportRanges }}"
        serviceConsumerVpcSpoke: "{{ serviceConsumerVpcSpoke }}"
    - name: linkedRouterApplianceInstances
      description: |
        Optional. Router appliance instances that are associated with the spoke.
      value:
        excludeExportRanges:
          - "{{ excludeExportRanges }}"
        excludeImportRanges:
          - "{{ excludeImportRanges }}"
        includeExportRanges:
          - "{{ includeExportRanges }}"
        includeImportRanges:
          - "{{ includeImportRanges }}"
        instances:
          - ipAddress: "{{ ipAddress }}"
            virtualMachine: "{{ virtualMachine }}"
        proposedExcludeExportRanges:
          - "{{ proposedExcludeExportRanges }}"
        proposedExcludeImportRanges:
          - "{{ proposedExcludeImportRanges }}"
        proposedIncludeExportRanges:
          - "{{ proposedIncludeExportRanges }}"
        proposedIncludeImportRanges:
          - "{{ proposedIncludeImportRanges }}"
        siteToSiteDataTransfer: {{ siteToSiteDataTransfer }}
        vpcNetwork: "{{ vpcNetwork }}"
    - name: linkedVpcNetwork
      description: |
        Optional. VPC network that is associated with the spoke.
      value:
        excludeExportRanges:
          - "{{ excludeExportRanges }}"
        includeExportRanges:
          - "{{ includeExportRanges }}"
        producerVpcSpokes:
          - "{{ producerVpcSpokes }}"
        proposedExcludeExportRanges:
          - "{{ proposedExcludeExportRanges }}"
        proposedIncludeExportRanges:
          - "{{ proposedIncludeExportRanges }}"
        uri: "{{ uri }}"
    - name: linkedVpnTunnels
      description: |
        Optional. VPN tunnels that are associated with the spoke.
      value:
        excludeExportRanges:
          - "{{ excludeExportRanges }}"
        excludeImportRanges:
          - "{{ excludeImportRanges }}"
        includeExportRanges:
          - "{{ includeExportRanges }}"
        includeImportRanges:
          - "{{ includeImportRanges }}"
        proposedExcludeExportRanges:
          - "{{ proposedExcludeExportRanges }}"
        proposedExcludeImportRanges:
          - "{{ proposedExcludeImportRanges }}"
        proposedIncludeExportRanges:
          - "{{ proposedIncludeExportRanges }}"
        proposedIncludeImportRanges:
          - "{{ proposedIncludeImportRanges }}"
        siteToSiteDataTransfer: {{ siteToSiteDataTransfer }}
        uris:
          - "{{ uris }}"
        vpcNetwork: "{{ vpcNetwork }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The name of the spoke. Spoke names must be unique. They use the following form: \`projects/{project_number}/locations/{region}/spokes/{spoke_id}\`
    - name: request_id
      value: "{{ request_id }}"
    - name: spoke_id
      value: "{{ spoke_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the parameters of a Network Connectivity Center spoke.

```sql
UPDATE google.networkconnectivity.spokes
SET 
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__gateway = '{{ gateway }}',
data__group = '{{ group }}',
data__hub = '{{ hub }}',
data__labels = '{{ labels }}',
data__linkedInterconnectAttachments = '{{ linkedInterconnectAttachments }}',
data__linkedProducerVpcNetwork = '{{ linkedProducerVpcNetwork }}',
data__linkedRouterApplianceInstances = '{{ linkedRouterApplianceInstances }}',
data__linkedVpcNetwork = '{{ linkedVpcNetwork }}',
data__linkedVpnTunnels = '{{ linkedVpnTunnels }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND spokes_id = '{{ spokes_id }}' --required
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a Network Connectivity Center spoke.

```sql
DELETE FROM google.networkconnectivity.spokes
WHERE locations_id = '{{ locations_id }}' --required
AND spokes_id = '{{ spokes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
