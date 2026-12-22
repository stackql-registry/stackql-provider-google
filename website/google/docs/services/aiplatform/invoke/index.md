--- 
title: invoke
hide_title: false
hide_table_of_contents: false
keywords:
  - invoke
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the invoke resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>invoke</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="invoke" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.invoke" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#invoke"><CopyableCode code="invoke" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-invokeId"><code>invokeId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_endpoints_deployed_models_invoke_invoke"><CopyableCode code="projects_locations_endpoints_deployed_models_invoke_invoke" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-endpointsId"><code>endpointsId</code></a>, <a href="#parameter-deployedModelId"><code>deployedModelId</code></a>, <a href="#parameter-invokeId"><code>invokeId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.</td>
</tr>
<tr>
    <td><a href="#projects_locations_publishers_models_invoke_invoke"><CopyableCode code="projects_locations_publishers_models_invoke_invoke" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-publishersId"><code>publishersId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-invokeId"><code>invokeId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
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
<tr id="parameter-deployedModelId">
    <td><CopyableCode code="deployedModelId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-endpointsId">
    <td><CopyableCode code="endpointsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-invokeId">
    <td><CopyableCode code="invokeId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-modelsId">
    <td><CopyableCode code="modelsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="invoke"
    values={[
        { label: 'invoke', value: 'invoke' },
        { label: 'projects_locations_endpoints_deployed_models_invoke_invoke', value: 'projects_locations_endpoints_deployed_models_invoke_invoke' },
        { label: 'projects_locations_publishers_models_invoke_invoke', value: 'projects_locations_publishers_models_invoke_invoke' }
    ]}
>
<TabItem value="invoke">

Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.

```sql
EXEC google.aiplatform.invoke.invoke 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@invokeId='{{ invokeId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_endpoints_deployed_models_invoke_invoke">

Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.

```sql
EXEC google.aiplatform.invoke.projects_locations_endpoints_deployed_models_invoke_invoke 
@locationsId='{{ locationsId }}' --required, 
@endpointsId='{{ endpointsId }}' --required, 
@deployedModelId='{{ deployedModelId }}' --required, 
@invokeId='{{ invokeId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_publishers_models_invoke_invoke">

Forwards arbitrary HTTP requests for both streaming and non-streaming cases. To use this method, invoke_route_prefix must be set to allow the paths that will be specified in the request.

```sql
EXEC google.aiplatform.invoke.projects_locations_publishers_models_invoke_invoke 
@locationsId='{{ locationsId }}' --required, 
@publishersId='{{ publishersId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@invokeId='{{ invokeId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployedModelId": "{{ deployedModelId }}", 
"httpBody": "{{ httpBody }}"
}'
;
```
</TabItem>
</Tabs>
