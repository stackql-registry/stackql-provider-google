--- 
title: allowed_locations
hide_title: false
hide_table_of_contents: false
keywords:
  - allowed_locations
  - iamcredentials
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the allowed_locations resource in the google iamcredentials service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>allowed_locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="allowed_locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iamcredentials.allowed_locations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_workload_identity_pools_get_allowed_locations"
    values={[
        { label: 'projects_locations_workload_identity_pools_get_allowed_locations', value: 'projects_locations_workload_identity_pools_get_allowed_locations' },
        { label: 'locations_workforce_pools_get_allowed_locations', value: 'locations_workforce_pools_get_allowed_locations' },
        { label: 'get_allowed_locations', value: 'get_allowed_locations' }
    ]}
>
<TabItem value="projects_locations_workload_identity_pools_get_allowed_locations">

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
    <td><CopyableCode code="encodedLocations" /></td>
    <td><code>string</code></td>
    <td>Output only. The hex encoded bitmap of the trust boundary locations</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>array</code></td>
    <td>Output only. The human readable trust boundary locations. For example, ["us-central1", "europe-west1"]</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_workforce_pools_get_allowed_locations">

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
    <td><CopyableCode code="encodedLocations" /></td>
    <td><code>string</code></td>
    <td>Output only. The hex encoded bitmap of the trust boundary locations</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>array</code></td>
    <td>Output only. The human readable trust boundary locations. For example, ["us-central1", "europe-west1"]</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_allowed_locations">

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
    <td><CopyableCode code="encodedLocations" /></td>
    <td><code>string</code></td>
    <td>Output only. The hex encoded bitmap of the trust boundary locations</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>array</code></td>
    <td>Output only. The human readable trust boundary locations. For example, ["us-central1", "europe-west1"]</td>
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
    <td><a href="#projects_locations_workload_identity_pools_get_allowed_locations"><CopyableCode code="projects_locations_workload_identity_pools_get_allowed_locations" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the trust boundary info for a given workload identity pool.</td>
</tr>
<tr>
    <td><a href="#locations_workforce_pools_get_allowed_locations"><CopyableCode code="locations_workforce_pools_get_allowed_locations" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workforce_pools_id"><code>workforce_pools_id</code></a></td>
    <td></td>
    <td>Returns the trust boundary info for a given workforce pool.</td>
</tr>
<tr>
    <td><a href="#get_allowed_locations"><CopyableCode code="get_allowed_locations" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-service_accounts_id"><code>service_accounts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the trust boundary info for a given service account.</td>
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
<tr id="parameter-service_accounts_id">
    <td><CopyableCode code="service_accounts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceAccountsId)</td>
</tr>
<tr id="parameter-workforce_pools_id">
    <td><CopyableCode code="workforce_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workforcePoolsId)</td>
</tr>
<tr id="parameter-workload_identity_pools_id">
    <td><CopyableCode code="workload_identity_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workloadIdentityPoolsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_workload_identity_pools_get_allowed_locations"
    values={[
        { label: 'projects_locations_workload_identity_pools_get_allowed_locations', value: 'projects_locations_workload_identity_pools_get_allowed_locations' },
        { label: 'locations_workforce_pools_get_allowed_locations', value: 'locations_workforce_pools_get_allowed_locations' },
        { label: 'get_allowed_locations', value: 'get_allowed_locations' }
    ]}
>
<TabItem value="projects_locations_workload_identity_pools_get_allowed_locations">

Returns the trust boundary info for a given workload identity pool.

```sql
SELECT
encodedLocations,
locations
FROM google.iamcredentials.allowed_locations
WHERE locations_id = '{{ locations_id }}' -- required
AND workload_identity_pools_id = '{{ workload_identity_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="locations_workforce_pools_get_allowed_locations">

Returns the trust boundary info for a given workforce pool.

```sql
SELECT
encodedLocations,
locations
FROM google.iamcredentials.allowed_locations
WHERE locations_id = '{{ locations_id }}' -- required
AND workforce_pools_id = '{{ workforce_pools_id }}' -- required
;
```
</TabItem>
<TabItem value="get_allowed_locations">

Returns the trust boundary info for a given service account.

```sql
SELECT
encodedLocations,
locations
FROM google.iamcredentials.allowed_locations
WHERE service_accounts_id = '{{ service_accounts_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
