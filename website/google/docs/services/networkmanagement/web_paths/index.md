--- 
title: web_paths
hide_title: false
hide_table_of_contents: false
keywords:
  - web_paths
  - networkmanagement
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the web_paths resource in the google networkmanagement service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>web_paths</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="web_paths" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkmanagement.web_paths" /></td></tr>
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
    <td>Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;/webPaths/&#123;web_path&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the WebPath was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Output only. Web monitoring target.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationGeoLocation" /></td>
    <td><code>object</code></td>
    <td>Output only. Geographical location of the destination. (id: GeoLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="interval" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. Monitoring interval.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Is monitoring enabled for the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. The monitoring status of the WebPath. (MONITORING_STATUS_UNSPECIFIED, MONITORING, POLICY_MISMATCH, MONITORING_POINT_OFFLINE, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providerTags" /></td>
    <td><code>array</code></td>
    <td>Output only. The provider tags of the web path.</td>
</tr>
<tr>
    <td><CopyableCode code="providerUiUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to provider's UI; link shows the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedNetworkPathId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the related NetworkPath.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the source MonitoringPoint.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the WebPath was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="workflowType" /></td>
    <td><code>string</code></td>
    <td>Output only. The workflow type of the WebPath. (WORKFLOW_TYPE_UNSPECIFIED, BROWSER, HTTP)</td>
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
    <td>Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;/webPaths/&#123;web_path&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the WebPath was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Output only. Web monitoring target.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationGeoLocation" /></td>
    <td><code>object</code></td>
    <td>Output only. Geographical location of the destination. (id: GeoLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="interval" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Output only. Monitoring interval.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Is monitoring enabled for the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyDisplayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringPolicyId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the monitoring policy.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. The monitoring status of the WebPath. (MONITORING_STATUS_UNSPECIFIED, MONITORING, POLICY_MISMATCH, MONITORING_POINT_OFFLINE, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providerTags" /></td>
    <td><code>array</code></td>
    <td>Output only. The provider tags of the web path.</td>
</tr>
<tr>
    <td><CopyableCode code="providerUiUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to provider's UI; link shows the WebPath.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedNetworkPathId" /></td>
    <td><code>string</code></td>
    <td>Output only. Provider's UUID of the related NetworkPath.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMonitoringPointId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the source MonitoringPoint.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the WebPath was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="workflowType" /></td>
    <td><code>string</code></td>
    <td>Output only. The workflow type of the WebPath. (WORKFLOW_TYPE_UNSPECIFIED, BROWSER, HTTP)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-web_paths_id"><code>web_paths_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the WebPath resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists WebPaths for a given network monitoring provider.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-web_paths_id">
    <td><CopyableCode code="web_paths_id" /></td>
    <td><code>string</code></td>
    <td> (wire: webPathsId)</td>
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

Gets the WebPath resource.

```sql
SELECT
name,
createTime,
destination,
destinationGeoLocation,
displayName,
interval,
monitoringEnabled,
monitoringPolicyDisplayName,
monitoringPolicyId,
monitoringStatus,
providerTags,
providerUiUri,
relatedNetworkPathId,
sourceMonitoringPointId,
updateTime,
workflowType
FROM google.networkmanagement.web_paths
WHERE locations_id = '{{ locations_id }}' -- required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' -- required
AND web_paths_id = '{{ web_paths_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists WebPaths for a given network monitoring provider.

```sql
SELECT
name,
createTime,
destination,
destinationGeoLocation,
displayName,
interval,
monitoringEnabled,
monitoringPolicyDisplayName,
monitoringPolicyId,
monitoringStatus,
providerTags,
providerUiUri,
relatedNetworkPathId,
sourceMonitoringPointId,
updateTime,
workflowType
FROM google.networkmanagement.web_paths
WHERE locations_id = '{{ locations_id }}' -- required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
