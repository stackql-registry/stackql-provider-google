--- 
title: datacenter_connectors
hide_title: false
hide_table_of_contents: false
keywords:
  - datacenter_connectors
  - vmmigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datacenter_connectors resource in the google vmmigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>datacenter_connectors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="datacenter_connectors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmmigration.datacenter_connectors" /></td></tr>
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
    <td>Output only. The connector's name.</td>
</tr>
<tr>
    <td><CopyableCode code="applianceInfrastructureVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="applianceSoftwareVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="availableVersions" /></td>
    <td><code>object</code></td>
    <td>Output only. The available versions for updating this appliance. (id: AvailableUpdates)</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>Output only. The communication channel between the datacenter connector and Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the connector was created (as an API call, not when it was actually installed).</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="registrationId" /></td>
    <td><code>string</code></td>
    <td>Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>The service account to use in the connector when communicating with the cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the DatacenterConnector, as determined by the health checks. (STATE_UNSPECIFIED, PENDING, OFFLINE, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the state was last set.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the connector was updated with an API call.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The status of the current / last upgradeAppliance operation. (id: UpgradeStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.</td>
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
    <td>Output only. The connector's name.</td>
</tr>
<tr>
    <td><CopyableCode code="applianceInfrastructureVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="applianceSoftwareVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.</td>
</tr>
<tr>
    <td><CopyableCode code="availableVersions" /></td>
    <td><code>object</code></td>
    <td>Output only. The available versions for updating this appliance. (id: AvailableUpdates)</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>Output only. The communication channel between the datacenter connector and Google Cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the connector was created (as an API call, not when it was actually installed).</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="registrationId" /></td>
    <td><code>string</code></td>
    <td>Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>The service account to use in the connector when communicating with the cloud.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the DatacenterConnector, as determined by the health checks. (STATE_UNSPECIFIED, PENDING, OFFLINE, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="stateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the state was last set.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the connector was updated with an API call.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The status of the current / last upgradeAppliance operation. (id: UpgradeStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-datacenter_connectors_id"><code>datacenter_connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single DatacenterConnector.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DatacenterConnectors in a given Source.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-datacenter_connector_id"><code>datacenter_connector_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new DatacenterConnector in a given Source.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sources_id"><code>sources_id</code></a>, <a href="#parameter-datacenter_connectors_id"><code>datacenter_connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single DatacenterConnector.</td>
</tr>
<tr>
    <td><a href="#upgrade_appliance"><CopyableCode code="upgrade_appliance" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-sourcesId"><code>sourcesId</code></a>, <a href="#parameter-datacenterConnectorsId"><code>datacenterConnectorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Upgrades the appliance relate to this DatacenterConnector to the in-place updateable version.</td>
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
<tr id="parameter-datacenterConnectorsId">
    <td><CopyableCode code="datacenterConnectorsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-datacenter_connectors_id">
    <td><CopyableCode code="datacenter_connectors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datacenterConnectorsId)</td>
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
<tr id="parameter-sourcesId">
    <td><CopyableCode code="sourcesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-sources_id">
    <td><CopyableCode code="sources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sourcesId)</td>
</tr>
<tr id="parameter-datacenter_connector_id">
    <td><CopyableCode code="datacenter_connector_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datacenterConnectorId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets details of a single DatacenterConnector.

```sql
SELECT
name,
applianceInfrastructureVersion,
applianceSoftwareVersion,
availableVersions,
bucket,
createTime,
error,
registrationId,
serviceAccount,
state,
stateTime,
updateTime,
upgradeStatus,
version
FROM google.vmmigration.datacenter_connectors
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
AND datacenter_connectors_id = '{{ datacenter_connectors_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists DatacenterConnectors in a given Source.

```sql
SELECT
name,
applianceInfrastructureVersion,
applianceSoftwareVersion,
availableVersions,
bucket,
createTime,
error,
registrationId,
serviceAccount,
state,
stateTime,
updateTime,
upgradeStatus,
version
FROM google.vmmigration.datacenter_connectors
WHERE locations_id = '{{ locations_id }}' -- required
AND sources_id = '{{ sources_id }}' -- required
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

Creates a new DatacenterConnector in a given Source.

```sql
INSERT INTO google.vmmigration.datacenter_connectors (
data__registrationId,
data__serviceAccount,
data__version,
locations_id,
sources_id,
projectsId,
datacenter_connector_id,
request_id
)
SELECT 
'{{ registrationId }}',
'{{ serviceAccount }}',
'{{ version }}',
'{{ locations_id }}',
'{{ sources_id }}',
'{{ projectsId }}',
'{{ datacenter_connector_id }}',
'{{ request_id }}'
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
- name: datacenter_connectors
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the datacenter_connectors resource.
    - name: sources_id
      value: "{{ sources_id }}"
      description: Required parameter for the datacenter_connectors resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the datacenter_connectors resource.
    - name: registrationId
      value: "{{ registrationId }}"
      description: |
        Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.
    - name: serviceAccount
      value: "{{ serviceAccount }}"
      description: |
        The service account to use in the connector when communicating with the cloud.
    - name: version
      value: "{{ version }}"
      description: |
        The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.
    - name: datacenter_connector_id
      value: "{{ datacenter_connector_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes a single DatacenterConnector.

```sql
DELETE FROM google.vmmigration.datacenter_connectors
WHERE locations_id = '{{ locations_id }}' --required
AND sources_id = '{{ sources_id }}' --required
AND datacenter_connectors_id = '{{ datacenter_connectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="upgrade_appliance"
    values={[
        { label: 'upgrade_appliance', value: 'upgrade_appliance' }
    ]}
>
<TabItem value="upgrade_appliance">

Upgrades the appliance relate to this DatacenterConnector to the in-place updateable version.

```sql
EXEC google.vmmigration.datacenter_connectors.upgrade_appliance 
@locationsId='{{ locationsId }}' --required, 
@sourcesId='{{ sourcesId }}' --required, 
@datacenterConnectorsId='{{ datacenterConnectorsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
