--- 
title: region_composite_health_checks_health
hide_title: false
hide_table_of_contents: false
keywords:
  - region_composite_health_checks_health
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the region_composite_health_checks_health resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>region_composite_health_checks_health</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="region_composite_health_checks_health" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.region_composite_health_checks_health" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_health"
    values={[
        { label: 'get_health', value: 'get_health' }
    ]}
>
<TabItem value="get_health">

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
    <td><CopyableCode code="healthSources" /></td>
    <td><code>array</code></td>
    <td>Health sources and their corresponding health states.</td>
</tr>
<tr>
    <td><CopyableCode code="healthState" /></td>
    <td><code>string</code></td>
    <td>Health state of the CompositeHealthCheck. (HEALTHY, UNHEALTHY, UNKNOWN)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Alwayscompute#compositeHealthCheckHealth for the health of composite health checks. (default: compute#compositeHealthCheckHealth)</td>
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
    <td><a href="#get_health"><CopyableCode code="get_health" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-composite_health_check"><code>composite_health_check</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Gets the most recent health check results for this<br />regional CompositeHealthCheck.</td>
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
<tr id="parameter-composite_health_check">
    <td><CopyableCode code="composite_health_check" /></td>
    <td><code>string</code></td>
    <td> (wire: compositeHealthCheck)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_health"
    values={[
        { label: 'get_health', value: 'get_health' }
    ]}
>
<TabItem value="get_health">

Gets the most recent health check results for this<br />regional CompositeHealthCheck.

```sql
SELECT
healthSources,
healthState,
kind
FROM google.compute.region_composite_health_checks_health
WHERE region = '{{ region }}' -- required
AND composite_health_check = '{{ composite_health_check }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
</Tabs>
