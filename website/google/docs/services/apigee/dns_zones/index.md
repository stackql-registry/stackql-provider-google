--- 
title: dns_zones
hide_title: false
hide_table_of_contents: false
keywords:
  - dns_zones
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dns_zones resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dns_zones</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dns_zones" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.dns_zones" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_dns_zones_get"
    values={[
        { label: 'organizations_dns_zones_get', value: 'organizations_dns_zones_get' },
        { label: 'organizations_dns_zones_list', value: 'organizations_dns_zones_list' }
    ]}
>
<TabItem value="organizations_dns_zones_get">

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
    <td>Identifier. Unique name for the resource. Defined by the server Format: "organizations/&#123;organization&#125;/dnsZones/&#123;dns_zone&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time that this resource was created on the server.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Required. Description of the resource. String of at most 1024 characters associated with this resource for the user's convenience.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Required. The domain name for hosts in this private zone, for instance "example.com.".</td>
</tr>
<tr>
    <td><CopyableCode code="peeringConfig" /></td>
    <td><code>object</code></td>
    <td>DNS PEERING zone configuration. (id: GoogleCloudApigeeV1DnsZonePeeringConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the DNS Peering. Values other than `ACTIVE` mean the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time that this resource was updated on the server.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_dns_zones_list">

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
    <td>Identifier. Unique name for the resource. Defined by the server Format: "organizations/&#123;organization&#125;/dnsZones/&#123;dns_zone&#125;".</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time that this resource was created on the server.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Required. Description of the resource. String of at most 1024 characters associated with this resource for the user's convenience.</td>
</tr>
<tr>
    <td><CopyableCode code="domain" /></td>
    <td><code>string</code></td>
    <td>Required. The domain name for hosts in this private zone, for instance "example.com.".</td>
</tr>
<tr>
    <td><CopyableCode code="peeringConfig" /></td>
    <td><code>object</code></td>
    <td>DNS PEERING zone configuration. (id: GoogleCloudApigeeV1DnsZonePeeringConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the DNS Peering. Values other than `ACTIVE` mean the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time that this resource was updated on the server.</td>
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
    <td><a href="#organizations_dns_zones_get"><CopyableCode code="organizations_dns_zones_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-dns_zones_id"><code>dns_zones_id</code></a></td>
    <td></td>
    <td>Fetches the representation of an existing DNS zone.</td>
</tr>
<tr>
    <td><a href="#organizations_dns_zones_list"><CopyableCode code="organizations_dns_zones_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Enumerates DNS zones that have been created but not yet deleted.</td>
</tr>
<tr>
    <td><a href="#organizations_dns_zones_create"><CopyableCode code="organizations_dns_zones_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-dns_zone_id"><code>dns_zone_id</code></a></td>
    <td>Creates a new DNS zone.</td>
</tr>
<tr>
    <td><a href="#organizations_dns_zones_delete"><CopyableCode code="organizations_dns_zones_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-dns_zones_id"><code>dns_zones_id</code></a></td>
    <td></td>
    <td>Deletes a previously created DNS zone.</td>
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
<tr id="parameter-dns_zones_id">
    <td><CopyableCode code="dns_zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dnsZonesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-dns_zone_id">
    <td><CopyableCode code="dns_zone_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dnsZoneId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_dns_zones_get"
    values={[
        { label: 'organizations_dns_zones_get', value: 'organizations_dns_zones_get' },
        { label: 'organizations_dns_zones_list', value: 'organizations_dns_zones_list' }
    ]}
>
<TabItem value="organizations_dns_zones_get">

Fetches the representation of an existing DNS zone.

```sql
SELECT
name,
createTime,
description,
domain,
peeringConfig,
state,
updateTime
FROM google.apigee.dns_zones
WHERE organizations_id = '{{ organizations_id }}' -- required
AND dns_zones_id = '{{ dns_zones_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_dns_zones_list">

Enumerates DNS zones that have been created but not yet deleted.

```sql
SELECT
name,
createTime,
description,
domain,
peeringConfig,
state,
updateTime
FROM google.apigee.dns_zones
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_dns_zones_create"
    values={[
        { label: 'organizations_dns_zones_create', value: 'organizations_dns_zones_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_dns_zones_create">

Creates a new DNS zone.

```sql
INSERT INTO google.apigee.dns_zones (
data__description,
data__domain,
data__name,
data__peeringConfig,
organizations_id,
dns_zone_id
)
SELECT 
'{{ description }}',
'{{ domain }}',
'{{ name }}',
'{{ peeringConfig }}',
'{{ organizations_id }}',
'{{ dns_zone_id }}'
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
- name: dns_zones
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the dns_zones resource.
    - name: description
      value: "{{ description }}"
      description: |
        Required. Description of the resource. String of at most 1024 characters associated with this resource for the user's convenience.
    - name: domain
      value: "{{ domain }}"
      description: |
        Required. The domain name for hosts in this private zone, for instance "example.com.".
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Unique name for the resource. Defined by the server Format: "organizations/{organization}/dnsZones/{dns_zone}".
    - name: peeringConfig
      description: |
        DNS PEERING zone configuration.
      value:
        targetNetworkId: "{{ targetNetworkId }}"
        targetProjectId: "{{ targetProjectId }}"
    - name: dns_zone_id
      value: "{{ dns_zone_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_dns_zones_delete"
    values={[
        { label: 'organizations_dns_zones_delete', value: 'organizations_dns_zones_delete' }
    ]}
>
<TabItem value="organizations_dns_zones_delete">

Deletes a previously created DNS zone.

```sql
DELETE FROM google.apigee.dns_zones
WHERE organizations_id = '{{ organizations_id }}' --required
AND dns_zones_id = '{{ dns_zones_id }}' --required
;
```
</TabItem>
</Tabs>
