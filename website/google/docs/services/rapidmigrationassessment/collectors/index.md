--- 
title: collectors
hide_title: false
hide_table_of_contents: false
keywords:
  - collectors
  - rapidmigrationassessment
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>collectors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="collectors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.rapidmigrationassessment.collectors" /></td></tr>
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
    <td>name of resource.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>Output only. Store cloud storage bucket name (which is a guid) created with this Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Client version.</td>
</tr>
<tr>
    <td><CopyableCode code="collectionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>How many days to collect data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User specified description of the Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>User specified name of the Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="eulaUri" /></td>
    <td><code>string</code></td>
    <td>Uri for EULA (End User License Agreement) from customer.</td>
</tr>
<tr>
    <td><CopyableCode code="expectedAssetCount" /></td>
    <td><code>string (int64)</code></td>
    <td>User specified expected asset count.</td>
</tr>
<tr>
    <td><CopyableCode code="guestOsScan" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to MC Source Guest Os Scan. (id: GuestOsScan)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Service Account email used to ingest data to this Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the Collector. (STATE_UNSPECIFIED, STATE_INITIALIZING, STATE_READY_TO_USE, STATE_REGISTERED, STATE_ACTIVE, STATE_PAUSED, STATE_DELETING, STATE_DECOMMISSIONED, STATE_ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="vsphereScan" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to MC Source vsphere_scan. (id: VSphereScan)</td>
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
    <td>name of resource.</td>
</tr>
<tr>
    <td><CopyableCode code="bucket" /></td>
    <td><code>string</code></td>
    <td>Output only. Store cloud storage bucket name (which is a guid) created with this Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="clientVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Client version.</td>
</tr>
<tr>
    <td><CopyableCode code="collectionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>How many days to collect data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User specified description of the Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>User specified name of the Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="eulaUri" /></td>
    <td><code>string</code></td>
    <td>Uri for EULA (End User License Agreement) from customer.</td>
</tr>
<tr>
    <td><CopyableCode code="expectedAssetCount" /></td>
    <td><code>string (int64)</code></td>
    <td>User specified expected asset count.</td>
</tr>
<tr>
    <td><CopyableCode code="guestOsScan" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to MC Source Guest Os Scan. (id: GuestOsScan)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Service Account email used to ingest data to this Collector.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the Collector. (STATE_UNSPECIFIED, STATE_INITIALIZING, STATE_READY_TO_USE, STATE_REGISTERED, STATE_ACTIVE, STATE_PAUSED, STATE_DELETING, STATE_DECOMMISSIONED, STATE_ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="vsphereScan" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to MC Source vsphere_scan. (id: VSphereScan)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collectors_id"><code>collectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Collector.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Collectors in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-collector_id"><code>collector_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a Collector to manage the on-prem appliance which collects information about Customer assets.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collectors_id"><code>collectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Collector.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collectors_id"><code>collectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Collector - changes state of collector to "Deleting". Background jobs does final deletion through producer API.</td>
</tr>
<tr>
    <td><a href="#pause"><CopyableCode code="pause" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectorsId"><code>collectorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Pauses the given collector.</td>
</tr>
<tr>
    <td><a href="#register"><CopyableCode code="register" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectorsId"><code>collectorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Registers the given collector.</td>
</tr>
<tr>
    <td><a href="#resume"><CopyableCode code="resume" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectorsId"><code>collectorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resumes the given collector.</td>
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
<tr id="parameter-collectorsId">
    <td><CopyableCode code="collectorsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-collectors_id">
    <td><CopyableCode code="collectors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectorsId)</td>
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
<tr id="parameter-collector_id">
    <td><CopyableCode code="collector_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectorId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets details of a single Collector.

```sql
SELECT
name,
bucket,
clientVersion,
collectionDays,
createTime,
description,
displayName,
eulaUri,
expectedAssetCount,
guestOsScan,
labels,
serviceAccount,
state,
updateTime,
vsphereScan
FROM google.rapidmigrationassessment.collectors
WHERE locations_id = '{{ locations_id }}' -- required
AND collectors_id = '{{ collectors_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Collectors in a given project and location.

```sql
SELECT
name,
bucket,
clientVersion,
collectionDays,
createTime,
description,
displayName,
eulaUri,
expectedAssetCount,
guestOsScan,
labels,
serviceAccount,
state,
updateTime,
vsphereScan
FROM google.rapidmigrationassessment.collectors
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

Create a Collector to manage the on-prem appliance which collects information about Customer assets.

```sql
INSERT INTO google.rapidmigrationassessment.collectors (
data__collectionDays,
data__description,
data__displayName,
data__eulaUri,
data__expectedAssetCount,
data__labels,
data__name,
data__serviceAccount,
locations_id,
projectsId,
collector_id,
request_id
)
SELECT 
{{ collectionDays }},
'{{ description }}',
'{{ displayName }}',
'{{ eulaUri }}',
'{{ expectedAssetCount }}',
'{{ labels }}',
'{{ name }}',
'{{ serviceAccount }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ collector_id }}',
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
- name: collectors
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the collectors resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the collectors resource.
    - name: collectionDays
      value: {{ collectionDays }}
      description: |
        How many days to collect data.
    - name: description
      value: "{{ description }}"
      description: |
        User specified description of the Collector.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        User specified name of the Collector.
    - name: eulaUri
      value: "{{ eulaUri }}"
      description: |
        Uri for EULA (End User License Agreement) from customer.
    - name: expectedAssetCount
      value: "{{ expectedAssetCount }}"
      description: |
        User specified expected asset count.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels as key value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        name of resource.
    - name: serviceAccount
      value: "{{ serviceAccount }}"
      description: |
        Service Account email used to ingest data to this Collector.
    - name: collector_id
      value: "{{ collector_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single Collector.

```sql
UPDATE google.rapidmigrationassessment.collectors
SET 
data__collectionDays = {{ collectionDays }},
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__eulaUri = '{{ eulaUri }}',
data__expectedAssetCount = '{{ expectedAssetCount }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__serviceAccount = '{{ serviceAccount }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collectors_id = '{{ collectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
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

Deletes a single Collector - changes state of collector to "Deleting". Background jobs does final deletion through producer API.

```sql
DELETE FROM google.rapidmigrationassessment.collectors
WHERE locations_id = '{{ locations_id }}' --required
AND collectors_id = '{{ collectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="pause"
    values={[
        { label: 'pause', value: 'pause' },
        { label: 'register', value: 'register' },
        { label: 'resume', value: 'resume' }
    ]}
>
<TabItem value="pause">

Pauses the given collector.

```sql
EXEC google.rapidmigrationassessment.collectors.pause 
@locationsId='{{ locationsId }}' --required, 
@collectorsId='{{ collectorsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="register">

Registers the given collector.

```sql
EXEC google.rapidmigrationassessment.collectors.register 
@locationsId='{{ locationsId }}' --required, 
@collectorsId='{{ collectorsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="resume">

Resumes the given collector.

```sql
EXEC google.rapidmigrationassessment.collectors.resume 
@locationsId='{{ locationsId }}' --required, 
@collectorsId='{{ collectorsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
