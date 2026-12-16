--- 
title: firewall_endpoint_associations
hide_title: false
hide_table_of_contents: false
keywords:
  - firewall_endpoint_associations
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the firewall_endpoint_associations resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>firewall_endpoint_associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="firewall_endpoint_associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.firewall_endpoint_associations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_firewall_endpoint_associations_get"
    values={[
        { label: 'projects_locations_firewall_endpoint_associations_get', value: 'projects_locations_firewall_endpoint_associations_get' },
        { label: 'projects_locations_firewall_endpoint_associations_list', value: 'projects_locations_firewall_endpoint_associations_list' }
    ]}
>
<TabItem value="projects_locations_firewall_endpoint_associations_get">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the association is disabled. Setting this to `true` indicates that traffic isn't intercepted. The default value is `false`.</td>
</tr>
<tr>
    <td><CopyableCode code="firewallEndpoint" /></td>
    <td><code>string</code></td>
    <td>Required. The URL of the `FirewallEndpoint` that is being associated.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. The URL of the network that is being associated.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciliation is in progress.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the association. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, ORPHAN)</td>
</tr>
<tr>
    <td><CopyableCode code="tlsInspectionPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. The URL of the `TlsInspectionPolicy` that is being associated.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_firewall_endpoint_associations_list">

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
    <td>Immutable. Identifier. The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the association is disabled. Setting this to `true` indicates that traffic isn't intercepted. The default value is `false`.</td>
</tr>
<tr>
    <td><CopyableCode code="firewallEndpoint" /></td>
    <td><code>string</code></td>
    <td>Required. The URL of the `FirewallEndpoint` that is being associated.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>Required. The URL of the network that is being associated.</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether reconciliation is in progress.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the association. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, ORPHAN)</td>
</tr>
<tr>
    <td><CopyableCode code="tlsInspectionPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. The URL of the `TlsInspectionPolicy` that is being associated.</td>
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
    <td><a href="#projects_locations_firewall_endpoint_associations_get"><CopyableCode code="projects_locations_firewall_endpoint_associations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoint_associations_id"><code>firewall_endpoint_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single firewall endpoint association.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoint_associations_list"><CopyableCode code="projects_locations_firewall_endpoint_associations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists associations in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoint_associations_create"><CopyableCode code="projects_locations_firewall_endpoint_associations_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-firewall_endpoint_association_id"><code>firewall_endpoint_association_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new firewall endpoint association in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoint_associations_patch"><CopyableCode code="projects_locations_firewall_endpoint_associations_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoint_associations_id"><code>firewall_endpoint_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single firewall endpoint association.</td>
</tr>
<tr>
    <td><a href="#projects_locations_firewall_endpoint_associations_delete"><CopyableCode code="projects_locations_firewall_endpoint_associations_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-firewall_endpoint_associations_id"><code>firewall_endpoint_associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single firewall endpoint association.</td>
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
<tr id="parameter-firewall_endpoint_associations_id">
    <td><CopyableCode code="firewall_endpoint_associations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: firewallEndpointAssociationsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-firewall_endpoint_association_id">
    <td><CopyableCode code="firewall_endpoint_association_id" /></td>
    <td><code>string</code></td>
    <td> (wire: firewallEndpointAssociationId)</td>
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
    defaultValue="projects_locations_firewall_endpoint_associations_get"
    values={[
        { label: 'projects_locations_firewall_endpoint_associations_get', value: 'projects_locations_firewall_endpoint_associations_get' },
        { label: 'projects_locations_firewall_endpoint_associations_list', value: 'projects_locations_firewall_endpoint_associations_list' }
    ]}
>
<TabItem value="projects_locations_firewall_endpoint_associations_get">

Gets details of a single firewall endpoint association.

```sql
SELECT
name,
createTime,
disabled,
firewallEndpoint,
labels,
network,
reconciling,
state,
tlsInspectionPolicy,
updateTime
FROM google.networksecurity.firewall_endpoint_associations
WHERE locations_id = '{{ locations_id }}' -- required
AND firewall_endpoint_associations_id = '{{ firewall_endpoint_associations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_firewall_endpoint_associations_list">

Lists associations in a given project and location.

```sql
SELECT
name,
createTime,
disabled,
firewallEndpoint,
labels,
network,
reconciling,
state,
tlsInspectionPolicy,
updateTime
FROM google.networksecurity.firewall_endpoint_associations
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
    defaultValue="projects_locations_firewall_endpoint_associations_create"
    values={[
        { label: 'projects_locations_firewall_endpoint_associations_create', value: 'projects_locations_firewall_endpoint_associations_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_firewall_endpoint_associations_create">

Creates a new firewall endpoint association in a given project and location.

```sql
INSERT INTO google.networksecurity.firewall_endpoint_associations (
data__disabled,
data__firewallEndpoint,
data__labels,
data__name,
data__network,
data__tlsInspectionPolicy,
locations_id,
projectsId,
firewall_endpoint_association_id,
request_id
)
SELECT 
{{ disabled }},
'{{ firewallEndpoint }}',
'{{ labels }}',
'{{ name }}',
'{{ network }}',
'{{ tlsInspectionPolicy }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ firewall_endpoint_association_id }}',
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
- name: firewall_endpoint_associations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the firewall_endpoint_associations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the firewall_endpoint_associations resource.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Whether the association is disabled. Setting this to \`true\` indicates that traffic isn't intercepted. The default value is \`false\`.
    - name: firewallEndpoint
      value: "{{ firewallEndpoint }}"
      description: |
        Required. The URL of the \`FirewallEndpoint\` that is being associated.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key-value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The name of the resource.
    - name: network
      value: "{{ network }}"
      description: |
        Required. The URL of the network that is being associated.
    - name: tlsInspectionPolicy
      value: "{{ tlsInspectionPolicy }}"
      description: |
        Optional. The URL of the \`TlsInspectionPolicy\` that is being associated.
    - name: firewall_endpoint_association_id
      value: "{{ firewall_endpoint_association_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_firewall_endpoint_associations_patch"
    values={[
        { label: 'projects_locations_firewall_endpoint_associations_patch', value: 'projects_locations_firewall_endpoint_associations_patch' }
    ]}
>
<TabItem value="projects_locations_firewall_endpoint_associations_patch">

Updates a single firewall endpoint association.

```sql
UPDATE google.networksecurity.firewall_endpoint_associations
SET 
data__disabled = {{ disabled }},
data__firewallEndpoint = '{{ firewallEndpoint }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__tlsInspectionPolicy = '{{ tlsInspectionPolicy }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND firewall_endpoint_associations_id = '{{ firewall_endpoint_associations_id }}' --required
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
    defaultValue="projects_locations_firewall_endpoint_associations_delete"
    values={[
        { label: 'projects_locations_firewall_endpoint_associations_delete', value: 'projects_locations_firewall_endpoint_associations_delete' }
    ]}
>
<TabItem value="projects_locations_firewall_endpoint_associations_delete">

Deletes a single firewall endpoint association.

```sql
DELETE FROM google.networksecurity.firewall_endpoint_associations
WHERE locations_id = '{{ locations_id }}' --required
AND firewall_endpoint_associations_id = '{{ firewall_endpoint_associations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
