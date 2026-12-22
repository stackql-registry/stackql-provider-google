--- 
title: odb_dns_zones
hide_title: false
hide_table_of_contents: false
keywords:
  - odb_dns_zones
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the odb_dns_zones resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>odb_dns_zones</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="odb_dns_zones" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.odb_dns_zones" /></td></tr>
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
    <td>Identifier. The name of the OdbDnsZone resource in the following format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbDnsZones/&#123;odb_dns_zone&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the OdbDnsZone was created.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The DNS suffix for the zone. Ex: abc.example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the OdbDnsZone. (STATE_UNSPECIFIED, PROVISIONING, AVAILABLE, INACTIVE, TERMINATING, FAILED)</td>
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
    <td>Identifier. The name of the OdbDnsZone resource in the following format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odb_network&#125;/odbDnsZones/&#123;odb_dns_zone&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the OdbDnsZone was created.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The DNS suffix for the zone. Ex: abc.example.com.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the OdbDnsZone. (STATE_UNSPECIFIED, PROVISIONING, AVAILABLE, INACTIVE, TERMINATING, FAILED)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-odb_networks_id"><code>odb_networks_id</code></a>, <a href="#parameter-odb_dns_zones_id"><code>odb_dns_zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ODB DNS Zone.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-odb_networks_id"><code>odb_networks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the ODB DNS Zones in a given ODB Network.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-odb_networks_id"><code>odb_networks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-odb_dns_zone_id"><code>odb_dns_zone_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new ODB DNS Zone in a given ODB Network.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-odb_networks_id"><code>odb_networks_id</code></a>, <a href="#parameter-odb_dns_zones_id"><code>odb_dns_zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the `labels` of a single ODB DNS Zone.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-odb_networks_id"><code>odb_networks_id</code></a>, <a href="#parameter-odb_dns_zones_id"><code>odb_dns_zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ODB DNS Zone.</td>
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
<tr id="parameter-odb_dns_zones_id">
    <td><CopyableCode code="odb_dns_zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: odbDnsZonesId)</td>
</tr>
<tr id="parameter-odb_networks_id">
    <td><CopyableCode code="odb_networks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: odbNetworksId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-odb_dns_zone_id">
    <td><CopyableCode code="odb_dns_zone_id" /></td>
    <td><code>string</code></td>
    <td> (wire: odbDnsZoneId)</td>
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

Gets details of a single ODB DNS Zone.

```sql
SELECT
name,
createTime,
domain,
labels,
state
FROM google.oracledatabase.odb_dns_zones
WHERE locations_id = '{{ locations_id }}' -- required
AND odb_networks_id = '{{ odb_networks_id }}' -- required
AND odb_dns_zones_id = '{{ odb_dns_zones_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the ODB DNS Zones in a given ODB Network.

```sql
SELECT
name,
createTime,
domain,
labels,
state
FROM google.oracledatabase.odb_dns_zones
WHERE locations_id = '{{ locations_id }}' -- required
AND odb_networks_id = '{{ odb_networks_id }}' -- required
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

Creates a new ODB DNS Zone in a given ODB Network.

```sql
INSERT INTO google.oracledatabase.odb_dns_zones (
data__domain,
data__labels,
data__name,
locations_id,
odb_networks_id,
projectsId,
odb_dns_zone_id,
request_id
)
SELECT 
'{{ domain }}',
'{{ labels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ odb_networks_id }}',
'{{ projectsId }}',
'{{ odb_dns_zone_id }}',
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
- name: odb_dns_zones
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the odb_dns_zones resource.
    - name: odb_networks_id
      value: "{{ odb_networks_id }}"
      description: Required parameter for the odb_dns_zones resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the odb_dns_zones resource.
    - name: domain
      value: "{{ domain }}"
      description: |
        Required. Immutable. The DNS suffix for the zone. Ex: abc.example.com.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels or tags associated with the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the OdbDnsZone resource in the following format: projects/{project}/locations/{location}/odbNetworks/{odb_network}/odbDnsZones/{odb_dns_zone}
    - name: odb_dns_zone_id
      value: "{{ odb_dns_zone_id }}"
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

Updates the `labels` of a single ODB DNS Zone.

```sql
UPDATE google.oracledatabase.odb_dns_zones
SET 
data__domain = '{{ domain }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND odb_networks_id = '{{ odb_networks_id }}' --required
AND odb_dns_zones_id = '{{ odb_dns_zones_id }}' --required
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

Deletes a single ODB DNS Zone.

```sql
DELETE FROM google.oracledatabase.odb_dns_zones
WHERE locations_id = '{{ locations_id }}' --required
AND odb_networks_id = '{{ odb_networks_id }}' --required
AND odb_dns_zones_id = '{{ odb_dns_zones_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
