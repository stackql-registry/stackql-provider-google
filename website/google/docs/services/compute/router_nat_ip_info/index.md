--- 
title: router_nat_ip_info
hide_title: false
hide_table_of_contents: false
keywords:
  - router_nat_ip_info
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the router_nat_ip_info resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>router_nat_ip_info</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="router_nat_ip_info" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.router_nat_ip_info" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_nat_ip_info"
    values={[
        { label: 'get_nat_ip_info', value: 'get_nat_ip_info' }
    ]}
>
<TabItem value="get_nat_ip_info">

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
    <td><CopyableCode code="result" /></td>
    <td><code>array</code></td>
    <td>[Output Only] A list of NAT IP information.</td>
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
    <td><a href="#get_nat_ip_info"><CopyableCode code="get_nat_ip_info" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-router"><code>router</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-nat_name"><code>nat_name</code></a></td>
    <td>Retrieves runtime NAT IP information.</td>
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
<tr id="parameter-router">
    <td><CopyableCode code="router" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-nat_name">
    <td><CopyableCode code="nat_name" /></td>
    <td><code>string</code></td>
    <td> (wire: natName)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_nat_ip_info"
    values={[
        { label: 'get_nat_ip_info', value: 'get_nat_ip_info' }
    ]}
>
<TabItem value="get_nat_ip_info">

Retrieves runtime NAT IP information.

```sql
SELECT
result
FROM google.compute.router_nat_ip_info
WHERE region = '{{ region }}' -- required
AND router = '{{ router }}' -- required
AND project = '{{ project }}' -- required
AND nat_name = '{{ nat_name }}'
;
```
</TabItem>
</Tabs>
