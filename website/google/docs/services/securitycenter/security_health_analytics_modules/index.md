--- 
title: security_health_analytics_modules
hide_title: false
hide_table_of_contents: false
keywords:
  - security_health_analytics_modules
  - securitycenter
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_health_analytics_modules resource in the google securitycenter service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_health_analytics_modules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_health_analytics_modules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securitycenter.security_health_analytics_modules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_security_health_analytics_settings_custom_modules_get"
    values={[
        { label: 'folders_security_health_analytics_settings_custom_modules_get', value: 'folders_security_health_analytics_settings_custom_modules_get' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_get', value: 'organizations_security_health_analytics_settings_custom_modules_get' },
        { label: 'projects_security_health_analytics_settings_custom_modules_get', value: 'projects_security_health_analytics_settings_custom_modules_get' },
        { label: 'folders_security_health_analytics_settings_custom_modules_list', value: 'folders_security_health_analytics_settings_custom_modules_list' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_list', value: 'organizations_security_health_analytics_settings_custom_modules_list' },
        { label: 'projects_security_health_analytics_settings_custom_modules_list', value: 'projects_security_health_analytics_settings_custom_modules_list' }
    ]}
>
<TabItem value="folders_security_health_analytics_settings_custom_modules_get">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_get">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_get">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_security_health_analytics_settings_custom_modules_list">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_list">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_list">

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
    <td><CopyableCode code="ancestorModule" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="cloudProvider" /></td>
    <td><code>string</code></td>
    <td> (CLOUD_PROVIDER_UNSPECIFIED, GOOGLE_CLOUD_PLATFORM, AMAZON_WEB_SERVICES, MICROSOFT_AZURE)</td>
</tr>
<tr>
    <td><CopyableCode code="customConfig" /></td>
    <td><code>object</code></td>
    <td> (id: GoogleCloudSecuritycenterV1CustomConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td> (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, DISABLED, INHERITED)</td>
</tr>
<tr>
    <td><CopyableCode code="lastEditor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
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
    <td><a href="#folders_security_health_analytics_settings_custom_modules_get"><CopyableCode code="folders_security_health_analytics_settings_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_custom_modules_get"><CopyableCode code="organizations_security_health_analytics_settings_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_custom_modules_get"><CopyableCode code="projects_security_health_analytics_settings_custom_modules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_security_health_analytics_settings_custom_modules_list"><CopyableCode code="folders_security_health_analytics_settings_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_custom_modules_list"><CopyableCode code="organizations_security_health_analytics_settings_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_custom_modules_list"><CopyableCode code="projects_security_health_analytics_settings_custom_modules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_security_health_analytics_settings_custom_modules_create"><CopyableCode code="folders_security_health_analytics_settings_custom_modules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_custom_modules_create"><CopyableCode code="organizations_security_health_analytics_settings_custom_modules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_custom_modules_create"><CopyableCode code="projects_security_health_analytics_settings_custom_modules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#folders_security_health_analytics_settings_custom_modules_delete"><CopyableCode code="folders_security_health_analytics_settings_custom_modules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#organizations_security_health_analytics_settings_custom_modules_delete"><CopyableCode code="organizations_security_health_analytics_settings_custom_modules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
    <td></td>
</tr>
<tr>
    <td><a href="#projects_security_health_analytics_settings_custom_modules_delete"><CopyableCode code="projects_security_health_analytics_settings_custom_modules_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-custom_modules_id"><code>custom_modules_id</code></a></td>
    <td></td>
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
<tr id="parameter-custom_modules_id">
    <td><CopyableCode code="custom_modules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customModulesId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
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
    defaultValue="folders_security_health_analytics_settings_custom_modules_get"
    values={[
        { label: 'folders_security_health_analytics_settings_custom_modules_get', value: 'folders_security_health_analytics_settings_custom_modules_get' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_get', value: 'organizations_security_health_analytics_settings_custom_modules_get' },
        { label: 'projects_security_health_analytics_settings_custom_modules_get', value: 'projects_security_health_analytics_settings_custom_modules_get' },
        { label: 'folders_security_health_analytics_settings_custom_modules_list', value: 'folders_security_health_analytics_settings_custom_modules_list' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_list', value: 'organizations_security_health_analytics_settings_custom_modules_list' },
        { label: 'projects_security_health_analytics_settings_custom_modules_list', value: 'projects_security_health_analytics_settings_custom_modules_list' }
    ]}
>
<TabItem value="folders_security_health_analytics_settings_custom_modules_get">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE folders_id = '{{ folders_id }}' -- required
AND custom_modules_id = '{{ custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_get">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND custom_modules_id = '{{ custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_get">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE projects_id = '{{ projects_id }}' -- required
AND custom_modules_id = '{{ custom_modules_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_security_health_analytics_settings_custom_modules_list">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_list">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_list">

Successful response

```sql
SELECT
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
FROM google.securitycenter.security_health_analytics_modules
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="folders_security_health_analytics_settings_custom_modules_create"
    values={[
        { label: 'folders_security_health_analytics_settings_custom_modules_create', value: 'folders_security_health_analytics_settings_custom_modules_create' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_create', value: 'organizations_security_health_analytics_settings_custom_modules_create' },
        { label: 'projects_security_health_analytics_settings_custom_modules_create', value: 'projects_security_health_analytics_settings_custom_modules_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_security_health_analytics_settings_custom_modules_create">

No description available.

```sql
INSERT INTO google.securitycenter.security_health_analytics_modules (
data__cloudProvider,
data__customConfig,
data__displayName,
data__enablementState,
data__name,
folders_id
)
SELECT 
'{{ cloudProvider }}',
'{{ customConfig }}',
'{{ displayName }}',
'{{ enablementState }}',
'{{ name }}',
'{{ folders_id }}'
RETURNING
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_create">

No description available.

```sql
INSERT INTO google.securitycenter.security_health_analytics_modules (
data__cloudProvider,
data__customConfig,
data__displayName,
data__enablementState,
data__name,
organizations_id
)
SELECT 
'{{ cloudProvider }}',
'{{ customConfig }}',
'{{ displayName }}',
'{{ enablementState }}',
'{{ name }}',
'{{ organizations_id }}'
RETURNING
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_create">

No description available.

```sql
INSERT INTO google.securitycenter.security_health_analytics_modules (
data__cloudProvider,
data__customConfig,
data__displayName,
data__enablementState,
data__name,
projects_id
)
SELECT 
'{{ cloudProvider }}',
'{{ customConfig }}',
'{{ displayName }}',
'{{ enablementState }}',
'{{ name }}',
'{{ projects_id }}'
RETURNING
name,
ancestorModule,
cloudProvider,
customConfig,
displayName,
enablementState,
lastEditor,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_health_analytics_modules
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the security_health_analytics_modules resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_health_analytics_modules resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the security_health_analytics_modules resource.
    - name: cloudProvider
      value: "{{ cloudProvider }}"
      valid_values: ['CLOUD_PROVIDER_UNSPECIFIED', 'GOOGLE_CLOUD_PLATFORM', 'AMAZON_WEB_SERVICES', 'MICROSOFT_AZURE']
    - name: customConfig
      value:
        customOutput:
          properties:
            - name: "{{ name }}"
              valueExpression:
                description: "{{ description }}"
                expression: "{{ expression }}"
                location: "{{ location }}"
                title: "{{ title }}"
        description: "{{ description }}"
        predicate:
          description: "{{ description }}"
          expression: "{{ expression }}"
          location: "{{ location }}"
          title: "{{ title }}"
        recommendation: "{{ recommendation }}"
        resourceSelector:
          resourceTypes:
            - "{{ resourceTypes }}"
        severity: "{{ severity }}"
    - name: displayName
      value: "{{ displayName }}"
    - name: enablementState
      value: "{{ enablementState }}"
      valid_values: ['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED', 'INHERITED']
    - name: name
      value: "{{ name }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="folders_security_health_analytics_settings_custom_modules_delete"
    values={[
        { label: 'folders_security_health_analytics_settings_custom_modules_delete', value: 'folders_security_health_analytics_settings_custom_modules_delete' },
        { label: 'organizations_security_health_analytics_settings_custom_modules_delete', value: 'organizations_security_health_analytics_settings_custom_modules_delete' },
        { label: 'projects_security_health_analytics_settings_custom_modules_delete', value: 'projects_security_health_analytics_settings_custom_modules_delete' }
    ]}
>
<TabItem value="folders_security_health_analytics_settings_custom_modules_delete">

No description available.

```sql
DELETE FROM google.securitycenter.security_health_analytics_modules
WHERE folders_id = '{{ folders_id }}' --required
AND custom_modules_id = '{{ custom_modules_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_security_health_analytics_settings_custom_modules_delete">

No description available.

```sql
DELETE FROM google.securitycenter.security_health_analytics_modules
WHERE organizations_id = '{{ organizations_id }}' --required
AND custom_modules_id = '{{ custom_modules_id }}' --required
;
```
</TabItem>
<TabItem value="projects_security_health_analytics_settings_custom_modules_delete">

No description available.

```sql
DELETE FROM google.securitycenter.security_health_analytics_modules
WHERE projects_id = '{{ projects_id }}' --required
AND custom_modules_id = '{{ custom_modules_id }}' --required
;
```
</TabItem>
</Tabs>
