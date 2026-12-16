--- 
title: insights_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - insights_configs
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the insights_configs resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>insights_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="insights_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.insights_configs" /></td></tr>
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
    <td>Identifier. The name of the InsightsConfig. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/insightsConfigs/&#123;insightsConfig&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User specified annotations. See https://google.aip.dev/148#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="appHubApplication" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the App Hub Application. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/applications/&#123;application&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="artifactConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. The artifact configurations of the artifacts that are deployed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Any errors that occurred while setting up the InsightsConfig. Each error will be in the format: `field_name: error_message`, e.g. GetAppHubApplication: Permission denied while getting App Hub application. Please grant permissions to the P4SA.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with an InsightsConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="projects" /></td>
    <td><code>object</code></td>
    <td>Optional. The projects to track with the InsightsConfig. (id: Projects)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reconciling (https://google.aip.dev/128#reconciliation). Set to true if the current state of InsightsConfig does not match the user's intended state, and the service is actively updating the resource to reconcile them. This can happen due to user-triggered updates or system actions like failover or maintenance.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeConfigs" /></td>
    <td><code>array</code></td>
    <td>Output only. The runtime configurations where the application is deployed.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The state of the InsightsConfig. (STATE_UNSPECIFIED, PENDING, COMPLETE, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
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
    <td>Identifier. The name of the InsightsConfig. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/insightsConfigs/&#123;insightsConfig&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User specified annotations. See https://google.aip.dev/148#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="appHubApplication" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the App Hub Application. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/applications/&#123;application&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="artifactConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. The artifact configurations of the artifacts that are deployed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Any errors that occurred while setting up the InsightsConfig. Each error will be in the format: `field_name: error_message`, e.g. GetAppHubApplication: Permission denied while getting App Hub application. Please grant permissions to the P4SA.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with an InsightsConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="projects" /></td>
    <td><code>object</code></td>
    <td>Optional. The projects to track with the InsightsConfig. (id: Projects)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reconciling (https://google.aip.dev/128#reconciliation). Set to true if the current state of InsightsConfig does not match the user's intended state, and the service is actively updating the resource to reconcile them. This can happen due to user-triggered updates or system actions like failover or maintenance.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeConfigs" /></td>
    <td><code>array</code></td>
    <td>Output only. The runtime configurations where the application is deployed.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The state of the InsightsConfig. (STATE_UNSPECIFIED, PENDING, COMPLETE, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-insights_configs_id"><code>insights_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Insight.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists InsightsConfigs in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-insights_config_id"><code>insights_config_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new InsightsConfig in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-insights_configs_id"><code>insights_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single InsightsConfig.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-insights_configs_id"><code>insights_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single Insight.</td>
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
<tr id="parameter-insights_configs_id">
    <td><CopyableCode code="insights_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: insightsConfigsId)</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-insights_config_id">
    <td><CopyableCode code="insights_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: insightsConfigId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Gets details of a single Insight.

```sql
SELECT
name,
annotations,
appHubApplication,
artifactConfigs,
createTime,
errors,
labels,
projects,
reconciling,
runtimeConfigs,
state,
updateTime
FROM google.developerconnect.insights_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND insights_configs_id = '{{ insights_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists InsightsConfigs in a given project and location.

```sql
SELECT
name,
annotations,
appHubApplication,
artifactConfigs,
createTime,
errors,
labels,
projects,
reconciling,
runtimeConfigs,
state,
updateTime
FROM google.developerconnect.insights_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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

Creates a new InsightsConfig in a given project and location.

```sql
INSERT INTO google.developerconnect.insights_configs (
data__annotations,
data__appHubApplication,
data__artifactConfigs,
data__labels,
data__name,
data__projects,
data__state,
locations_id,
projectsId,
insights_config_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ appHubApplication }}',
'{{ artifactConfigs }}',
'{{ labels }}',
'{{ name }}',
'{{ projects }}',
'{{ state }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ insights_config_id }}',
'{{ validate_only }}'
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
- name: insights_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the insights_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the insights_configs resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. User specified annotations. See https://google.aip.dev/148#annotations for more details such as format and size limitations.
    - name: appHubApplication
      value: "{{ appHubApplication }}"
      description: |
        Optional. The name of the App Hub Application. Format: projects/{project}/locations/{location}/applications/{application}
    - name: artifactConfigs
      description: |
        Optional. The artifact configurations of the artifacts that are deployed.
      value:
        - googleArtifactAnalysis:
            projectId: "{{ projectId }}"
          googleArtifactRegistry:
            artifactRegistryPackage: "{{ artifactRegistryPackage }}"
            projectId: "{{ projectId }}"
          uri: "{{ uri }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of labels associated with an InsightsConfig.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the InsightsConfig. Format: projects/{project}/locations/{location}/insightsConfigs/{insightsConfig}
    - name: projects
      description: |
        Optional. The projects to track with the InsightsConfig.
      value:
        projectIds:
          - "{{ projectIds }}"
    - name: state
      value: "{{ state }}"
      description: |
        Optional. Output only. The state of the InsightsConfig.
      valid_values: ['STATE_UNSPECIFIED', 'PENDING', 'COMPLETE', 'ERROR']
    - name: insights_config_id
      value: "{{ insights_config_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Updates the parameters of a single InsightsConfig.

```sql
UPDATE google.developerconnect.insights_configs
SET 
data__annotations = '{{ annotations }}',
data__appHubApplication = '{{ appHubApplication }}',
data__artifactConfigs = '{{ artifactConfigs }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__projects = '{{ projects }}',
data__state = '{{ state }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND insights_configs_id = '{{ insights_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND request_id = '{{ request_id}}'
AND validate_only = {{ validate_only}}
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

Deletes a single Insight.

```sql
DELETE FROM google.developerconnect.insights_configs
WHERE locations_id = '{{ locations_id }}' --required
AND insights_configs_id = '{{ insights_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
