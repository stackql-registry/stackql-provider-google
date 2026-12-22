--- 
title: security_incidents
hide_title: false
hide_table_of_contents: false
keywords:
  - security_incidents
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_incidents resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_incidents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_incidents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.security_incidents" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_security_incidents_get"
    values={[
        { label: 'organizations_environments_security_incidents_get', value: 'organizations_environments_security_incidents_get' },
        { label: 'organizations_environments_security_incidents_list', value: 'organizations_environments_security_incidents_list' }
    ]}
>
<TabItem value="organizations_environments_security_incidents_get">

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
    <td>Immutable. Name of the security incident resource. Format: organizations/&#123;org&#125;/environments/&#123;environment&#125;/securityIncidents/&#123;incident&#125; Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111</td>
</tr>
<tr>
    <td><CopyableCode code="detectionTypes" /></td>
    <td><code>array</code></td>
    <td>Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name of the security incident.</td>
</tr>
<tr>
    <td><CopyableCode code="firstDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when events associated with the incident were first detected.</td>
</tr>
<tr>
    <td><CopyableCode code="lastDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when events associated with the incident were last detected.</td>
</tr>
<tr>
    <td><CopyableCode code="lastObservabilityChangeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the incident observability was last changed.</td>
</tr>
<tr>
    <td><CopyableCode code="observability" /></td>
    <td><code>string</code></td>
    <td>Optional. Indicates if the user archived this incident. (OBSERVABILITY_UNSPECIFIED, ACTIVE, ARCHIVED)</td>
</tr>
<tr>
    <td><CopyableCode code="riskLevel" /></td>
    <td><code>string</code></td>
    <td>Output only. Risk level of the incident. (RISK_LEVEL_UNSPECIFIED, LOW, MODERATE, SEVERE)</td>
</tr>
<tr>
    <td><CopyableCode code="trafficCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Total traffic detected as part of the incident.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_security_incidents_list">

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
    <td>Immutable. Name of the security incident resource. Format: organizations/&#123;org&#125;/environments/&#123;environment&#125;/securityIncidents/&#123;incident&#125; Example: organizations/apigee-org/environments/dev/securityIncidents/1234-5678-9101-1111</td>
</tr>
<tr>
    <td><CopyableCode code="detectionTypes" /></td>
    <td><code>array</code></td>
    <td>Output only. Detection types which are part of the incident. Examples: Flooder, OAuth Abuser, Static Content Scraper, Anomaly Detection.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name of the security incident.</td>
</tr>
<tr>
    <td><CopyableCode code="firstDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when events associated with the incident were first detected.</td>
</tr>
<tr>
    <td><CopyableCode code="lastDetectedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when events associated with the incident were last detected.</td>
</tr>
<tr>
    <td><CopyableCode code="lastObservabilityChangeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the incident observability was last changed.</td>
</tr>
<tr>
    <td><CopyableCode code="observability" /></td>
    <td><code>string</code></td>
    <td>Optional. Indicates if the user archived this incident. (OBSERVABILITY_UNSPECIFIED, ACTIVE, ARCHIVED)</td>
</tr>
<tr>
    <td><CopyableCode code="riskLevel" /></td>
    <td><code>string</code></td>
    <td>Output only. Risk level of the incident. (RISK_LEVEL_UNSPECIFIED, LOW, MODERATE, SEVERE)</td>
</tr>
<tr>
    <td><CopyableCode code="trafficCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Total traffic detected as part of the incident.</td>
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
    <td><a href="#organizations_environments_security_incidents_get"><CopyableCode code="organizations_environments_security_incidents_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-security_incidents_id"><code>security_incidents_id</code></a></td>
    <td></td>
    <td>GetSecurityIncident gets the specified security incident. Returns NOT_FOUND if security incident is not present for the specified organization and environment.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_security_incidents_list"><CopyableCode code="organizations_environments_security_incidents_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>ListSecurityIncidents lists all the security incident associated with the environment.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_security_incidents_patch"><CopyableCode code="organizations_environments_security_incidents_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-security_incidents_id"><code>security_incidents_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>UpdateSecurityIncidents updates an existing security incident.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_security_incidents_batch_update"><CopyableCode code="organizations_environments_security_incidents_batch_update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>BatchUpdateSecurityIncident updates multiple existing security incidents.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-security_incidents_id">
    <td><CopyableCode code="security_incidents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityIncidentsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_security_incidents_get"
    values={[
        { label: 'organizations_environments_security_incidents_get', value: 'organizations_environments_security_incidents_get' },
        { label: 'organizations_environments_security_incidents_list', value: 'organizations_environments_security_incidents_list' }
    ]}
>
<TabItem value="organizations_environments_security_incidents_get">

GetSecurityIncident gets the specified security incident. Returns NOT_FOUND if security incident is not present for the specified organization and environment.

```sql
SELECT
name,
detectionTypes,
displayName,
firstDetectedTime,
lastDetectedTime,
lastObservabilityChangeTime,
observability,
riskLevel,
trafficCount
FROM google.apigee.security_incidents
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND security_incidents_id = '{{ security_incidents_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_security_incidents_list">

ListSecurityIncidents lists all the security incident associated with the environment.

```sql
SELECT
name,
detectionTypes,
displayName,
firstDetectedTime,
lastDetectedTime,
lastObservabilityChangeTime,
observability,
riskLevel,
trafficCount
FROM google.apigee.security_incidents
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_environments_security_incidents_patch"
    values={[
        { label: 'organizations_environments_security_incidents_patch', value: 'organizations_environments_security_incidents_patch' },
        { label: 'organizations_environments_security_incidents_batch_update', value: 'organizations_environments_security_incidents_batch_update' }
    ]}
>
<TabItem value="organizations_environments_security_incidents_patch">

UpdateSecurityIncidents updates an existing security incident.

```sql
UPDATE google.apigee.security_incidents
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__observability = '{{ observability }}',
data__trafficCount = '{{ trafficCount }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND security_incidents_id = '{{ security_incidents_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
detectionTypes,
displayName,
firstDetectedTime,
lastDetectedTime,
lastObservabilityChangeTime,
observability,
riskLevel,
trafficCount;
```
</TabItem>
<TabItem value="organizations_environments_security_incidents_batch_update">

BatchUpdateSecurityIncident updates multiple existing security incidents.

```sql
UPDATE google.apigee.security_incidents
SET 
data__requests = '{{ requests }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
RETURNING
securityIncidents;
```
</TabItem>
</Tabs>
