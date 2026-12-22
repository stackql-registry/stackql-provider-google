--- 
title: effective_custom_modules
hide_title: false
hide_table_of_contents: false
keywords:
  - effective_custom_modules
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the effective_custom_modules resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>effective_custom_modules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="effective_custom_modules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.effective_custom_modules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_event_threat_detection_settings_effective_custom_modules_get"
    values={[
        { label: 'folders_event_threat_detection_settings_effective_custom_modules_get', value: 'folders_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'organizations_event_threat_detection_settings_effective_custom_modules_get', value: 'organizations_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'projects_event_threat_detection_settings_effective_custom_modules_get', value: 'projects_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'folders_event_threat_detection_settings_effective_custom_modules_list', value: 'folders_event_threat_detection_settings_effective_custom_modules_list' },
        { label: 'organizations_event_threat_detection_settings_effective_custom_modules_list', value: 'organizations_event_threat_detection_settings_effective_custom_modules_list' },
        { label: 'projects_event_threat_detection_settings_effective_custom_modules_list', value: 'projects_event_threat_detection_settings_effective_custom_modules_list' }
    ]}
>
<TabItem value="folders_event_threat_detection_settings_effective_custom_modules_get">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_event_threat_detection_settings_effective_custom_modules_get">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_event_threat_detection_settings_effective_custom_modules_get">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_event_threat_detection_settings_effective_custom_modules_list">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_event_threat_detection_settings_effective_custom_modules_list">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_event_threat_detection_settings_effective_custom_modules_list">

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
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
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
    <td><a href="#folders_event_threat_detection_settings_effective_custom_modules_get"><CopyableCode code="folders_event_threat_detection_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-effective_custom_modules_id"><code>effective_custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_event_threat_detection_settings_effective_custom_modules_get"><CopyableCode code="organizations_event_threat_detection_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-effective_custom_modules_id"><code>effective_custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_event_threat_detection_settings_effective_custom_modules_get"><CopyableCode code="projects_event_threat_detection_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-effective_custom_modules_id"><code>effective_custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_event_threat_detection_settings_effective_custom_modules_list"><CopyableCode code="folders_event_threat_detection_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_event_threat_detection_settings_effective_custom_modules_list"><CopyableCode code="organizations_event_threat_detection_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_event_threat_detection_settings_effective_custom_modules_list"><CopyableCode code="projects_event_threat_detection_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_security_health_analytics_settings_effective_custom_modules_get"><CopyableCode code="folders_security_health_analytics_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-effectiveCustomModulesId"><code>effectiveCustomModulesId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_security_health_analytics_settings_effective_custom_modules_list"><CopyableCode code="folders_security_health_analytics_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_effective_custom_modules_get"><CopyableCode code="organizations_security_health_analytics_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-effectiveCustomModulesId"><code>effectiveCustomModulesId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_effective_custom_modules_list"><CopyableCode code="organizations_security_health_analytics_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_effective_custom_modules_get"><CopyableCode code="projects_security_health_analytics_settings_effective_custom_modules_get" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-effectiveCustomModulesId"><code>effectiveCustomModulesId</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_effective_custom_modules_list"><CopyableCode code="projects_security_health_analytics_settings_effective_custom_modules_list" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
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
<tr id="parameter-effectiveCustomModulesId">
    <td><CopyableCode code="effectiveCustomModulesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-effective_custom_modules_id">
    <td><CopyableCode code="effective_custom_modules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: effectiveCustomModulesId)</td>
</tr>
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
    defaultValue="folders_event_threat_detection_settings_effective_custom_modules_get"
    values={[
        { label: 'folders_event_threat_detection_settings_effective_custom_modules_get', value: 'folders_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'organizations_event_threat_detection_settings_effective_custom_modules_get', value: 'organizations_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'projects_event_threat_detection_settings_effective_custom_modules_get', value: 'projects_event_threat_detection_settings_effective_custom_modules_get' },
        { label: 'folders_event_threat_detection_settings_effective_custom_modules_list', value: 'folders_event_threat_detection_settings_effective_custom_modules_list' },
        { label: 'organizations_event_threat_detection_settings_effective_custom_modules_list', value: 'organizations_event_threat_detection_settings_effective_custom_modules_list' },
        { label: 'projects_event_threat_detection_settings_effective_custom_modules_list', value: 'projects_event_threat_detection_settings_effective_custom_modules_list' }
    ]}
>
<TabItem value="folders_event_threat_detection_settings_effective_custom_modules_get">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE folders_id = '{{ folders_id }}' -- required
AND effective_custom_modules_id = '{{ effective_custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_event_threat_detection_settings_effective_custom_modules_get">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND effective_custom_modules_id = '{{ effective_custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_event_threat_detection_settings_effective_custom_modules_get">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE projects_id = '{{ projects_id }}' -- required
AND effective_custom_modules_id = '{{ effective_custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_event_threat_detection_settings_effective_custom_modules_list">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_event_threat_detection_settings_effective_custom_modules_list">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_event_threat_detection_settings_effective_custom_modules_list">

Successful response

```sql
SELECT
name,
cloudProvider,
config,
description,
displayName,
enablementState,
type
FROM google.securitycenter.effective_custom_modules
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_security_health_analytics_settings_effective_custom_modules_get"
    values={[
        { label: 'folders_security_health_analytics_settings_effective_custom_modules_get', value: 'folders_security_health_analytics_settings_effective_custom_modules_get' },
        { label: 'folders_security_health_analytics_settings_effective_custom_modules_list', value: 'folders_security_health_analytics_settings_effective_custom_modules_list' },
        { label: 'organizations_security_health_analytics_settings_effective_custom_modules_get', value: 'organizations_security_health_analytics_settings_effective_custom_modules_get' },
        { label: 'organizations_security_health_analytics_settings_effective_custom_modules_list', value: 'organizations_security_health_analytics_settings_effective_custom_modules_list' },
        { label: 'projects_security_health_analytics_settings_effective_custom_modules_get', value: 'projects_security_health_analytics_settings_effective_custom_modules_get' },
        { label: 'projects_security_health_analytics_settings_effective_custom_modules_list', value: 'projects_security_health_analytics_settings_effective_custom_modules_list' }
    ]}
>
<TabItem value="folders_security_health_analytics_settings_effective_custom_modules_get">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.folders_security_health_analytics_settings_effective_custom_modules_get 
@foldersId='{{ foldersId }}' --required, 
@effectiveCustomModulesId='{{ effectiveCustomModulesId }}' --required
;
```
</TabItem>
<TabItem value="folders_security_health_analytics_settings_effective_custom_modules_list">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.folders_security_health_analytics_settings_effective_custom_modules_list 
@foldersId='{{ foldersId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_effective_custom_modules_get">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.organizations_security_health_analytics_settings_effective_custom_modules_get 
@organizationsId='{{ organizationsId }}' --required, 
@effectiveCustomModulesId='{{ effectiveCustomModulesId }}' --required
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_effective_custom_modules_list">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.organizations_security_health_analytics_settings_effective_custom_modules_list 
@organizationsId='{{ organizationsId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_effective_custom_modules_get">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.projects_security_health_analytics_settings_effective_custom_modules_get 
@projectsId='{{ projectsId }}' --required, 
@effectiveCustomModulesId='{{ effectiveCustomModulesId }}' --required
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_effective_custom_modules_list">

Successful response

```sql
EXEC google.securitycenter.effective_custom_modules.projects_security_health_analytics_settings_effective_custom_modules_list 
@projectsId='{{ projectsId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
</Tabs>
