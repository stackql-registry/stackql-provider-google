--- 
title: advice
hide_title: false
hide_table_of_contents: false
keywords:
  - advice
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the advice resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>advice</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="advice" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.advice" /></td></tr>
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
    <td><a href="#calendar_mode"><CopyableCode code="calendar_mode" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Advise how, where and when to create the requested amount of instances<br />with specified accelerators, within the specified time and location limits.<br />The method recommends creating future reservations for the requested<br />resources.</td>
</tr>
<tr>
    <td><a href="#capacity"><CopyableCode code="capacity" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Advice on making real-time decisions (such as choosing zone or<br />machine types) during deployment to maximize your chances of obtaining<br />capacity.</td>
</tr>
<tr>
    <td><a href="#capacity_history"><CopyableCode code="capacity_history" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Gets the capacity history.</td>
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
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="calendar_mode"
    values={[
        { label: 'calendar_mode', value: 'calendar_mode' },
        { label: 'capacity', value: 'capacity' },
        { label: 'capacity_history', value: 'capacity_history' }
    ]}
>
<TabItem value="calendar_mode">

Advise how, where and when to create the requested amount of instances<br />with specified accelerators, within the specified time and location limits.<br />The method recommends creating future reservations for the requested<br />resources.

```sql
EXEC google.compute.advice.calendar_mode 
@region='{{ region }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"futureResourcesSpecs": "{{ futureResourcesSpecs }}"
}'
;
```
</TabItem>
<TabItem value="capacity">

Advice on making real-time decisions (such as choosing zone or<br />machine types) during deployment to maximize your chances of obtaining<br />capacity.

```sql
EXEC google.compute.advice.capacity 
@region='{{ region }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"distributionPolicy": "{{ distributionPolicy }}", 
"instanceFlexibilityPolicy": "{{ instanceFlexibilityPolicy }}", 
"instanceProperties": "{{ instanceProperties }}", 
"size": {{ size }}
}'
;
```
</TabItem>
<TabItem value="capacity_history">

Gets the capacity history.

```sql
EXEC google.compute.advice.capacity_history 
@region='{{ region }}' --required, 
@project='{{ project }}' --required 
@@json=
'{
"instanceProperties": "{{ instanceProperties }}", 
"locationPolicy": "{{ locationPolicy }}", 
"types": "{{ types }}"
}'
;
```
</TabItem>
</Tabs>
