--- 
title: network_paths
hide_title: false
hide_table_of_contents: false
keywords:
  - network_paths
  - networkmanagement
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the network_paths resource in the google networkmanagement service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>network_paths</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="network_paths" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkmanagement.network_paths" /></td></tr>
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
    <td>Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;/networkPaths/&#123;network_path&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkPath was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Output only. IP address or hostname of the network path destination.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationGeoLocation" /></td>
    <td><code>object</code></td>
    <td>Output only. Geographical location of the destination MonitoringPoint. (id: GeoLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="destinationMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the destination MonitoringPoint. This id may not point to a resource in the Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The display name of the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="dualEnded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates if the network path is dual ended. When true, the network path is measured both: from both source to destination, and from destination to source. When false, the network path is measured from the source through the destination back to the source (round trip measurement).</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Is monitoring enabled for the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. The monitoring status of the network path. (MONITORING_STATUS_UNSPECIFIED, MONITORING, POLICY_MISMATCH, MONITORING_POINT_OFFLINE, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="networkProtocol" /></td>
    <td><code>string</code></td>
    <td>Output only. The network protocol of the network path. (NETWORK_PROTOCOL_UNSPECIFIED, ICMP, UDP, TCP)</td>
</tr>
<tr>
    <td><CopyableCode code="providerTags" /></td>
    <td><code>array</code></td>
    <td>Output only. The provider tags of the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="providerUiUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to provider's UI; link shows the NetworkPath.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the source MonitoringPoint. This id may not point to a resource in the Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkPath was updated.</td>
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
    <td>Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;/networkPaths/&#123;network_path&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkPath was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Output only. IP address or hostname of the network path destination.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationGeoLocation" /></td>
    <td><code>object</code></td>
    <td>Output only. Geographical location of the destination MonitoringPoint. (id: GeoLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="destinationMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the destination MonitoringPoint. This id may not point to a resource in the Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. The display name of the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="dualEnded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates if the network path is dual ended. When true, the network path is measured both: from both source to destination, and from destination to source. When false, the network path is measured from the source through the destination back to the source (round trip measurement).</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Is monitoring enabled for the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. The monitoring status of the network path. (MONITORING_STATUS_UNSPECIFIED, MONITORING, POLICY_MISMATCH, MONITORING_POINT_OFFLINE, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="networkProtocol" /></td>
    <td><code>string</code></td>
    <td>Output only. The network protocol of the network path. (NETWORK_PROTOCOL_UNSPECIFIED, ICMP, UDP, TCP)</td>
</tr>
<tr>
    <td><CopyableCode code="providerTags" /></td>
    <td><code>array</code></td>
    <td>Output only. The provider tags of the network path.</td>
</tr>
<tr>
    <td><CopyableCode code="providerUiUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to provider's UI; link shows the NetworkPath.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the source MonitoringPoint. This id may not point to a resource in the Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkPath was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-network_paths_id"><code>network_paths_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the NetworkPath resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists NetworkPaths for a given network monitoring provider.</td>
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
<tr id="parameter-network_monitoring_providers_id">
    <td><CopyableCode code="network_monitoring_providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networkMonitoringProvidersId)</td>
</tr>
<tr id="parameter-network_paths_id">
    <td><CopyableCode code="network_paths_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networkPathsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the NetworkPath resource.

```sql
SELECT
name,
createTime,
destination,
destinationGeoLocation,
destinationMonitoringPointId,
displayName,
dualEnded,
monitoringEnabled,
monitoringPolicyDisplayName,
monitoringPolicyId,
monitoringStatus,
networkProtocol,
providerTags,
providerUiUri,
sourceMonitoringPointId,
updateTime
FROM google.networkmanagement.network_paths
WHERE locations_id = '{{ locations_id }}' -- required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' -- required
AND network_paths_id = '{{ network_paths_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists NetworkPaths for a given network monitoring provider.

```sql
SELECT
name,
createTime,
destination,
destinationGeoLocation,
destinationMonitoringPointId,
displayName,
dualEnded,
monitoringEnabled,
monitoringPolicyDisplayName,
monitoringPolicyId,
monitoringStatus,
networkProtocol,
providerTags,
providerUiUri,
sourceMonitoringPointId,
updateTime
FROM google.networkmanagement.network_paths
WHERE locations_id = '{{ locations_id }}' -- required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
