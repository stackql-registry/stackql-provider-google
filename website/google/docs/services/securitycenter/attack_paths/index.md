--- 
title: attack_paths
hide_title: false
hide_table_of_contents: false
keywords:
  - attack_paths
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the attack_paths resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>attack_paths</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="attack_paths" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.attack_paths" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_simulations_attack_exposure_results_attack_paths_list"
    values={[
        { label: 'organizations_simulations_attack_exposure_results_attack_paths_list', value: 'organizations_simulations_attack_exposure_results_attack_paths_list' },
        { label: 'organizations_simulations_valued_resources_attack_paths_list', value: 'organizations_simulations_valued_resources_attack_paths_list' },
        { label: 'organizations_simulations_attack_paths_list', value: 'organizations_simulations_attack_paths_list' },
        { label: 'organizations_attack_paths_list', value: 'organizations_attack_paths_list' }
    ]}
>
<TabItem value="organizations_simulations_attack_exposure_results_attack_paths_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="edges" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pathNodes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_simulations_valued_resources_attack_paths_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="edges" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pathNodes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_simulations_attack_paths_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="edges" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pathNodes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_attack_paths_list">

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
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="edges" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="pathNodes" /></td>
    <td><code>array</code></td>
    <td></td>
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
    <td><a href="#organizations_simulations_attack_exposure_results_attack_paths_list"><CopyableCode code="organizations_simulations_attack_exposure_results_attack_paths_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-simulations_id"><code>simulations_id</code></a>, <a href="#parameter-attack_exposure_results_id"><code>attack_exposure_results_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_simulations_valued_resources_attack_paths_list"><CopyableCode code="organizations_simulations_valued_resources_attack_paths_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-simulations_id"><code>simulations_id</code></a>, <a href="#parameter-valued_resources_id"><code>valued_resources_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_simulations_attack_paths_list"><CopyableCode code="organizations_simulations_attack_paths_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-simulations_id"><code>simulations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_attack_paths_list"><CopyableCode code="organizations_attack_paths_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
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
<tr id="parameter-attack_exposure_results_id">
    <td><CopyableCode code="attack_exposure_results_id" /></td>
    <td><code>string</code></td>
    <td> (wire: attackExposureResultsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-simulations_id">
    <td><CopyableCode code="simulations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: simulationsId)</td>
</tr>
<tr id="parameter-valued_resources_id">
    <td><CopyableCode code="valued_resources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: valuedResourcesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="organizations_simulations_attack_exposure_results_attack_paths_list"
    values={[
        { label: 'organizations_simulations_attack_exposure_results_attack_paths_list', value: 'organizations_simulations_attack_exposure_results_attack_paths_list' },
        { label: 'organizations_simulations_valued_resources_attack_paths_list', value: 'organizations_simulations_valued_resources_attack_paths_list' },
        { label: 'organizations_simulations_attack_paths_list', value: 'organizations_simulations_attack_paths_list' },
        { label: 'organizations_attack_paths_list', value: 'organizations_attack_paths_list' }
    ]}
>
<TabItem value="organizations_simulations_attack_exposure_results_attack_paths_list">

Successful response

```sql
SELECT
name,
edges,
pathNodes
FROM google.securitycenter.attack_paths
WHERE organizations_id = '{{ organizations_id }}' -- required
AND simulations_id = '{{ simulations_id }}' -- required
AND attack_exposure_results_id = '{{ attack_exposure_results_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_simulations_valued_resources_attack_paths_list">

Successful response

```sql
SELECT
name,
edges,
pathNodes
FROM google.securitycenter.attack_paths
WHERE organizations_id = '{{ organizations_id }}' -- required
AND simulations_id = '{{ simulations_id }}' -- required
AND valued_resources_id = '{{ valued_resources_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_simulations_attack_paths_list">

Successful response

```sql
SELECT
name,
edges,
pathNodes
FROM google.securitycenter.attack_paths
WHERE organizations_id = '{{ organizations_id }}' -- required
AND simulations_id = '{{ simulations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_attack_paths_list">

Successful response

```sql
SELECT
name,
edges,
pathNodes
FROM google.securitycenter.attack_paths
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
