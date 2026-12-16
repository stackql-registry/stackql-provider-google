--- 
title: route_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - route_policies
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the route_policies resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>route_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="route_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.route_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_route_policy"
    values={[
        { label: 'get_route_policy', value: 'get_route_policy' }
    ]}
>
<TabItem value="get_route_policy">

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
    <td><CopyableCode code="resource" /></td>
    <td><code>object</code></td>
    <td> (id: RoutePolicy)</td>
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
    <td><a href="#get_route_policy"><CopyableCode code="get_route_policy" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-router"><code>router</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-policy"><code>policy</code></a></td>
    <td>Returns specified Route Policy</td>
</tr>
<tr>
    <td><a href="#update_route_policy"><CopyableCode code="update_route_policy" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-router"><code>router</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates or creates new Route Policy</td>
</tr>
<tr>
    <td><a href="#delete_route_policy"><CopyableCode code="delete_route_policy" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-router"><code>router</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-policy"><code>policy</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes Route Policy</td>
</tr>
<tr>
    <td><a href="#list_route_policies"><CopyableCode code="list_route_policies" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-router"><code>router</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-maxResults"><code>maxResults</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-returnPartialSuccess"><code>returnPartialSuccess</code></a></td>
    <td>Retrieves a list of router route policy subresources available to the<br />specified project.</td>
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
<tr id="parameter-router">
    <td><CopyableCode code="router" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-maxResults">
    <td><CopyableCode code="maxResults" /></td>
    <td><code>integer (uint32)</code></td>
    <td></td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-policy">
    <td><CopyableCode code="policy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-returnPartialSuccess">
    <td><CopyableCode code="returnPartialSuccess" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_route_policy"
    values={[
        { label: 'get_route_policy', value: 'get_route_policy' }
    ]}
>
<TabItem value="get_route_policy">

Returns specified Route Policy

```sql
SELECT
resource
FROM google.compute.route_policies
WHERE region = '{{ region }}' -- required
AND router = '{{ router }}' -- required
AND project = '{{ project }}' -- required
AND policy = '{{ policy }}'
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update_route_policy"
    values={[
        { label: 'update_route_policy', value: 'update_route_policy' }
    ]}
>
<TabItem value="update_route_policy">

Updates or creates new Route Policy

```sql
UPDATE google.compute.route_policies
SET 
data__description = '{{ description }}',
data__fingerprint = '{{ fingerprint }}',
data__name = '{{ name }}',
data__terms = '{{ terms }}',
data__type = '{{ type }}'
WHERE 
region = '{{ region }}' --required
AND router = '{{ router }}' --required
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
    defaultValue="delete_route_policy"
    values={[
        { label: 'delete_route_policy', value: 'delete_route_policy' }
    ]}
>
<TabItem value="delete_route_policy">

Deletes Route Policy

```sql
DELETE FROM google.compute.route_policies
WHERE region = '{{ region }}' --required
AND router = '{{ router }}' --required
AND project = '{{ project }}' --required
AND policy = '{{ policy }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="list_route_policies"
    values={[
        { label: 'list_route_policies', value: 'list_route_policies' }
    ]}
>
<TabItem value="list_route_policies">

Retrieves a list of router route policy subresources available to the<br />specified project.

```sql
EXEC google.compute.route_policies.list_route_policies 
@region='{{ region }}' --required, 
@router='{{ router }}' --required, 
@project='{{ project }}' --required, 
@filter='{{ filter }}', 
@maxResults='{{ maxResults }}', 
@orderBy='{{ orderBy }}', 
@pageToken='{{ pageToken }}', 
@returnPartialSuccess={{ returnPartialSuccess }}
;
```
</TabItem>
</Tabs>
