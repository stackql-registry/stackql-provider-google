--- 
title: network_monitoring_providers
hide_title: false
hide_table_of_contents: false
keywords:
  - network_monitoring_providers
  - networkmanagement
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the network_monitoring_providers resource in the google networkmanagement service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>network_monitoring_providers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="network_monitoring_providers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkmanagement.network_monitoring_providers" /></td></tr>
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
    <td>Output only. Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkMonitoringProvider was created.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of error messages detected for the NetworkMonitoringProvider.</td>
</tr>
<tr>
    <td><CopyableCode code="providerType" /></td>
    <td><code>string</code></td>
    <td>Required. Type of the NetworkMonitoringProvider. (PROVIDER_TYPE_UNSPECIFIED, EXTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="providerUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to the provider's UI.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the NetworkMonitoringProvider. (STATE_UNSPECIFIED, ACTIVATING, ACTIVE, SUSPENDING, SUSPENDED, DELETING, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkMonitoringProvider was updated.</td>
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
    <td>Output only. Identifier. Name of the resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/networkMonitoringProviders/&#123;network_monitoring_provider&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkMonitoringProvider was created.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of error messages detected for the NetworkMonitoringProvider.</td>
</tr>
<tr>
    <td><CopyableCode code="providerType" /></td>
    <td><code>string</code></td>
    <td>Required. Type of the NetworkMonitoringProvider. (PROVIDER_TYPE_UNSPECIFIED, EXTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="providerUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Link to the provider's UI.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the NetworkMonitoringProvider. (STATE_UNSPECIFIED, ACTIVATING, ACTIVE, SUSPENDING, SUSPENDED, DELETING, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the NetworkMonitoringProvider was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the NetworkMonitoringProvider resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists NetworkMonitoringProviders for a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-network_monitoring_provider_id"><code>network_monitoring_provider_id</code></a></td>
    <td>Creates a NetworkMonitoringProvider resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-network_monitoring_providers_id"><code>network_monitoring_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a NetworkMonitoringProvider resource and all of its child resources.</td>
</tr>
<tr>
    <td><a href="#generate_monitoring_point_config"><CopyableCode code="generate_monitoring_point_config" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-networkMonitoringProvidersId"><code>networkMonitoringProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-privateConnectivityEnabled"><code>privateConnectivityEnabled</code></a></td>
    <td>Generates Monitoring Point configuration of a NetworkMonitoringProvider resource.</td>
</tr>
<tr>
    <td><a href="#generate_provider_access_token"><CopyableCode code="generate_provider_access_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-networkMonitoringProvidersId"><code>networkMonitoringProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-gcpAccessToken"><code>gcpAccessToken</code></a></td>
    <td>Generates a provider access token for a given Google access token. Provider access token is a short-lived token that is used to access resources in the provider's platform.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-networkMonitoringProvidersId">
    <td><CopyableCode code="networkMonitoringProvidersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-network_monitoring_providers_id">
    <td><CopyableCode code="network_monitoring_providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networkMonitoringProvidersId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-gcpAccessToken">
    <td><CopyableCode code="gcpAccessToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-network_monitoring_provider_id">
    <td><CopyableCode code="network_monitoring_provider_id" /></td>
    <td><code>string</code></td>
    <td> (wire: networkMonitoringProviderId)</td>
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
<tr id="parameter-privateConnectivityEnabled">
    <td><CopyableCode code="privateConnectivityEnabled" /></td>
    <td><code>boolean</code></td>
    <td></td>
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

Gets the NetworkMonitoringProvider resource.

```sql
SELECT
name,
createTime,
errors,
providerType,
providerUri,
state,
updateTime
FROM google.networkmanagement.network_monitoring_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists NetworkMonitoringProviders for a given project and location.

```sql
SELECT
name,
createTime,
errors,
providerType,
providerUri,
state,
updateTime
FROM google.networkmanagement.network_monitoring_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a NetworkMonitoringProvider resource.

```sql
INSERT INTO google.networkmanagement.network_monitoring_providers (
data__providerType,
locations_id,
projectsId,
network_monitoring_provider_id
)
SELECT 
'{{ providerType }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ network_monitoring_provider_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: network_monitoring_providers
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the network_monitoring_providers resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the network_monitoring_providers resource.
    - name: providerType
      value: "{{ providerType }}"
      description: |
        Required. Type of the NetworkMonitoringProvider.
      valid_values: ['PROVIDER_TYPE_UNSPECIFIED', 'EXTERNAL']
    - name: network_monitoring_provider_id
      value: "{{ network_monitoring_provider_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a NetworkMonitoringProvider resource and all of its child resources.

```sql
DELETE FROM google.networkmanagement.network_monitoring_providers
WHERE locations_id = '{{ locations_id }}' --required
AND network_monitoring_providers_id = '{{ network_monitoring_providers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="generate_monitoring_point_config"
    values={[
        { label: 'generate_monitoring_point_config', value: 'generate_monitoring_point_config' },
        { label: 'generate_provider_access_token', value: 'generate_provider_access_token' }
    ]}
>
<TabItem value="generate_monitoring_point_config">

Generates Monitoring Point configuration of a NetworkMonitoringProvider resource.

```sql
EXEC google.networkmanagement.network_monitoring_providers.generate_monitoring_point_config 
@locationsId='{{ locationsId }}' --required, 
@networkMonitoringProvidersId='{{ networkMonitoringProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@privateConnectivityEnabled={{ privateConnectivityEnabled }}
;
```
</TabItem>
<TabItem value="generate_provider_access_token">

Generates a provider access token for a given Google access token. Provider access token is a short-lived token that is used to access resources in the provider's platform.

```sql
EXEC google.networkmanagement.network_monitoring_providers.generate_provider_access_token 
@locationsId='{{ locationsId }}' --required, 
@networkMonitoringProvidersId='{{ networkMonitoringProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@gcpAccessToken='{{ gcpAccessToken }}'
;
```
</TabItem>
</Tabs>
