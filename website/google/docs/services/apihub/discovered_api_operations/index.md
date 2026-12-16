--- 
title: discovered_api_operations
hide_title: false
hide_table_of_contents: false
keywords:
  - discovered_api_operations
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the discovered_api_operations resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>discovered_api_operations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="discovered_api_operations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.discovered_api_operations" /></td></tr>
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
    <td>Identifier. The name of the discovered API Operation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/discoveredApiObservations/&#123;discovered_api_observation&#125;/discoveredApiOperations/&#123;discovered_api_operation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="classification" /></td>
    <td><code>string</code></td>
    <td>Output only. The classification of the discovered API operation. (CLASSIFICATION_UNSPECIFIED, KNOWN, UNKNOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The number of occurrences of this API Operation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp of the discovered API operation in API Hub.</td>
</tr>
<tr>
    <td><CopyableCode code="firstSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. First seen time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="httpOperation" /></td>
    <td><code>object</code></td>
    <td>Optional. An HTTP Operation. (id: GoogleCloudApihubV1HttpOperationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Last seen time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="matchResults" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of matched results for the discovered API operation. This will be populated only if the classification is known. The current usecase is for a single match. Keeping it repeated to support multiple matches in future.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>object</code></td>
    <td>SourceMetadata represents the metadata for a resource at the source. (id: GoogleCloudApihubV1SourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp of the discovered API operation in API Hub.</td>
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
    <td>Identifier. The name of the discovered API Operation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/discoveredApiObservations/&#123;discovered_api_observation&#125;/discoveredApiOperations/&#123;discovered_api_operation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="classification" /></td>
    <td><code>string</code></td>
    <td>Output only. The classification of the discovered API operation. (CLASSIFICATION_UNSPECIFIED, KNOWN, UNKNOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="count" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The number of occurrences of this API Operation.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp of the discovered API operation in API Hub.</td>
</tr>
<tr>
    <td><CopyableCode code="firstSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. First seen time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="httpOperation" /></td>
    <td><code>object</code></td>
    <td>Optional. An HTTP Operation. (id: GoogleCloudApihubV1HttpOperationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Last seen time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="matchResults" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of matched results for the discovered API operation. This will be populated only if the classification is known. The current usecase is for a single match. Keeping it repeated to support multiple matches in future.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>object</code></td>
    <td>SourceMetadata represents the metadata for a resource at the source. (id: GoogleCloudApihubV1SourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp of the discovered API operation in API Hub.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovered_api_observations_id"><code>discovered_api_observations_id</code></a>, <a href="#parameter-discovered_api_operations_id"><code>discovered_api_operations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DiscoveredAPIOperation in a given project, location, ApiObservation and ApiOperation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovered_api_observations_id"><code>discovered_api_observations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the DiscoveredAPIOperations in a given project, location and ApiObservation.</td>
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
<tr id="parameter-discovered_api_operations_id">
    <td><CopyableCode code="discovered_api_operations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: discoveredApiOperationsId)</td>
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

Gets a DiscoveredAPIOperation in a given project, location, ApiObservation and ApiOperation.

```sql
SELECT
name,
classification,
count,
createTime,
firstSeenTime,
httpOperation,
lastSeenTime,
matchResults,
sourceMetadata,
updateTime
FROM google.apihub.discovered_api_operations
WHERE locations_id = '{{ locations_id }}' -- required
AND discovered_api_observations_id = '{{ discovered_api_observations_id }}' -- required
AND discovered_api_operations_id = '{{ discovered_api_operations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the DiscoveredAPIOperations in a given project, location and ApiObservation.

```sql
SELECT
name,
classification,
count,
createTime,
firstSeenTime,
httpOperation,
lastSeenTime,
matchResults,
sourceMetadata,
updateTime
FROM google.apihub.discovered_api_operations
WHERE locations_id = '{{ locations_id }}' -- required
AND discovered_api_observations_id = '{{ discovered_api_observations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
