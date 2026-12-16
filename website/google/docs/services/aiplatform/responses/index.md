--- 
title: responses
hide_title: false
hide_table_of_contents: false
keywords:
  - responses
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the responses resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>responses</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="responses" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.responses" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_publishers_v1_responses_get', value: 'projects_locations_publishers_v1_responses_get' }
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
    <td><CopyableCode code="contentType" /></td>
    <td><code>string</code></td>
    <td>The HTTP Content-Type header value specifying the content type of the body.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>string (byte)</code></td>
    <td>The HTTP request/response body as raw binary.</td>
</tr>
<tr>
    <td><CopyableCode code="extensions" /></td>
    <td><code>array</code></td>
    <td>Application specific response metadata. Must be set in the first response for streaming APIs.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_publishers_v1_responses_get">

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
    <td><CopyableCode code="contentType" /></td>
    <td><code>string</code></td>
    <td>The HTTP Content-Type header value specifying the content type of the body.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>string (byte)</code></td>
    <td>The HTTP request/response body as raw binary.</td>
</tr>
<tr>
    <td><CopyableCode code="extensions" /></td>
    <td><code>array</code></td>
    <td>Application specific response metadata. Must be set in the first response for streaming APIs.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoints_id"><code>endpoints_id</code></a>, <a href="#parameter-responses_id"><code>responses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the response from the endpoint.</td>
</tr>
<tr>
    <td><a href="#projects_locations_publishers_v1_responses_get"><CopyableCode code="projects_locations_publishers_v1_responses_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-publishers_id"><code>publishers_id</code></a>, <a href="#parameter-responses_id"><code>responses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the response from the endpoint.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoints_id"><code>endpoints_id</code></a>, <a href="#parameter-responses_id"><code>responses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the response from the endpoint.</td>
</tr>
<tr>
    <td><a href="#projects_locations_publishers_v1_responses_delete"><CopyableCode code="projects_locations_publishers_v1_responses_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-publishers_id"><code>publishers_id</code></a>, <a href="#parameter-responses_id"><code>responses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the response from the endpoint.</td>
</tr>
<tr>
    <td><a href="#compact"><CopyableCode code="compact" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deployedModelId"><code>deployedModelId</code></a></td>
    <td>Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.</td>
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
<tr id="parameter-endpoints_id">
    <td><CopyableCode code="endpoints_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-publishersId">
    <td><CopyableCode code="publishersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-publishers_id">
    <td><CopyableCode code="publishers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: publishersId)</td>
</tr>
<tr id="parameter-responses_id">
    <td><CopyableCode code="responses_id" /></td>
    <td><code>string</code></td>
    <td> (wire: responsesId)</td>
</tr>
<tr id="parameter-deployedModelId">
    <td><CopyableCode code="deployedModelId" /></td>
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
        { label: 'projects_locations_publishers_v1_responses_get', value: 'projects_locations_publishers_v1_responses_get' }
    ]}
>
<TabItem value="get">

Gets the response from the endpoint.

```sql
SELECT
contentType,
data,
extensions
FROM google.aiplatform.responses
WHERE locations_id = '{{ locations_id }}' -- required
AND endpoints_id = '{{ endpoints_id }}' -- required
AND responses_id = '{{ responses_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_publishers_v1_responses_get">

Gets the response from the endpoint.

```sql
SELECT
contentType,
data,
extensions
FROM google.aiplatform.responses
WHERE locations_id = '{{ locations_id }}' -- required
AND publishers_id = '{{ publishers_id }}' -- required
AND responses_id = '{{ responses_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'projects_locations_publishers_v1_responses_delete', value: 'projects_locations_publishers_v1_responses_delete' }
    ]}
>
<TabItem value="delete">

Deletes the response from the endpoint.

```sql
DELETE FROM google.aiplatform.responses
WHERE locations_id = '{{ locations_id }}' --required
AND endpoints_id = '{{ endpoints_id }}' --required
AND responses_id = '{{ responses_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_publishers_v1_responses_delete">

Deletes the response from the endpoint.

```sql
DELETE FROM google.aiplatform.responses
WHERE locations_id = '{{ locations_id }}' --required
AND publishers_id = '{{ publishers_id }}' --required
AND responses_id = '{{ responses_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="compact"
    values={[
        { label: 'compact', value: 'compact' }
    ]}
>
<TabItem value="compact">

Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.

```sql
EXEC google.aiplatform.responses.compact 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@deployedModelId='{{ deployedModelId }}' 
@@json=
'{
"contentType": "{{ contentType }}", 
"data": "{{ data }}", 
"extensions": "{{ extensions }}"
}'
;
```
</TabItem>
</Tabs>
