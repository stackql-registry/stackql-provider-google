--- 
title: workstation_clusters
hide_title: false
hide_table_of_contents: false
keywords:
  - workstation_clusters
  - workstations
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workstation_clusters resource in the google workstations service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workstation_clusters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workstation_clusters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.workstations.workstation_clusters" /></td></tr>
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
    <td>Identifier. Full name of this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. Status conditions describing the workstation cluster's current state.</td>
</tr>
<tr>
    <td><CopyableCode code="consoleBaseUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies a custom base URL for the Google Cloud Console. This field is intended to be user-configurable to support data residency for Cloud Workstations users. This will be used generally for user journeys where users need to go to the Cloud Console from Code OSS. When the Auth and Launch URLs are unset, this will be used as the base URL for those endpoints if set.</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlaneIp" /></td>
    <td><code>string</code></td>
    <td>Output only. The private IP address of the control plane for this workstation cluster. Workstation VMs need access to this IP address to work with the service, so make sure that your firewall rules allow egress from the workstation VMs to this address.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="degraded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this workstation cluster is in degraded mode, in which case it may require user action to restore full functionality. The conditions field contains detailed information about the status of the cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="domainConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration options for a custom domain. (id: DomainConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration options for Cluster HTTP Gateway. (id: GatewayConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation cluster and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the Compute Engine network in which instances associated with this workstation cluster will be created.</td>
</tr>
<tr>
    <td><CopyableCode code="privateClusterConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for private workstation cluster. (id: PrivateClusterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation cluster is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the Compute Engine subnetwork in which instances associated with this workstation cluster will be created. Must be part of the subnetwork specified for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="workstationAuthorizationUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the redirect URL for unauthorized requests received by workstation VMs in this cluster. Redirects to this endpoint will send a base64 encoded `state` query param containing the target workstation name and original request hostname. The endpoint is responsible for retrieving a token using `GenerateAccessToken` and redirecting back to the original hostname with the token.</td>
</tr>
<tr>
    <td><CopyableCode code="workstationLaunchUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the launch URL for workstations in this cluster. Requests sent to unstarted workstations will be redirected to this URL. Requests redirected to the launch endpoint will be sent with a `workstation` and `project` query parameter containing the full workstation resource name and project ID, respectively. The launch endpoint is responsible for starting the workstation, polling it until it reaches `STATE_RUNNING`, and then issuing a redirect to the workstation's host URL.</td>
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
    <td>Identifier. Full name of this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Client-specified annotations.</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Output only. Status conditions describing the workstation cluster's current state.</td>
</tr>
<tr>
    <td><CopyableCode code="consoleBaseUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies a custom base URL for the Google Cloud Console. This field is intended to be user-configurable to support data residency for Cloud Workstations users. This will be used generally for user journeys where users need to go to the Cloud Console from Code OSS. When the Auth and Launch URLs are unset, this will be used as the base URL for those endpoints if set.</td>
</tr>
<tr>
    <td><CopyableCode code="controlPlaneIp" /></td>
    <td><code>string</code></td>
    <td>Output only. The private IP address of the control plane for this workstation cluster. Workstation VMs need access to this IP address to work with the service, so make sure that your firewall rules allow egress from the workstation VMs to this address.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was created.</td>
</tr>
<tr>
    <td><CopyableCode code="degraded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this workstation cluster is in degraded mode, in which case it may require user action to restore full functionality. The conditions field contains detailed information about the status of the cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="domainConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration options for a custom domain. (id: DomainConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration options for Cluster HTTP Gateway. (id: GatewayConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation cluster and that are also propagated to the underlying Compute Engine resources.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the Compute Engine network in which instances associated with this workstation cluster will be created.</td>
</tr>
<tr>
    <td><CopyableCode code="privateClusterConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for private workstation cluster. (id: PrivateClusterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this workstation cluster is currently being updated to match its intended state.</td>
</tr>
<tr>
    <td><CopyableCode code="subnetwork" /></td>
    <td><code>string</code></td>
    <td>Immutable. Name of the Compute Engine subnetwork in which instances associated with this workstation cluster will be created. Must be part of the subnetwork specified for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for this workstation cluster.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when this workstation cluster was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="workstationAuthorizationUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the redirect URL for unauthorized requests received by workstation VMs in this cluster. Redirects to this endpoint will send a base64 encoded `state` query param containing the target workstation name and original request hostname. The endpoint is responsible for retrieving a token using `GenerateAccessToken` and redirecting back to the original hostname with the token.</td>
</tr>
<tr>
    <td><CopyableCode code="workstationLaunchUrl" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the launch URL for workstations in this cluster. Requests sent to unstarted workstations will be redirected to this URL. Requests redirected to the launch endpoint will be sent with a `workstation` and `project` query parameter containing the full workstation resource name and project ID, respectively. The launch endpoint is responsible for starting the workstation, polling it until it reaches `STATE_RUNNING`, and then issuing a redirect to the workstation's host URL.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the requested workstation cluster.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns all workstation clusters in the specified location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a>, <a href="#parameter-workstation_cluster_id"><code>workstation_cluster_id</code></a></td>
    <td>Creates a new workstation cluster.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing workstation cluster.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workstation_clusters_id"><code>workstation_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes the specified workstation cluster.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-workstation_clusters_id">
    <td><CopyableCode code="workstation_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationClustersId)</td>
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
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-workstation_cluster_id">
    <td><CopyableCode code="workstation_cluster_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workstationClusterId)</td>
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

Returns the requested workstation cluster.

```sql
SELECT
name,
annotations,
conditions,
consoleBaseUrl,
controlPlaneIp,
createTime,
degraded,
deleteTime,
displayName,
domainConfig,
etag,
gatewayConfig,
labels,
network,
privateClusterConfig,
reconciling,
subnetwork,
tags,
uid,
updateTime,
workstationAuthorizationUrl,
workstationLaunchUrl
FROM google.workstations.workstation_clusters
WHERE locations_id = '{{ locations_id }}' -- required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns all workstation clusters in the specified location.

```sql
SELECT
name,
annotations,
conditions,
consoleBaseUrl,
controlPlaneIp,
createTime,
degraded,
deleteTime,
displayName,
domainConfig,
etag,
gatewayConfig,
labels,
network,
privateClusterConfig,
reconciling,
subnetwork,
tags,
uid,
updateTime,
workstationAuthorizationUrl,
workstationLaunchUrl
FROM google.workstations.workstation_clusters
WHERE locations_id = '{{ locations_id }}' -- required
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

Creates a new workstation cluster.

```sql
INSERT INTO google.workstations.workstation_clusters (
data__annotations,
data__consoleBaseUrl,
data__displayName,
data__domainConfig,
data__etag,
data__gatewayConfig,
data__labels,
data__name,
data__network,
data__privateClusterConfig,
data__subnetwork,
data__tags,
data__workstationAuthorizationUrl,
data__workstationLaunchUrl,
locations_id,
projectsId,
validate_only,
workstation_cluster_id
)
SELECT 
'{{ annotations }}',
'{{ consoleBaseUrl }}',
'{{ displayName }}',
'{{ domainConfig }}',
'{{ etag }}',
'{{ gatewayConfig }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ privateClusterConfig }}',
'{{ subnetwork }}',
'{{ tags }}',
'{{ workstationAuthorizationUrl }}',
'{{ workstationLaunchUrl }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ validate_only }}',
'{{ workstation_cluster_id }}'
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
- name: workstation_clusters
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workstation_clusters resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workstation_clusters resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Client-specified annotations.
    - name: consoleBaseUrl
      value: "{{ consoleBaseUrl }}"
      description: |
        Optional. Specifies a custom base URL for the Google Cloud Console. This field is intended to be user-configurable to support data residency for Cloud Workstations users. This will be used generally for user journeys where users need to go to the Cloud Console from Code OSS. When the Auth and Launch URLs are unset, this will be used as the base URL for those endpoints if set.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable name for this workstation cluster.
    - name: domainConfig
      description: |
        Optional. Configuration options for a custom domain.
      value:
        domain: "{{ domain }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Checksum computed by the server. May be sent on update and delete requests to make sure that the client has an up-to-date value before proceeding.
    - name: gatewayConfig
      description: |
        Optional. Configuration options for Cluster HTTP Gateway.
      value:
        http2Enabled: {{ http2Enabled }}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. [Labels](https://cloud.google.com/workstations/docs/label-resources) that are applied to the workstation cluster and that are also propagated to the underlying Compute Engine resources.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Full name of this workstation cluster.
    - name: network
      value: "{{ network }}"
      description: |
        Immutable. Name of the Compute Engine network in which instances associated with this workstation cluster will be created.
    - name: privateClusterConfig
      description: |
        Optional. Configuration for private workstation cluster.
      value:
        allowedProjects:
          - "{{ allowedProjects }}"
        clusterHostname: "{{ clusterHostname }}"
        enablePrivateEndpoint: {{ enablePrivateEndpoint }}
        serviceAttachmentUri: "{{ serviceAttachmentUri }}"
    - name: subnetwork
      value: "{{ subnetwork }}"
      description: |
        Immutable. Name of the Compute Engine subnetwork in which instances associated with this workstation cluster will be created. Must be part of the subnetwork specified for this workstation cluster.
    - name: tags
      value: "{{ tags }}"
      description: |
        Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"
    - name: workstationAuthorizationUrl
      value: "{{ workstationAuthorizationUrl }}"
      description: |
        Optional. Specifies the redirect URL for unauthorized requests received by workstation VMs in this cluster. Redirects to this endpoint will send a base64 encoded \`state\` query param containing the target workstation name and original request hostname. The endpoint is responsible for retrieving a token using \`GenerateAccessToken\` and redirecting back to the original hostname with the token.
    - name: workstationLaunchUrl
      value: "{{ workstationLaunchUrl }}"
      description: |
        Optional. Specifies the launch URL for workstations in this cluster. Requests sent to unstarted workstations will be redirected to this URL. Requests redirected to the launch endpoint will be sent with a \`workstation\` and \`project\` query parameter containing the full workstation resource name and project ID, respectively. The launch endpoint is responsible for starting the workstation, polling it until it reaches \`STATE_RUNNING\`, and then issuing a redirect to the workstation's host URL.
    - name: validate_only
      value: {{ validate_only }}
    - name: workstation_cluster_id
      value: "{{ workstation_cluster_id }}"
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

Updates an existing workstation cluster.

```sql
UPDATE google.workstations.workstation_clusters
SET 
data__annotations = '{{ annotations }}',
data__consoleBaseUrl = '{{ consoleBaseUrl }}',
data__displayName = '{{ displayName }}',
data__domainConfig = '{{ domainConfig }}',
data__etag = '{{ etag }}',
data__gatewayConfig = '{{ gatewayConfig }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__privateClusterConfig = '{{ privateClusterConfig }}',
data__subnetwork = '{{ subnetwork }}',
data__tags = '{{ tags }}',
data__workstationAuthorizationUrl = '{{ workstationAuthorizationUrl }}',
data__workstationLaunchUrl = '{{ workstationLaunchUrl }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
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

Deletes the specified workstation cluster.

```sql
DELETE FROM google.workstations.workstation_clusters
WHERE locations_id = '{{ locations_id }}' --required
AND workstation_clusters_id = '{{ workstation_clusters_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND force = '{{ force }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
