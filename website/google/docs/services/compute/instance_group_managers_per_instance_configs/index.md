--- 
title: instance_group_managers_per_instance_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - instance_group_managers_per_instance_configs
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instance_group_managers_per_instance_configs resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instance_group_managers_per_instance_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instance_group_managers_per_instance_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.instance_group_managers_per_instance_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list_per_instance_configs"
    values={[
        { label: 'list_per_instance_configs', value: 'list_per_instance_configs' },
        { label: 'region_instance_group_managers_list_per_instance_configs', value: 'region_instance_group_managers_list_per_instance_configs' }
    ]}
>
<TabItem value="list_per_instance_configs">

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
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The list of PerInstanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="region_instance_group_managers_list_per_instance_configs">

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
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output Only] The list of PerInstanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Informational warning message.</td>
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
    <td><a href="#list_per_instance_configs"><CopyableCode code="list_per_instance_configs" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists all of the per-instance configurations defined for the managed<br />instance group. The orderBy query parameter is not supported.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_managers_list_per_instance_configs"><CopyableCode code="region_instance_group_managers_list_per_instance_configs" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists all of the per-instance configurations defined for the managed<br />instance group. The orderBy query parameter is not supported.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_managers_update_per_instance_configs"><CopyableCode code="region_instance_group_managers_update_per_instance_configs" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Inserts or updates per-instance configurations for the managed instance<br />group. perInstanceConfig.name serves as a key used to<br />distinguish whether to perform insert or patch.</td>
</tr>
<tr>
    <td><a href="#update_per_instance_configs"><CopyableCode code="update_per_instance_configs" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Inserts or updates per-instance configurations for the managed instance<br />group. perInstanceConfig.name serves as a key used to<br />distinguish whether to perform insert or patch.</td>
</tr>
<tr>
    <td><a href="#delete_per_instance_configs"><CopyableCode code="delete_per_instance_configs" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Deletes selected per-instance configurations for the managed instance<br />group.</td>
</tr>
<tr>
    <td><a href="#region_instance_group_managers_delete_per_instance_configs"><CopyableCode code="region_instance_group_managers_delete_per_instance_configs" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-instance_group_manager"><code>instance_group_manager</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Deletes selected per-instance configurations for the managed instance<br />group.</td>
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
<tr id="parameter-instance_group_manager">
    <td><CopyableCode code="instance_group_manager" /></td>
    <td><code>string</code></td>
    <td> (wire: instanceGroupManager)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list_per_instance_configs"
    values={[
        { label: 'list_per_instance_configs', value: 'list_per_instance_configs' },
        { label: 'region_instance_group_managers_list_per_instance_configs', value: 'region_instance_group_managers_list_per_instance_configs' }
    ]}
>
<TabItem value="list_per_instance_configs">

Lists all of the per-instance configurations defined for the managed<br />instance group. The orderBy query parameter is not supported.

```sql
SELECT
items,
nextPageToken,
warning
FROM google.compute.instance_group_managers_per_instance_configs
WHERE zone = '{{ zone }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="region_instance_group_managers_list_per_instance_configs">

Lists all of the per-instance configurations defined for the managed<br />instance group. The orderBy query parameter is not supported.

```sql
SELECT
items,
nextPageToken,
warning
FROM google.compute.instance_group_managers_per_instance_configs
WHERE region = '{{ region }}' -- required
AND instance_group_manager = '{{ instance_group_manager }}' -- required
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


## `UPDATE` examples

<Tabs
    defaultValue="region_instance_group_managers_update_per_instance_configs"
    values={[
        { label: 'region_instance_group_managers_update_per_instance_configs', value: 'region_instance_group_managers_update_per_instance_configs' },
        { label: 'update_per_instance_configs', value: 'update_per_instance_configs' }
    ]}
>
<TabItem value="region_instance_group_managers_update_per_instance_configs">

Inserts or updates per-instance configurations for the managed instance<br />group. perInstanceConfig.name serves as a key used to<br />distinguish whether to perform insert or patch.

```sql
UPDATE google.compute.instance_group_managers_per_instance_configs
SET 
data__perInstanceConfigs = '{{ perInstanceConfigs }}'
WHERE 
region = '{{ region }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
<TabItem value="update_per_instance_configs">

Inserts or updates per-instance configurations for the managed instance<br />group. perInstanceConfig.name serves as a key used to<br />distinguish whether to perform insert or patch.

```sql
UPDATE google.compute.instance_group_managers_per_instance_configs
SET 
data__perInstanceConfigs = '{{ perInstanceConfigs }}'
WHERE 
zone = '{{ zone }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete_per_instance_configs"
    values={[
        { label: 'delete_per_instance_configs', value: 'delete_per_instance_configs' },
        { label: 'region_instance_group_managers_delete_per_instance_configs', value: 'region_instance_group_managers_delete_per_instance_configs' }
    ]}
>
<TabItem value="delete_per_instance_configs">

Deletes selected per-instance configurations for the managed instance<br />group.

```sql
DELETE FROM google.compute.instance_group_managers_per_instance_configs
WHERE zone = '{{ zone }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND project = '{{ project }}' --required
;
```
</TabItem>
<TabItem value="region_instance_group_managers_delete_per_instance_configs">

Deletes selected per-instance configurations for the managed instance<br />group.

```sql
DELETE FROM google.compute.instance_group_managers_per_instance_configs
WHERE region = '{{ region }}' --required
AND instance_group_manager = '{{ instance_group_manager }}' --required
AND project = '{{ project }}' --required
;
```
</TabItem>
</Tabs>
