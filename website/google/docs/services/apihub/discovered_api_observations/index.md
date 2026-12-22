--- 
title: discovered_api_observations
hide_title: false
hide_table_of_contents: false
keywords:
  - discovered_api_observations
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the discovered_api_observations resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>discovered_api_observations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="discovered_api_observations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.discovered_api_observations" /></td></tr>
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
    <td>Identifier. The name of the discovered API Observation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/discoveredApiObservations/&#123;discovered_api_observation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="apiOperationCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The number of observed API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp of the observation in API Hub.</td>
</tr>
<tr>
    <td><CopyableCode code="hostname" /></td>
    <td><code>string</code></td>
    <td>Optional. The hostname of requests processed for this Observation.</td>
</tr>
<tr>
    <td><CopyableCode code="knownOperationsCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of known API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="lastEventDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Last event detected time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="origin" /></td>
    <td><code>string</code></td>
    <td>Optional. For an observation pushed from a Google Cloud resource, this would be the Google Cloud project id.</td>
</tr>
<tr>
    <td><CopyableCode code="serverIps" /></td>
    <td><code>array</code></td>
    <td>Optional. The IP address (IPv4 or IPv6) of the origin server that the request was sent to. This field can include port information. Examples: `"192.168.1.1"`, `"10.0.0.1:80"`, `"FE80::0202:B3FF:FE1E:8329"`.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLocations" /></td>
    <td><code>array</code></td>
    <td>Optional. The location of the observation source.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>object</code></td>
    <td>SourceMetadata represents the metadata for a resource at the source. (id: GoogleCloudApihubV1SourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceTypes" /></td>
    <td><code>array</code></td>
    <td>Optional. The type of the source from which the observation was collected.</td>
</tr>
<tr>
    <td><CopyableCode code="style" /></td>
    <td><code>string</code></td>
    <td>Optional. Style of ApiObservation (STYLE_UNSPECIFIED, REST, GRPC, GRAPHQL)</td>
</tr>
<tr>
    <td><CopyableCode code="unknownOperationsCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of unknown API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp of the observation in API Hub.</td>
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
    <td>Identifier. The name of the discovered API Observation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/discoveredApiObservations/&#123;discovered_api_observation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="apiOperationCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The number of observed API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp of the observation in API Hub.</td>
</tr>
<tr>
    <td><CopyableCode code="hostname" /></td>
    <td><code>string</code></td>
    <td>Optional. The hostname of requests processed for this Observation.</td>
</tr>
<tr>
    <td><CopyableCode code="knownOperationsCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of known API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="lastEventDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Last event detected time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="origin" /></td>
    <td><code>string</code></td>
    <td>Optional. For an observation pushed from a Google Cloud resource, this would be the Google Cloud project id.</td>
</tr>
<tr>
    <td><CopyableCode code="serverIps" /></td>
    <td><code>array</code></td>
    <td>Optional. The IP address (IPv4 or IPv6) of the origin server that the request was sent to. This field can include port information. Examples: `"192.168.1.1"`, `"10.0.0.1:80"`, `"FE80::0202:B3FF:FE1E:8329"`.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLocations" /></td>
    <td><code>array</code></td>
    <td>Optional. The location of the observation source.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>object</code></td>
    <td>SourceMetadata represents the metadata for a resource at the source. (id: GoogleCloudApihubV1SourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceTypes" /></td>
    <td><code>array</code></td>
    <td>Optional. The type of the source from which the observation was collected.</td>
</tr>
<tr>
    <td><CopyableCode code="style" /></td>
    <td><code>string</code></td>
    <td>Optional. Style of ApiObservation (STYLE_UNSPECIFIED, REST, GRPC, GRAPHQL)</td>
</tr>
<tr>
    <td><CopyableCode code="unknownOperationsCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of unknown API Operations.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp of the observation in API Hub.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovered_api_observations_id"><code>discovered_api_observations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DiscoveredAPIObservation in a given project, location and ApiObservation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the DiscoveredAPIObservations in a given project and location.</td>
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
<tr id="parameter-discovered_api_observations_id">
    <td><CopyableCode code="discovered_api_observations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: discoveredApiObservationsId)</td>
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

Gets a DiscoveredAPIObservation in a given project, location and ApiObservation.

```sql
SELECT
name,
apiOperationCount,
createTime,
hostname,
knownOperationsCount,
lastEventDetectedTime,
origin,
serverIps,
sourceLocations,
sourceMetadata,
sourceTypes,
style,
unknownOperationsCount,
updateTime
FROM google.apihub.discovered_api_observations
WHERE locations_id = '{{ locations_id }}' -- required
AND discovered_api_observations_id = '{{ discovered_api_observations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the DiscoveredAPIObservations in a given project and location.

```sql
SELECT
name,
apiOperationCount,
createTime,
hostname,
knownOperationsCount,
lastEventDetectedTime,
origin,
serverIps,
sourceLocations,
sourceMetadata,
sourceTypes,
style,
unknownOperationsCount,
updateTime
FROM google.apihub.discovered_api_observations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
