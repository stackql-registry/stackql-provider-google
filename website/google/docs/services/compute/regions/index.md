--- 
title: regions
hide_title: false
hide_table_of_contents: false
keywords:
  - regions
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the regions resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>regions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="regions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.regions" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>[Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="deprecated" /></td>
    <td><code>object</code></td>
    <td>[Output Only] The deprecation status associated with this region. (id: DeprecationStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Textual description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#region for regions. (default: compute#region)</td>
</tr>
<tr>
    <td><CopyableCode code="quotaStatusWarning" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Warning of fetching the `quotas` field for this region. This field is populated only if fetching of the `quotas` field fails.</td>
</tr>
<tr>
    <td><CopyableCode code="quotas" /></td>
    <td><code>array</code></td>
    <td>[Output Only] Quotas assigned to this region.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Status of the region, either UP orDOWN. (DOWN, UP)</td>
</tr>
<tr>
    <td><CopyableCode code="supportsPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. [Output Only] Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="zones" /></td>
    <td><code>array</code></td>
    <td>[Output Only] A list of zones available in this region, in the form of resource URLs.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of Region resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#regionList for lists of regions. (default: compute#regionList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified Region resource.<br /><br />To decrease latency for this method, you can optionally omit any unneeded<br />information from the response by using a field mask. This practice is<br />especially recommended for unused quota information (the `quotas` field).<br />To exclude one or more fields, set your request's `fields` query parameter<br />to only include the fields you need. For example, to only include the `id`<br />and `selfLink` fields, add the query parameter `?fields=id,selfLink` to<br />your request.<br /><br />This method fails if the quota information is unavailable for the region<br />and if the organization policy constraint<br />compute.requireBasicQuotaInResponse is enforced. This<br />constraint, when enforced, disables the fail-open behaviour when quota<br />information (the `items.quotas` field) is unavailable for the region.<br />It is recommended to use the default setting<br />for the constraint unless your application requires the fail-closed<br />behaviour for this method.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of region resources available to the specified project.<br /><br />To decrease latency for this method, you can optionally omit any unneeded<br />information from the response by using a field mask. This practice is<br />especially recommended for unused quota information<br />(the `items.quotas` field).<br />To exclude one or more fields, set your request's `fields` query parameter<br />to only include the fields you need. For example, to only include the `id`<br />and `selfLink` fields, add the query parameter `?fields=id,selfLink` to<br />your request.<br /><br />This method fails if the quota information is unavailable for the region<br />and if the organization policy constraint<br />compute.requireBasicQuotaInResponse is enforced. This<br />constraint, when enforced, disables the fail-open behaviour when quota<br />information (the `items.quotas` field) is unavailable for the region.<br />It is recommended to use the default setting<br />for the constraint unless your application requires the fail-closed<br />behaviour for this method.</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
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

Returns the specified Region resource.<br /><br />To decrease latency for this method, you can optionally omit any unneeded<br />information from the response by using a field mask. This practice is<br />especially recommended for unused quota information (the `quotas` field).<br />To exclude one or more fields, set your request's `fields` query parameter<br />to only include the fields you need. For example, to only include the `id`<br />and `selfLink` fields, add the query parameter `?fields=id,selfLink` to<br />your request.<br /><br />This method fails if the quota information is unavailable for the region<br />and if the organization policy constraint<br />compute.requireBasicQuotaInResponse is enforced. This<br />constraint, when enforced, disables the fail-open behaviour when quota<br />information (the `items.quotas` field) is unavailable for the region.<br />It is recommended to use the default setting<br />for the constraint unless your application requires the fail-closed<br />behaviour for this method.

```sql
SELECT
id,
name,
creationTimestamp,
deprecated,
description,
kind,
quotaStatusWarning,
quotas,
selfLink,
status,
supportsPzs,
zones
FROM google.compute.regions
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of region resources available to the specified project.<br /><br />To decrease latency for this method, you can optionally omit any unneeded<br />information from the response by using a field mask. This practice is<br />especially recommended for unused quota information<br />(the `items.quotas` field).<br />To exclude one or more fields, set your request's `fields` query parameter<br />to only include the fields you need. For example, to only include the `id`<br />and `selfLink` fields, add the query parameter `?fields=id,selfLink` to<br />your request.<br /><br />This method fails if the quota information is unavailable for the region<br />and if the organization policy constraint<br />compute.requireBasicQuotaInResponse is enforced. This<br />constraint, when enforced, disables the fail-open behaviour when quota<br />information (the `items.quotas` field) is unavailable for the region.<br />It is recommended to use the default setting<br />for the constraint unless your application requires the fail-closed<br />behaviour for this method.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.regions
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>
