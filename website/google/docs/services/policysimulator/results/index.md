--- 
title: results
hide_title: false
hide_table_of_contents: false
keywords:
  - results
  - policysimulator
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the results resource in the google policysimulator service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>results</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="results" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.policysimulator.results" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_replays_results_list"
    values={[
        { label: 'folders_locations_replays_results_list', value: 'folders_locations_replays_results_list' },
        { label: 'organizations_locations_replays_results_list', value: 'organizations_locations_replays_results_list' },
        { label: 'projects_locations_replays_results_list', value: 'projects_locations_replays_results_list' }
    ]}
>
<TabItem value="folders_locations_replays_results_list">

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
    <td>The resource name of the `ReplayResult`, in the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;/results/&#123;replay-result-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36/results/1234`</td>
</tr>
<tr>
    <td><CopyableCode code="accessTuple" /></td>
    <td><code>object</code></td>
    <td>The access tuple that was replayed. This field includes information about the principal, resource, and permission that were involved in the access attempt. (id: GoogleCloudPolicysimulatorV1AccessTuple)</td>
</tr>
<tr>
    <td><CopyableCode code="diff" /></td>
    <td><code>object</code></td>
    <td>The difference between the principal's access under the current (baseline) policies and the principal's access under the proposed (simulated) policies. This field is only included for access tuples that were successfully replayed and had different results under the current policies and the proposed policies. (id: GoogleCloudPolicysimulatorV1ReplayDiff)</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenDate" /></td>
    <td><code>object</code></td>
    <td>The latest date this access tuple was seen in the logs. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>The Replay that the access tuple was included in.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_replays_results_list">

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
    <td>The resource name of the `ReplayResult`, in the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;/results/&#123;replay-result-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36/results/1234`</td>
</tr>
<tr>
    <td><CopyableCode code="accessTuple" /></td>
    <td><code>object</code></td>
    <td>The access tuple that was replayed. This field includes information about the principal, resource, and permission that were involved in the access attempt. (id: GoogleCloudPolicysimulatorV1AccessTuple)</td>
</tr>
<tr>
    <td><CopyableCode code="diff" /></td>
    <td><code>object</code></td>
    <td>The difference between the principal's access under the current (baseline) policies and the principal's access under the proposed (simulated) policies. This field is only included for access tuples that were successfully replayed and had different results under the current policies and the proposed policies. (id: GoogleCloudPolicysimulatorV1ReplayDiff)</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenDate" /></td>
    <td><code>object</code></td>
    <td>The latest date this access tuple was seen in the logs. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>The Replay that the access tuple was included in.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_replays_results_list">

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
    <td>The resource name of the `ReplayResult`, in the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;/results/&#123;replay-result-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36/results/1234`</td>
</tr>
<tr>
    <td><CopyableCode code="accessTuple" /></td>
    <td><code>object</code></td>
    <td>The access tuple that was replayed. This field includes information about the principal, resource, and permission that were involved in the access attempt. (id: GoogleCloudPolicysimulatorV1AccessTuple)</td>
</tr>
<tr>
    <td><CopyableCode code="diff" /></td>
    <td><code>object</code></td>
    <td>The difference between the principal's access under the current (baseline) policies and the principal's access under the proposed (simulated) policies. This field is only included for access tuples that were successfully replayed and had different results under the current policies and the proposed policies. (id: GoogleCloudPolicysimulatorV1ReplayDiff)</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: GoogleRpcStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="lastSeenDate" /></td>
    <td><code>object</code></td>
    <td>The latest date this access tuple was seen in the logs. (id: GoogleTypeDate)</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>The Replay that the access tuple was included in.</td>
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
    <td><a href="#folders_locations_replays_results_list"><CopyableCode code="folders_locations_replays_results_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the results of running a Replay.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_replays_results_list"><CopyableCode code="organizations_locations_replays_results_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the results of running a Replay.</td>
</tr>
<tr>
    <td><a href="#projects_locations_replays_results_list"><CopyableCode code="projects_locations_replays_results_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the results of running a Replay.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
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
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-replays_id">
    <td><CopyableCode code="replays_id" /></td>
    <td><code>string</code></td>
    <td> (wire: replaysId)</td>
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
    defaultValue="folders_locations_replays_results_list"
    values={[
        { label: 'folders_locations_replays_results_list', value: 'folders_locations_replays_results_list' },
        { label: 'organizations_locations_replays_results_list', value: 'organizations_locations_replays_results_list' },
        { label: 'projects_locations_replays_results_list', value: 'projects_locations_replays_results_list' }
    ]}
>
<TabItem value="folders_locations_replays_results_list">

Lists the results of running a Replay.

```sql
SELECT
name,
accessTuple,
diff,
error,
lastSeenDate,
parent
FROM google.policysimulator.results
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_replays_results_list">

Lists the results of running a Replay.

```sql
SELECT
name,
accessTuple,
diff,
error,
lastSeenDate,
parent
FROM google.policysimulator.results
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_replays_results_list">

Lists the results of running a Replay.

```sql
SELECT
name,
accessTuple,
diff,
error,
lastSeenDate,
parent
FROM google.policysimulator.results
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
