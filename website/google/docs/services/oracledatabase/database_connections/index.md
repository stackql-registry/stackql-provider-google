--- 
title: database_connections
hide_title: false
hide_table_of_contents: false
keywords:
  - database_connections
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the database_connections resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>database_connections</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="database_connections" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.database_connections" /></td></tr>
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
    <td>Identifier. The resource name of the DatabaseConnection. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/databaseConnections/&#123;database_connection&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="connectionString" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Oracle Easy Connect or TNS connection string. Example: "your-db-host.example.com:1521/YOUR_SERVICE_NAME"</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User-friendly display name for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional: Labels as key-value pairs to organize the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information about the current state of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. For Oracle Database@Google cloud resources. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odbNetwork&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="passwordSecretVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the GCP Secret Manager secret version containing the password for the specified username. Format: projects/&#123;project&#125;/secrets/&#123;secret_id&#125;/versions/&#123;version_id&#125; The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the connection. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="username" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The default database username to use for connections.</td>
</tr>
<tr>
    <td><CopyableCode code="walletSecretVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional: The resource name of the GCP Secret Manager secret version containing base64 encoded content of the Oracle Wallet ZIP file required for mTLS/TLS connections. Format: projects/&#123;project&#125;/secrets/&#123;secret_id&#125;/versions/&#123;version_id&#125; The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.</td>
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
    <td>Identifier. The resource name of the DatabaseConnection. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/databaseConnections/&#123;database_connection&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="connectionString" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Oracle Easy Connect or TNS connection string. Example: "your-db-host.example.com:1521/YOUR_SERVICE_NAME"</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The create time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User-friendly display name for the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional: Labels as key-value pairs to organize the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleDetails" /></td>
    <td><code>string</code></td>
    <td>Output only. Additional information about the current state of the connection.</td>
</tr>
<tr>
    <td><CopyableCode code="odbNetwork" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. For Oracle Database@Google cloud resources. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/odbNetworks/&#123;odbNetwork&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="passwordSecretVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the GCP Secret Manager secret version containing the password for the specified username. Format: projects/&#123;project&#125;/secrets/&#123;secret_id&#125;/versions/&#123;version_id&#125; The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the connection. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update time of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="username" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The default database username to use for connections.</td>
</tr>
<tr>
    <td><CopyableCode code="walletSecretVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional: The resource name of the GCP Secret Manager secret version containing base64 encoded content of the Oracle Wallet ZIP file required for mTLS/TLS connections. Format: projects/&#123;project&#125;/secrets/&#123;secret_id&#125;/versions/&#123;version_id&#125; The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-database_connections_id"><code>database_connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single DatabaseConnection.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DatabaseConnections in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-database_connection_id"><code>database_connection_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new DatabaseConnection in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-database_connections_id"><code>database_connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single DatabaseConnection.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-database_connections_id"><code>database_connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single DatabaseConnection.</td>
</tr>
<tr>
    <td><a href="#execute_sql"><CopyableCode code="execute_sql" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-databaseConnectionsId"><code>databaseConnectionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Executes a SQL statement on a DatabaseConnection.</td>
</tr>
<tr>
    <td><a href="#test"><CopyableCode code="test" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-databaseConnectionsId"><code>databaseConnectionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Tests connectivity of a DatabaseConnection.</td>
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
<tr id="parameter-databaseConnectionsId">
    <td><CopyableCode code="databaseConnectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-database_connections_id">
    <td><CopyableCode code="database_connections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databaseConnectionsId)</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-database_connection_id">
    <td><CopyableCode code="database_connection_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databaseConnectionId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single DatabaseConnection.

```sql
SELECT
name,
connectionString,
createTime,
displayName,
labels,
lifecycleDetails,
odbNetwork,
passwordSecretVersion,
state,
updateTime,
username,
walletSecretVersion
FROM google.oracledatabase.database_connections
WHERE locations_id = '{{ locations_id }}' -- required
AND database_connections_id = '{{ database_connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists DatabaseConnections in a given project and location.

```sql
SELECT
name,
connectionString,
createTime,
displayName,
labels,
lifecycleDetails,
odbNetwork,
passwordSecretVersion,
state,
updateTime,
username,
walletSecretVersion
FROM google.oracledatabase.database_connections
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Creates a new DatabaseConnection in a given project and location.

```sql
INSERT INTO google.oracledatabase.database_connections (
data__connectionString,
data__displayName,
data__labels,
data__name,
data__odbNetwork,
data__passwordSecretVersion,
data__username,
data__walletSecretVersion,
locations_id,
projectsId,
database_connection_id,
request_id
)
SELECT 
'{{ connectionString }}',
'{{ displayName }}',
'{{ labels }}',
'{{ name }}',
'{{ odbNetwork }}',
'{{ passwordSecretVersion }}',
'{{ username }}',
'{{ walletSecretVersion }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ database_connection_id }}',
'{{ request_id }}'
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
- name: database_connections
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the database_connections resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the database_connections resource.
    - name: connectionString
      value: "{{ connectionString }}"
      description: |
        Required. Immutable. Oracle Easy Connect or TNS connection string. Example: "your-db-host.example.com:1521/YOUR_SERVICE_NAME"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Immutable. User-friendly display name for the connection.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Optional: Labels as key-value pairs to organize the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the DatabaseConnection. Format: projects/{project}/locations/{location}/databaseConnections/{database_connection}
    - name: odbNetwork
      value: "{{ odbNetwork }}"
      description: |
        Optional. Immutable. For Oracle Database@Google cloud resources. Format: projects/{project}/locations/{location}/odbNetworks/{odbNetwork}
    - name: passwordSecretVersion
      value: "{{ passwordSecretVersion }}"
      description: |
        Optional. The resource name of the GCP Secret Manager secret version containing the password for the specified username. Format: projects/{project}/secrets/{secret_id}/versions/{version_id} The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.
    - name: username
      value: "{{ username }}"
      description: |
        Optional. Immutable. The default database username to use for connections.
    - name: walletSecretVersion
      value: "{{ walletSecretVersion }}"
      description: |
        Optional. Optional: The resource name of the GCP Secret Manager secret version containing base64 encoded content of the Oracle Wallet ZIP file required for mTLS/TLS connections. Format: projects/{project}/secrets/{secret_id}/versions/{version_id} The service's Per-Product Per-Project Service Account (P4SA) must have the 'secretmanager.secretAccessor' permission on this secret.
    - name: database_connection_id
      value: "{{ database_connection_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the parameters of a single DatabaseConnection.

```sql
UPDATE google.oracledatabase.database_connections
SET 
data__connectionString = '{{ connectionString }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__odbNetwork = '{{ odbNetwork }}',
data__passwordSecretVersion = '{{ passwordSecretVersion }}',
data__username = '{{ username }}',
data__walletSecretVersion = '{{ walletSecretVersion }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND database_connections_id = '{{ database_connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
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

Deletes a single DatabaseConnection.

```sql
DELETE FROM google.oracledatabase.database_connections
WHERE locations_id = '{{ locations_id }}' --required
AND database_connections_id = '{{ database_connections_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="execute_sql"
    values={[
        { label: 'execute_sql', value: 'execute_sql' },
        { label: 'test', value: 'test' }
    ]}
>
<TabItem value="execute_sql">

Executes a SQL statement on a DatabaseConnection.

```sql
EXEC google.oracledatabase.database_connections.execute_sql 
@locationsId='{{ locationsId }}' --required, 
@databaseConnectionsId='{{ databaseConnectionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"params": "{{ params }}", 
"sqlStatement": "{{ sqlStatement }}"
}'
;
```
</TabItem>
<TabItem value="test">

Tests connectivity of a DatabaseConnection.

```sql
EXEC google.oracledatabase.database_connections.test 
@locationsId='{{ locationsId }}' --required, 
@databaseConnectionsId='{{ databaseConnectionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
