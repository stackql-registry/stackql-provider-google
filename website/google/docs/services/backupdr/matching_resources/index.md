--- 
title: matching_resources
hide_title: false
hide_table_of_contents: false
keywords:
  - matching_resources
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the matching_resources resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>matching_resources</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="matching_resources" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.matching_resources" /></td></tr>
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
    <td>Output only. Identifier. The resource name of the `BindingMatchingResource`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;/bindings/&#123;binding&#125;/matchingResources/&#123;matching_resource&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoProtectionDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. The auto protection details of the resource from the current binding's perspective. (id: AutoProtectionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEvaluationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was last evaluated for protection.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the workload that matches the criteria of the binding. The format can be either a relative resource name (e.g., `projects/my-project/zones/us-central1-a/instances/my-instance`) or a schemeless full resource name (e.g., `//compute.googleapis.com/projects/my-project/zones/us-central1-a/instances/my-instance`).</td>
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
    <td>Output only. Identifier. The resource name of the `BindingMatchingResource`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/autoProtectionPolicies/&#123;auto_protection_policy&#125;/bindings/&#123;binding&#125;/matchingResources/&#123;matching_resource&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoProtectionDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. The auto protection details of the resource from the current binding's perspective. (id: AutoProtectionDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEvaluationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was last evaluated for protection.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the workload that matches the criteria of the binding. The format can be either a relative resource name (e.g., `projects/my-project/zones/us-central1-a/instances/my-instance`) or a schemeless full resource name (e.g., `//compute.googleapis.com/projects/my-project/zones/us-central1-a/instances/my-instance`).</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-bindings_id"><code>bindings_id</code></a>, <a href="#parameter-matching_resources_id"><code>matching_resources_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Binding Matching Resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auto_protection_policies_id"><code>auto_protection_policies_id</code></a>, <a href="#parameter-bindings_id"><code>bindings_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Binding Matching Resources for a given AutoProtectionPolicyBinding.</td>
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
<tr id="parameter-auto_protection_policies_id">
    <td><CopyableCode code="auto_protection_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoProtectionPoliciesId)</td>
</tr>
<tr id="parameter-bindings_id">
    <td><CopyableCode code="bindings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bindingsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-matching_resources_id">
    <td><CopyableCode code="matching_resources_id" /></td>
    <td><code>string</code></td>
    <td> (wire: matchingResourcesId)</td>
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

Gets details of a single Binding Matching Resource.

```sql
SELECT
name,
autoProtectionDetails,
lastEvaluationTime,
resource
FROM google.backupdr.matching_resources
WHERE locations_id = '{{ locations_id }}' -- required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' -- required
AND bindings_id = '{{ bindings_id }}' -- required
AND matching_resources_id = '{{ matching_resources_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Binding Matching Resources for a given AutoProtectionPolicyBinding.

```sql
SELECT
name,
autoProtectionDetails,
lastEvaluationTime,
resource
FROM google.backupdr.matching_resources
WHERE locations_id = '{{ locations_id }}' -- required
AND auto_protection_policies_id = '{{ auto_protection_policies_id }}' -- required
AND bindings_id = '{{ bindings_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
