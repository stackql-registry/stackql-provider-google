--- 
title: workstations
hide_title: false
hide_table_of_contents: false
keywords:
  - workstations
  - workstations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workstations resource in the google workstations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workstations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workstations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.workstations.workstations" /></td></tr>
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
    <td>Identifier. Full name of this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="env" /></td>
    <td><code>object</code></td>
    <td>Optional. Environment variables passed to the workstation container's entrypoint.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>string</code></td>
    <td>Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `&#123;port&#125;-&#123;host&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the Google Cloud KMS encryption key used to encrypt this workstation. The KMS key can only be configured in the WorkstationConfig. The expected format is `projects/*/locations/*/keyRings/*/cryptoKeys/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="persistentDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Directories to persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeHost" /></td>
    <td><code>object</code></td>
    <td>Optional. Output only. Runtime host for the workstation when in STATE_RUNNING. (id: RuntimeHost)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceWorkstation" /></td>
    <td><code>string</code></td>
    <td>Optional. The source workstation from which this workstation's persistent directories were cloned on creation.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was most recently successfully started, regardless of the workstation's initial state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the workstation. (STATE_UNSPECIFIED, STATE_STARTING, STATE_RUNNING, STATE_STOPPING, STATE_STOPPED, STATE_SUSPENDING, STATE_SUSPENDED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was most recently updated.</td>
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
    <td>Identifier. Full name of this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="env" /></td>
    <td><code>object</code></td>
    <td>Optional. Environment variables passed to the workstation container's entrypoint.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>string</code></td>
    <td>Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `&#123;port&#125;-&#123;host&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Output only. The name of the Google Cloud KMS encryption key used to encrypt this workstation. The KMS key can only be configured in the WorkstationConfig. The expected format is `projects/*/locations/*/keyRings/*/cryptoKeys/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="persistentDirectories" /></td>
    <td><code>array</code></td>
    <td>Optional. Directories to persist across workstation sessions.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeHost" /></td>
    <td><code>object</code></td>
    <td>Optional. Output only. Runtime host for the workstation when in STATE_RUNNING. (id: RuntimeHost)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceWorkstation" /></td>
    <td><code>string</code></td>
    <td>Optional. The source workstation from which this workstation's persistent directories were cloned on creation.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was most recently successfully started, regardless of the workstation's initial state.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the workstation. (STATE_UNSPECIFIED, STATE_STARTING, STATE_RUNNING, STATE_STOPPING, STATE_STOPPED, STATE_SUSPENDING, STATE_SUSPENDED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-workstations_id"><code>workstations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the requested workstation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns all Workstations using the specified workstation configuration.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a>, <a href="#parameter-workstation_id"><code>workstation_id</code></a></td>
    <td>Creates a new workstation.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-workstations_id"><code>workstations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing workstation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-workstation_configs_id"><code>workstation_configs_id</code></a>, <a href="#parameter-workstations_id"><code>workstations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes the specified workstation.</td>
</tr>
<tr>
    <td><a href="#generate_access_token"><CopyableCode code="generate_access_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workstationClustersId"><code>workstationClustersId</code></a>, <a href="#parameter-workstationConfigsId"><code>workstationConfigsId</code></a>, <a href="#parameter-workstationsId"><code>workstationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a short-lived credential that can be used to send authenticated and authorized traffic to a workstation. Once generated this token cannot be revoked and is good for the lifetime of the token.</td>
</tr>
<tr>
    <td><a href="#start"><CopyableCode code="start" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workstationClustersId"><code>workstationClustersId</code></a>, <a href="#parameter-workstationConfigsId"><code>workstationConfigsId</code></a>, <a href="#parameter-workstationsId"><code>workstationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts running a workstation so that users can connect to it.</td>
</tr>
<tr>
    <td><a href="#stop"><CopyableCode code="stop" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workstationClustersId"><code>workstationClustersId</code></a>, <a href="#parameter-workstationConfigsId"><code>workstationConfigsId</code></a>, <a href="#parameter-workstationsId"><code>workstationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Stops running a workstation, reducing costs.</td>
</tr>
<tr>
    <td><a href="#suspend"><CopyableCode code="suspend" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workstationClustersId"><code>workstationClustersId</code></a>, <a href="#parameter-workstationConfigsId"><code>workstationConfigsId</code></a>, <a href="#parameter-workstationsId"><code>workstationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Suspends a workstation to reduce costs.</td>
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
<tr id="parameter-workstationClustersId">
    <td><CopyableCode code="workstationClustersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workstationConfigsId">
    <td><CopyableCode code="workstationConfigsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workstation_clusters_id">
    <td><CopyableCode code="workstation_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationClustersId)</td>
</tr>
<tr id="parameter-workstation_configs_id">
    <td><CopyableCode code="workstation_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationConfigsId)</td>
</tr>
<tr id="parameter-workstationsId">
    <td><CopyableCode code="workstationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workstations_id">
    <td><CopyableCode code="workstations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
<tr id="parameter-workstation_id">
    <td><CopyableCode code="workstation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationId)</td>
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

Returns the requested workstation.

```sql
SELECT
name,
annotations,
createTime,
deleteTime,
displayName,
env,
etag,
host,
kmsKey,
labels,
persistentDirectories,
reconciling,
runtimeHost,
sourceWorkstation,
startTime,
state,
uid,
updateTime
FROM google.workstations.workstations
WHERE locations_id = '{{ locations_id }}' -- required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' -- required
AND workstation_configs_id = '{{ workstation_configs_id }}' -- required
AND workstations_id = '{{ workstations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns all Workstations using the specified workstation configuration.

```sql
SELECT
name,
annotations,
createTime,
deleteTime,
displayName,
env,
etag,
host,
kmsKey,
labels,
persistentDirectories,
reconciling,
runtimeHost,
sourceWorkstation,
startTime,
state,
uid,
updateTime
FROM google.workstations.workstations
WHERE locations_id = '{{ locations_id }}' -- required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' -- required
AND workstation_configs_id = '{{ workstation_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates a new workstation.

```sql
INSERT INTO google.workstations.workstations (
data__annotations,
data__displayName,
data__env,
data__etag,
data__labels,
data__name,
data__persistentDirectories,
data__sourceWorkstation,
locations_id,
workstation_clusters_id,
workstation_configs_id,
projectsId,
validate_only,
workstation_id
)
SELECT 
'{{ annotations }}',
'{{ displayName }}',
'{{ env }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ persistentDirectories }}',
'{{ sourceWorkstation }}',
'{{ locations_id }}',
'{{ workstation_clusters_id }}',
'{{ workstation_configs_id }}',
'{{ projectsId }}',
'{{ validate_only }}',
'{{ workstation_id }}'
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
- name: workstations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workstations resource.
    - name: workstation_clusters_id
      value: "{{ workstation_clusters_id }}"
      description: Required parameter for the workstations resource.
    - name: workstation_configs_id
      value: "{{ workstation_configs_id }}"
      description: Required parameter for the workstations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workstations resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Client-specified annotations.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable name for this workstation.
    - name: env
      value: "{{ env }}"
      description: |
        Optional. Environment variables passed to the workstation container's entrypoint.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation and that are also propagated to the underlying Compute Engine resources.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Full name of this workstation.
    - name: persistentDirectories
      description: |
        Optional. Directories to persist across workstation sessions.
      value:
        - mountPath: "{{ mountPath }}"
          sizeGb: {{ sizeGb }}
    - name: sourceWorkstation
      value: "{{ sourceWorkstation }}"
      description: |
        Optional. The source workstation from which this workstation's persistent directories were cloned on creation.
    - name: validate_only
      value: {{ validate_only }}
    - name: workstation_id
      value: "{{ workstation_id }}"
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

Updates an existing workstation.

```sql
UPDATE google.workstations.workstations
SET 
data__annotations = '{{ annotations }}',
data__displayName = '{{ displayName }}',
data__env = '{{ env }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__persistentDirectories = '{{ persistentDirectories }}',
data__sourceWorkstation = '{{ sourceWorkstation }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
AND workstation_configs_id = '{{ workstation_configs_id }}' --required
AND workstations_id = '{{ workstations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND update_mask = '{{ update_mask}}'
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

Deletes the specified workstation.

```sql
DELETE FROM google.workstations.workstations
WHERE locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
AND workstation_configs_id = '{{ workstation_configs_id }}' --required
AND workstations_id = '{{ workstations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="generate_access_token"
    values={[
        { label: 'generate_access_token', value: 'generate_access_token' },
        { label: 'start', value: 'start' },
        { label: 'stop', value: 'stop' },
        { label: 'suspend', value: 'suspend' }
    ]}
>
<TabItem value="generate_access_token">

Returns a short-lived credential that can be used to send authenticated and authorized traffic to a workstation. Once generated this token cannot be revoked and is good for the lifetime of the token.

```sql
EXEC google.workstations.workstations.generate_access_token 
@locationsId='{{ locationsId }}' --required, 
@workstationClustersId='{{ workstationClustersId }}' --required, 
@workstationConfigsId='{{ workstationConfigsId }}' --required, 
@workstationsId='{{ workstationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"expireTime": "{{ expireTime }}", 
"port": {{ port }}, 
"ttl": "{{ ttl }}"
}'
;
```
</TabItem>
<TabItem value="start">

Starts running a workstation so that users can connect to it.

```sql
EXEC google.workstations.workstations.start 
@locationsId='{{ locationsId }}' --required, 
@workstationClustersId='{{ workstationClustersId }}' --required, 
@workstationConfigsId='{{ workstationConfigsId }}' --required, 
@workstationsId='{{ workstationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"boostConfig": "{{ boostConfig }}", 
"etag": "{{ etag }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="stop">

Stops running a workstation, reducing costs.

```sql
EXEC google.workstations.workstations.stop 
@locationsId='{{ locationsId }}' --required, 
@workstationClustersId='{{ workstationClustersId }}' --required, 
@workstationConfigsId='{{ workstationConfigsId }}' --required, 
@workstationsId='{{ workstationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="suspend">

Suspends a workstation to reduce costs.

```sql
EXEC google.workstations.workstations.suspend 
@locationsId='{{ locationsId }}' --required, 
@workstationClustersId='{{ workstationClustersId }}' --required, 
@workstationConfigsId='{{ workstationConfigsId }}' --required, 
@workstationsId='{{ workstationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"etag": "{{ etag }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
