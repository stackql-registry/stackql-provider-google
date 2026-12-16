--- 
title: violations
hide_title: false
hide_table_of_contents: false
keywords:
  - violations
  - cloudcontrolspartner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the violations resource in the google cloudcontrolspartner service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>violations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="violations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudcontrolspartner.violations" /></td></tr>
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
    <td>Identifier. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;/workloads/&#123;workload&#125;/violations/&#123;violation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="beginTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time of the event which triggered the Violation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.</td>
</tr>
<tr>
    <td><CopyableCode code="folderId" /></td>
    <td><code>string (int64)</code></td>
    <td>The folder_id of the violation</td>
</tr>
<tr>
    <td><CopyableCode code="nonCompliantOrgPolicy" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: `projects/&#123;project_number&#125;/policies/&#123;constraint_name&#125;` `folders/&#123;folder_id&#125;/policies/&#123;constraint_name&#125;` `organizations/&#123;organization_id&#125;/policies/&#123;constraint_name&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="remediation" /></td>
    <td><code>object</code></td>
    <td>Output only. Compliance violation remediation (id: Remediation)</td>
</tr>
<tr>
    <td><CopyableCode code="resolveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the violation (STATE_UNSPECIFIED, RESOLVED, UNRESOLVED, EXCEPTION)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time when the Violation record was updated.</td>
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
    <td>Identifier. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;/workloads/&#123;workload&#125;/violations/&#123;violation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="beginTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time of the event which triggered the Violation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Output only. Category under which this violation is mapped. e.g. Location, Service Usage, Access, Encryption, etc.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description for the Violation. e.g. OrgPolicy gcp.resourceLocations has non compliant value.</td>
</tr>
<tr>
    <td><CopyableCode code="folderId" /></td>
    <td><code>string (int64)</code></td>
    <td>The folder_id of the violation</td>
</tr>
<tr>
    <td><CopyableCode code="nonCompliantOrgPolicy" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. Name of the OrgPolicy which was modified with non-compliant change and resulted this violation. Format: `projects/&#123;project_number&#125;/policies/&#123;constraint_name&#125;` `folders/&#123;folder_id&#125;/policies/&#123;constraint_name&#125;` `organizations/&#123;organization_id&#125;/policies/&#123;constraint_name&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="remediation" /></td>
    <td><code>object</code></td>
    <td>Output only. Compliance violation remediation (id: Remediation)</td>
</tr>
<tr>
    <td><CopyableCode code="resolveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time of the event which fixed the Violation. If the violation is ACTIVE this will be empty.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the violation (STATE_UNSPECIFIED, RESOLVED, UNRESOLVED, EXCEPTION)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time when the Violation record was updated.</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-workloads_id"><code>workloads_id</code></a>, <a href="#parameter-violations_id"><code>violations_id</code></a></td>
    <td></td>
    <td>Gets details of a single Violation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-workloads_id"><code>workloads_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-interval.end_time"><code>interval.end_time</code></a>, <a href="#parameter-interval.start_time"><code>interval.start_time</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Violations for a workload Callers may also choose to read across multiple Customers or for a single customer as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of &#123;customer&#125; & &#123;workload&#125;. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;/workloads/&#123;workload&#125;`</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-violations_id">
    <td><CopyableCode code="violations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: violationsId)</td>
</tr>
<tr id="parameter-workloads_id">
    <td><CopyableCode code="workloads_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workloadsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-interval.end_time">
    <td><CopyableCode code="interval.end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.endTime)</td>
</tr>
<tr id="parameter-interval.start_time">
    <td><CopyableCode code="interval.start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.startTime)</td>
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

Gets details of a single Violation.

```sql
SELECT
name,
beginTime,
category,
description,
folderId,
nonCompliantOrgPolicy,
remediation,
resolveTime,
state,
updateTime
FROM google.cloudcontrolspartner.violations
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND customers_id = '{{ customers_id }}' -- required
AND workloads_id = '{{ workloads_id }}' -- required
AND violations_id = '{{ violations_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Violations for a workload Callers may also choose to read across multiple Customers or for a single customer as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of &#123;customer&#125; & &#123;workload&#125;. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;/workloads/&#123;workload&#125;`

```sql
SELECT
name,
beginTime,
category,
description,
folderId,
nonCompliantOrgPolicy,
remediation,
resolveTime,
state,
updateTime
FROM google.cloudcontrolspartner.violations
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND customers_id = '{{ customers_id }}' -- required
AND workloads_id = '{{ workloads_id }}' -- required
AND filter = '{{ filter }}'
AND interval.end_time = '{{ interval.end_time }}'
AND interval.start_time = '{{ interval.start_time }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
