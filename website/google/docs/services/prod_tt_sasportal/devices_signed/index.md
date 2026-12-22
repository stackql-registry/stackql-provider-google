--- 
title: devices_signed
hide_title: false
hide_table_of_contents: false
keywords:
  - devices_signed
  - prod_tt_sasportal
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the devices_signed resource in the google prod_tt_sasportal service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>devices_signed</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="devices_signed" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.prod_tt_sasportal.devices_signed" /></td></tr>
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
    <td><a href="#customers_deployments_devices_create_signed"><CopyableCode code="customers_deployments_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_nodes_devices_create_signed"><CopyableCode code="customers_nodes_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_deployments_devices_create_signed"><CopyableCode code="nodes_deployments_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_nodes_devices_create_signed"><CopyableCode code="nodes_nodes_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-nodes_id_1"><code>nodes_id_1</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_create_signed"><CopyableCode code="customers_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_create_signed"><CopyableCode code="nodes_devices_create_signed" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a></td>
    <td></td>
    <td>Creates a signed device under a node or customer.</td>
</tr>
<tr>
    <td><a href="#customers_devices_update_signed"><CopyableCode code="customers_devices_update_signed" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Updates a signed device.</td>
</tr>
<tr>
    <td><a href="#deployments_devices_update_signed"><CopyableCode code="deployments_devices_update_signed" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Updates a signed device.</td>
</tr>
<tr>
    <td><a href="#nodes_devices_update_signed"><CopyableCode code="nodes_devices_update_signed" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-nodes_id"><code>nodes_id</code></a>, <a href="#parameter-devices_id"><code>devices_id</code></a></td>
    <td></td>
    <td>Updates a signed device.</td>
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
<tr id="parameter-customers_id">
    <td><CopyableCode code="customers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customersId)</td>
</tr>
<tr id="parameter-deployments_id">
    <td><CopyableCode code="deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentsId)</td>
</tr>
<tr id="parameter-devices_id">
    <td><CopyableCode code="devices_id" /></td>
    <td><code>string</code></td>
    <td> (wire: devicesId)</td>
</tr>
<tr id="parameter-nodes_id">
    <td><CopyableCode code="nodes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId)</td>
</tr>
<tr id="parameter-nodes_id_1">
    <td><CopyableCode code="nodes_id_1" /></td>
    <td><code>string</code></td>
    <td> (wire: nodesId1)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="customers_deployments_devices_create_signed"
    values={[
        { label: 'customers_deployments_devices_create_signed', value: 'customers_deployments_devices_create_signed' },
        { label: 'customers_nodes_devices_create_signed', value: 'customers_nodes_devices_create_signed' },
        { label: 'nodes_deployments_devices_create_signed', value: 'nodes_deployments_devices_create_signed' },
        { label: 'nodes_nodes_devices_create_signed', value: 'nodes_nodes_devices_create_signed' },
        { label: 'customers_devices_create_signed', value: 'customers_devices_create_signed' },
        { label: 'nodes_devices_create_signed', value: 'nodes_devices_create_signed' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="customers_deployments_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
customers_id,
deployments_id
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ customers_id }}',
'{{ deployments_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="customers_nodes_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
customers_id,
nodes_id
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ customers_id }}',
'{{ nodes_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_deployments_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
nodes_id,
deployments_id
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ nodes_id }}',
'{{ deployments_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_nodes_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
nodes_id,
nodes_id_1
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ nodes_id }}',
'{{ nodes_id_1 }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="customers_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
customers_id
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ customers_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="nodes_devices_create_signed">

Creates a signed device under a node or customer.

```sql
INSERT INTO google.prod_tt_sasportal.devices_signed (
data__encodedDevice,
data__installerId,
nodes_id
)
SELECT 
'{{ encodedDevice }}',
'{{ installerId }}',
'{{ nodes_id }}'
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: devices_signed
  props:
    - name: customers_id
      value: "{{ customers_id }}"
      description: Required parameter for the devices_signed resource.
    - name: deployments_id
      value: "{{ deployments_id }}"
      description: Required parameter for the devices_signed resource.
    - name: nodes_id
      value: "{{ nodes_id }}"
      description: Required parameter for the devices_signed resource.
    - name: nodes_id_1
      value: "{{ nodes_id_1 }}"
      description: Required parameter for the devices_signed resource.
    - name: encodedDevice
      value: "{{ encodedDevice }}"
      description: |
        Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.
    - name: installerId
      value: "{{ installerId }}"
      description: |
        Required. Unique installer id (CPI ID) from the Certified Professional Installers database.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="customers_devices_update_signed"
    values={[
        { label: 'customers_devices_update_signed', value: 'customers_devices_update_signed' },
        { label: 'deployments_devices_update_signed', value: 'deployments_devices_update_signed' },
        { label: 'nodes_devices_update_signed', value: 'nodes_devices_update_signed' }
    ]}
>
<TabItem value="customers_devices_update_signed">

Updates a signed device.

```sql
UPDATE google.prod_tt_sasportal.devices_signed
SET 
data__encodedDevice = '{{ encodedDevice }}',
data__installerId = '{{ installerId }}'
WHERE 
customers_id = '{{ customers_id }}' --required
AND devices_id = '{{ devices_id }}' --required
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
<TabItem value="deployments_devices_update_signed">

Updates a signed device.

```sql
UPDATE google.prod_tt_sasportal.devices_signed
SET 
data__encodedDevice = '{{ encodedDevice }}',
data__installerId = '{{ installerId }}'
WHERE 
deployments_id = '{{ deployments_id }}' --required
AND devices_id = '{{ devices_id }}' --required
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
<TabItem value="nodes_devices_update_signed">

Updates a signed device.

```sql
UPDATE google.prod_tt_sasportal.devices_signed
SET 
data__encodedDevice = '{{ encodedDevice }}',
data__installerId = '{{ installerId }}'
WHERE 
nodes_id = '{{ nodes_id }}' --required
AND devices_id = '{{ devices_id }}' --required
RETURNING
name,
activeConfig,
currentChannels,
deviceMetadata,
displayName,
fccId,
grantRangeAllowlists,
grants,
preloadedConfig,
serialNumber,
state;
```
</TabItem>
</Tabs>
