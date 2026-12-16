--- 
title: realms
hide_title: false
hide_table_of_contents: false
keywords:
  - realms
  - cloudnumberregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the realms resource in the google cloudnumberregistry service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>realms</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="realms" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudnumberregistry.realms" /></td></tr>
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
    <td>Required. Identifier. The resource name of the Realm.</td>
</tr>
<tr>
    <td><CopyableCode code="aggregatedData" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated data for the Realm. Populated only when the view is AGGREGATE. (id: RealmAggregatedData)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the Realm was created.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Discovery metadata of the Realm. (id: DiscoveryMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. IP version of the Realm. (IP_VERSION_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="managementType" /></td>
    <td><code>string</code></td>
    <td>Optional. Management type of the Realm. (MANAGEMENT_TYPE_UNSPECIFIED, CNR, USER)</td>
</tr>
<tr>
    <td><CopyableCode code="registryBook" /></td>
    <td><code>string</code></td>
    <td>Required. Name of the RegistryBook that claims the Realm.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficType" /></td>
    <td><code>string</code></td>
    <td>Required. Traffic type of the Realm. (TRAFFIC_TYPE_UNSPECIFIED, UNSET, INTERNET, PRIVATE, LINKLOCAL)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the Realm was last updated.</td>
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
    <td>Required. Identifier. The resource name of the Realm.</td>
</tr>
<tr>
    <td><CopyableCode code="aggregatedData" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated data for the Realm. Populated only when the view is AGGREGATE. (id: RealmAggregatedData)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the Realm was created.</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Discovery metadata of the Realm. (id: DiscoveryMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="ipVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. IP version of the Realm. (IP_VERSION_UNSPECIFIED, IPV4, IPV6)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="managementType" /></td>
    <td><code>string</code></td>
    <td>Optional. Management type of the Realm. (MANAGEMENT_TYPE_UNSPECIFIED, CNR, USER)</td>
</tr>
<tr>
    <td><CopyableCode code="registryBook" /></td>
    <td><code>string</code></td>
    <td>Required. Name of the RegistryBook that claims the Realm.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficType" /></td>
    <td><code>string</code></td>
    <td>Required. Traffic type of the Realm. (TRAFFIC_TYPE_UNSPECIFIED, UNSET, INTERNET, PRIVATE, LINKLOCAL)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the Realm was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-realms_id"><code>realms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single Realm.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists Realms in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-realm_id"><code>realm_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Realm in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-realms_id"><code>realms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Realm.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-realms_id"><code>realms_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Realm.</td>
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
<tr id="parameter-realms_id">
    <td><CopyableCode code="realms_id" /></td>
    <td><code>string</code></td>
    <td> (wire: realmsId)</td>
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
<tr id="parameter-realm_id">
    <td><CopyableCode code="realm_id" /></td>
    <td><code>string</code></td>
    <td> (wire: realmId)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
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
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single Realm.

```sql
SELECT
name,
aggregatedData,
createTime,
discoveryMetadata,
ipVersion,
labels,
managementType,
registryBook,
trafficType,
updateTime
FROM google.cloudnumberregistry.realms
WHERE locations_id = '{{ locations_id }}' -- required
AND realms_id = '{{ realms_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Realms in a given project and location.

```sql
SELECT
name,
aggregatedData,
createTime,
discoveryMetadata,
ipVersion,
labels,
managementType,
registryBook,
trafficType,
updateTime
FROM google.cloudnumberregistry.realms
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates a new Realm in a given project and location.

```sql
INSERT INTO google.cloudnumberregistry.realms (
data__ipVersion,
data__labels,
data__managementType,
data__name,
data__registryBook,
data__trafficType,
locations_id,
projectsId,
realm_id,
request_id
)
SELECT 
'{{ ipVersion }}',
'{{ labels }}',
'{{ managementType }}',
'{{ name }}',
'{{ registryBook }}',
'{{ trafficType }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ realm_id }}',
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
- name: realms
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the realms resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the realms resource.
    - name: ipVersion
      value: "{{ ipVersion }}"
      description: |
        Optional. IP version of the Realm.
      valid_values: ['IP_VERSION_UNSPECIFIED', 'IPV4', 'IPV6']
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: managementType
      value: "{{ managementType }}"
      description: |
        Optional. Management type of the Realm.
      valid_values: ['MANAGEMENT_TYPE_UNSPECIFIED', 'CNR', 'USER']
    - name: name
      value: "{{ name }}"
      description: |
        Required. Identifier. The resource name of the Realm.
    - name: registryBook
      value: "{{ registryBook }}"
      description: |
        Required. Name of the RegistryBook that claims the Realm.
    - name: trafficType
      value: "{{ trafficType }}"
      description: |
        Required. Traffic type of the Realm.
      valid_values: ['TRAFFIC_TYPE_UNSPECIFIED', 'UNSET', 'INTERNET', 'PRIVATE', 'LINKLOCAL']
    - name: realm_id
      value: "{{ realm_id }}"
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

Updates the parameters of a single Realm.

```sql
UPDATE google.cloudnumberregistry.realms
SET 
data__ipVersion = '{{ ipVersion }}',
data__labels = '{{ labels }}',
data__managementType = '{{ managementType }}',
data__name = '{{ name }}',
data__registryBook = '{{ registryBook }}',
data__trafficType = '{{ trafficType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND realms_id = '{{ realms_id }}' --required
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

Deletes a single Realm.

```sql
DELETE FROM google.cloudnumberregistry.realms
WHERE locations_id = '{{ locations_id }}' --required
AND realms_id = '{{ realms_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
