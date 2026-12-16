--- 
title: effective_firewalls
hide_title: false
hide_table_of_contents: false
keywords:
  - effective_firewalls
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the effective_firewalls resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>effective_firewalls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="effective_firewalls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.effective_firewalls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="instances_get_effective_firewalls"
    values={[
        { label: 'instances_get_effective_firewalls', value: 'instances_get_effective_firewalls' },
        { label: 'get_effective_firewalls', value: 'get_effective_firewalls' }
    ]}
>
<TabItem value="instances_get_effective_firewalls">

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
    <td><CopyableCode code="firewallPolicys" /></td>
    <td><code>array</code></td>
    <td>[Output Only] Effective firewalls from firewall policies.</td>
</tr>
<tr>
    <td><CopyableCode code="firewalls" /></td>
    <td><code>array</code></td>
    <td>Effective firewalls on the instance.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_effective_firewalls">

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
    <td><CopyableCode code="firewallPolicys" /></td>
    <td><code>array</code></td>
    <td>Output only. [Output only] Effective firewalls from firewall policy. It applies to Regional Network Firewall Policies in the specified region, Global Network Firewall Policies and Hierachial Firewall Policies which are associated with the network.</td>
</tr>
<tr>
    <td><CopyableCode code="firewalls" /></td>
    <td><code>array</code></td>
    <td>Effective firewalls on the network.</td>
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
    <td><a href="#instances_get_effective_firewalls"><CopyableCode code="instances_get_effective_firewalls" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-network_interface"><code>network_interface</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns effective firewalls applied to an interface of the instance.</td>
</tr>
<tr>
    <td><a href="#get_effective_firewalls"><CopyableCode code="get_effective_firewalls" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-network"><code>network</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the effective firewalls on a given network.</td>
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
<tr id="parameter-instance">
    <td><CopyableCode code="instance" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-network">
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-network_interface">
    <td><CopyableCode code="network_interface" /></td>
    <td><code>string</code></td>
    <td> (wire: networkInterface)</td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="instances_get_effective_firewalls"
    values={[
        { label: 'instances_get_effective_firewalls', value: 'instances_get_effective_firewalls' },
        { label: 'get_effective_firewalls', value: 'get_effective_firewalls' }
    ]}
>
<TabItem value="instances_get_effective_firewalls">

Returns effective firewalls applied to an interface of the instance.

```sql
SELECT
firewallPolicys,
firewalls
FROM google.compute.effective_firewalls
WHERE zone = '{{ zone }}' -- required
AND instance = '{{ instance }}' -- required
AND network_interface = '{{ network_interface }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="get_effective_firewalls">

Returns the effective firewalls on a given network.

```sql
SELECT
firewallPolicys,
firewalls
FROM google.compute.effective_firewalls
WHERE region = '{{ region }}' -- required
AND network = '{{ network }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>
