--- 
title: connections
hide_title: false
hide_table_of_contents: false
keywords:
  - connections
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the connections resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>connections</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="connections" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.connections" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_connections_get"
    values={[
        { label: 'organizations_locations_connections_get', value: 'organizations_locations_connections_get' },
        { label: 'projects_locations_connections_get', value: 'projects_locations_connections_get' },
        { label: 'organizations_locations_connections_list', value: 'organizations_locations_connections_list' },
        { label: 'projects_locations_connections_list', value: 'projects_locations_connections_list' }
    ]}
>
<TabItem value="organizations_locations_connections_get">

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
    <td>Output only. Name of the connection: `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="alloydb" /></td>
    <td><code>object</code></td>
    <td>Connect to an AlloyDB cluster. (id: GooglePrivacyDlpV2AlloyDBProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Connect to a Cloud SQL instance. (id: GooglePrivacyDlpV2CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Set if status == ERROR, to provide additional details. Will store the last 10 errors sorted with the most recent first.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Required. The connection's state in its lifecycle. (CONNECTION_STATE_UNSPECIFIED, MISSING_CREDENTIALS, AVAILABLE, ERROR)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_connections_get">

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
    <td>Output only. Name of the connection: `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="alloydb" /></td>
    <td><code>object</code></td>
    <td>Connect to an AlloyDB cluster. (id: GooglePrivacyDlpV2AlloyDBProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Connect to a Cloud SQL instance. (id: GooglePrivacyDlpV2CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Set if status == ERROR, to provide additional details. Will store the last 10 errors sorted with the most recent first.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Required. The connection's state in its lifecycle. (CONNECTION_STATE_UNSPECIFIED, MISSING_CREDENTIALS, AVAILABLE, ERROR)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_connections_list">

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
    <td>Output only. Name of the connection: `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="alloydb" /></td>
    <td><code>object</code></td>
    <td>Connect to an AlloyDB cluster. (id: GooglePrivacyDlpV2AlloyDBProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Connect to a Cloud SQL instance. (id: GooglePrivacyDlpV2CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Set if status == ERROR, to provide additional details. Will store the last 10 errors sorted with the most recent first.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Required. The connection's state in its lifecycle. (CONNECTION_STATE_UNSPECIFIED, MISSING_CREDENTIALS, AVAILABLE, ERROR)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_connections_list">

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
    <td>Output only. Name of the connection: `projects/&#123;project&#125;/locations/&#123;location&#125;/connections/&#123;name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="alloydb" /></td>
    <td><code>object</code></td>
    <td>Connect to an AlloyDB cluster. (id: GooglePrivacyDlpV2AlloyDBProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="cloudSql" /></td>
    <td><code>object</code></td>
    <td>Connect to a Cloud SQL instance. (id: GooglePrivacyDlpV2CloudSqlProperties)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. Set if status == ERROR, to provide additional details. Will store the last 10 errors sorted with the most recent first.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Required. The connection's state in its lifecycle. (CONNECTION_STATE_UNSPECIFIED, MISSING_CREDENTIALS, AVAILABLE, ERROR)</td>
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
    <td><a href="#organizations_locations_connections_get"><CopyableCode code="organizations_locations_connections_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a></td>
    <td></td>
    <td>Get a Connection by name.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_get"><CopyableCode code="projects_locations_connections_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a Connection by name.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_connections_list"><CopyableCode code="organizations_locations_connections_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Connections in a parent. Use SearchConnections to see all connections within an organization.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_list"><CopyableCode code="projects_locations_connections_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Connections in a parent. Use SearchConnections to see all connections within an organization.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_connections_create"><CopyableCode code="organizations_locations_connections_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Create a Connection to an external data source.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_create"><CopyableCode code="projects_locations_connections_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create a Connection to an external data source.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_connections_patch"><CopyableCode code="organizations_locations_connections_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a></td>
    <td></td>
    <td>Update a Connection.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_patch"><CopyableCode code="projects_locations_connections_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update a Connection.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_connections_delete"><CopyableCode code="organizations_locations_connections_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a></td>
    <td></td>
    <td>Delete a Connection.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_delete"><CopyableCode code="projects_locations_connections_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete a Connection.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_connections_search"><CopyableCode code="organizations_locations_connections_search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Searches for Connections in a parent.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_search"><CopyableCode code="projects_locations_connections_search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Searches for Connections in a parent.</td>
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
<tr id="parameter-connections_id">
    <td><CopyableCode code="connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: connectionsId)</td>
</tr>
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
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="organizations_locations_connections_get"
    values={[
        { label: 'organizations_locations_connections_get', value: 'organizations_locations_connections_get' },
        { label: 'projects_locations_connections_get', value: 'projects_locations_connections_get' },
        { label: 'organizations_locations_connections_list', value: 'organizations_locations_connections_list' },
        { label: 'projects_locations_connections_list', value: 'projects_locations_connections_list' }
    ]}
>
<TabItem value="organizations_locations_connections_get">

Get a Connection by name.

```sql
SELECT
name,
alloydb,
cloudSql,
errors,
state
FROM google.dlp.connections
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_connections_get">

Get a Connection by name.

```sql
SELECT
name,
alloydb,
cloudSql,
errors,
state
FROM google.dlp.connections
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_connections_list">

Lists Connections in a parent. Use SearchConnections to see all connections within an organization.

```sql
SELECT
name,
alloydb,
cloudSql,
errors,
state
FROM google.dlp.connections
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_connections_list">

Lists Connections in a parent. Use SearchConnections to see all connections within an organization.

```sql
SELECT
name,
alloydb,
cloudSql,
errors,
state
FROM google.dlp.connections
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_connections_create"
    values={[
        { label: 'organizations_locations_connections_create', value: 'organizations_locations_connections_create' },
        { label: 'projects_locations_connections_create', value: 'projects_locations_connections_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_connections_create">

Create a Connection to an external data source.

```sql
INSERT INTO google.dlp.connections (
data__connection,
organizations_id,
locations_id
)
SELECT 
'{{ connection }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
alloydb,
cloudSql,
errors,
state
;
```
</TabItem>
<TabItem value="projects_locations_connections_create">

Create a Connection to an external data source.

```sql
INSERT INTO google.dlp.connections (
data__connection,
locations_id,
projectsId
)
SELECT 
'{{ connection }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
alloydb,
cloudSql,
errors,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: connections
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the connections resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the connections resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the connections resource.
    - name: connection
      description: |
        Required. The connection resource.
      value:
        alloydb:
          alloydbIam: "{{ alloydbIam }}"
          clusterName: "{{ clusterName }}"
          preferredInstance: "{{ preferredInstance }}"
          usernamePassword:
            passwordSecretVersionName: "{{ passwordSecretVersionName }}"
            username: "{{ username }}"
        cloudSql:
          cloudSqlIam: "{{ cloudSqlIam }}"
          connectionName: "{{ connectionName }}"
          databaseEngine: "{{ databaseEngine }}"
          maxConnections: {{ maxConnections }}
          usernamePassword:
            passwordSecretVersionName: "{{ passwordSecretVersionName }}"
            username: "{{ username }}"
        errors:
          - details:
              code: {{ code }}
              details: "{{ details }}"
              message: "{{ message }}"
            extraInfo: "{{ extraInfo }}"
            timestamps: "{{ timestamps }}"
        name: "{{ name }}"
        state: "{{ state }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_connections_patch"
    values={[
        { label: 'organizations_locations_connections_patch', value: 'organizations_locations_connections_patch' },
        { label: 'projects_locations_connections_patch', value: 'projects_locations_connections_patch' }
    ]}
>
<TabItem value="organizations_locations_connections_patch">

Update a Connection.

```sql
UPDATE google.dlp.connections
SET 
data__connection = '{{ connection }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
RETURNING
name,
alloydb,
cloudSql,
errors,
state;
```
</TabItem>
<TabItem value="projects_locations_connections_patch">

Update a Connection.

```sql
UPDATE google.dlp.connections
SET 
data__connection = '{{ connection }}',
data__updateMask = '{{ updateMask }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
alloydb,
cloudSql,
errors,
state;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_connections_delete"
    values={[
        { label: 'organizations_locations_connections_delete', value: 'organizations_locations_connections_delete' },
        { label: 'projects_locations_connections_delete', value: 'projects_locations_connections_delete' }
    ]}
>
<TabItem value="organizations_locations_connections_delete">

Delete a Connection.

```sql
DELETE FROM google.dlp.connections
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_connections_delete">

Delete a Connection.

```sql
DELETE FROM google.dlp.connections
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="organizations_locations_connections_search"
    values={[
        { label: 'organizations_locations_connections_search', value: 'organizations_locations_connections_search' },
        { label: 'projects_locations_connections_search', value: 'projects_locations_connections_search' }
    ]}
>
<TabItem value="organizations_locations_connections_search">

Searches for Connections in a parent.

```sql
EXEC google.dlp.connections.organizations_locations_connections_search 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="projects_locations_connections_search">

Searches for Connections in a parent.

```sql
EXEC google.dlp.connections.projects_locations_connections_search 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
</Tabs>
