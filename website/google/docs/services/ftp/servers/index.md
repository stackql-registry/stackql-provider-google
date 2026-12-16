--- 
title: servers
hide_title: false
hide_table_of_contents: false
keywords:
  - servers
  - ftp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the servers resource in the google ftp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>servers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="servers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ftp.servers" /></td></tr>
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
    <td>Identifier. name of resource</td>
</tr>
<tr>
    <td><CopyableCode code="accessType" /></td>
    <td><code>string</code></td>
    <td>Required. The access type of the Server. (ACCESS_TYPE_UNSPECIFIED, EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name of the Server</td>
</tr>
<tr>
    <td><CopyableCode code="externalConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for external access. (id: ExternalServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="googleManagedServerCredential" /></td>
    <td><code>object</code></td>
    <td>Output only. Credentials of the FTP Server. (id: ServerCredential)</td>
</tr>
<tr>
    <td><CopyableCode code="internalConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for internal access. (id: InternalServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="loggingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Cloud Logging on the Server. (id: LoggingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgent" /></td>
    <td><code>string</code></td>
    <td>Output only. Service agent used to access the customer bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the server. (STATE_UNSPECIFIED, CREATING, STARTING, ACTIVE, STOPPING, STOPPED, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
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
    <td>Identifier. name of resource</td>
</tr>
<tr>
    <td><CopyableCode code="accessType" /></td>
    <td><code>string</code></td>
    <td>Required. The access type of the Server. (ACCESS_TYPE_UNSPECIFIED, EXTERNAL, INTERNAL)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name of the Server</td>
</tr>
<tr>
    <td><CopyableCode code="externalConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for external access. (id: ExternalServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="googleManagedServerCredential" /></td>
    <td><code>object</code></td>
    <td>Output only. Credentials of the FTP Server. (id: ServerCredential)</td>
</tr>
<tr>
    <td><CopyableCode code="internalConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for internal access. (id: InternalServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="loggingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Cloud Logging on the Server. (id: LoggingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgent" /></td>
    <td><code>string</code></td>
    <td>Output only. Service agent used to access the customer bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the server. (STATE_UNSPECIFIED, CREATING, STARTING, ACTIVE, STOPPING, STOPPED, DELETING, ERROR, UPDATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single Server.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists Servers in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-server_id"><code>server_id</code></a></td>
    <td>Creates a new Server in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Server.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-servers_id"><code>servers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single Server.</td>
</tr>
<tr>
    <td><a href="#start"><CopyableCode code="start" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-serversId"><code>serversId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts a stopping/stopped Server.</td>
</tr>
<tr>
    <td><a href="#stop"><CopyableCode code="stop" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-serversId"><code>serversId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Stops an active Server.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-serversId">
    <td><CopyableCode code="serversId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-servers_id">
    <td><CopyableCode code="servers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serversId)</td>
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
<tr id="parameter-server_id">
    <td><CopyableCode code="server_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serverId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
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

Gets details of a single Server.

```sql
SELECT
name,
accessType,
createTime,
displayName,
externalConfig,
googleManagedServerCredential,
internalConfig,
labels,
loggingConfig,
satisfiesPzi,
satisfiesPzs,
serviceAgent,
state,
updateTime
FROM google.ftp.servers
WHERE locations_id = '{{ locations_id }}' -- required
AND servers_id = '{{ servers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Servers in a given project and location.

```sql
SELECT
name,
accessType,
createTime,
displayName,
externalConfig,
googleManagedServerCredential,
internalConfig,
labels,
loggingConfig,
satisfiesPzi,
satisfiesPzs,
serviceAgent,
state,
updateTime
FROM google.ftp.servers
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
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

Creates a new Server in a given project and location.

```sql
INSERT INTO google.ftp.servers (
data__accessType,
data__displayName,
data__externalConfig,
data__internalConfig,
data__labels,
data__loggingConfig,
data__name,
locations_id,
projectsId,
request_id,
server_id
)
SELECT 
'{{ accessType }}',
'{{ displayName }}',
'{{ externalConfig }}',
'{{ internalConfig }}',
'{{ labels }}',
'{{ loggingConfig }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ server_id }}'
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
- name: servers
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the servers resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the servers resource.
    - name: accessType
      value: "{{ accessType }}"
      description: |
        Required. The access type of the Server.
      valid_values: ['ACCESS_TYPE_UNSPECIFIED', 'EXTERNAL', 'INTERNAL']
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Display name of the Server
    - name: externalConfig
      description: |
        Configuration for external access.
      value:
        allowedCidrBlocks:
          - "{{ allowedCidrBlocks }}"
        ipAddress: "{{ ipAddress }}"
    - name: internalConfig
      description: |
        Configuration for internal access.
      value:
        consumerAcceptList:
          - connectionLimit: "{{ connectionLimit }}"
            project: "{{ project }}"
        consumerRejectList:
          - project: "{{ project }}"
        pscEndpoints:
          - endpoint: "{{ endpoint }}"
            network: "{{ network }}"
            status: "{{ status }}"
        serviceAttachment: "{{ serviceAttachment }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: loggingConfig
      description: |
        Optional. Configuration for Cloud Logging on the Server.
      value:
        enabled: {{ enabled }}
        verbosity: "{{ verbosity }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. name of resource
    - name: request_id
      value: "{{ request_id }}"
    - name: server_id
      value: "{{ server_id }}"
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

Updates the parameters of a single Server.

```sql
UPDATE google.ftp.servers
SET 
data__accessType = '{{ accessType }}',
data__displayName = '{{ displayName }}',
data__externalConfig = '{{ externalConfig }}',
data__internalConfig = '{{ internalConfig }}',
data__labels = '{{ labels }}',
data__loggingConfig = '{{ loggingConfig }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND servers_id = '{{ servers_id }}' --required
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

Deletes a single Server.

```sql
DELETE FROM google.ftp.servers
WHERE locations_id = '{{ locations_id }}' --required
AND servers_id = '{{ servers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="start"
    values={[
        { label: 'start', value: 'start' },
        { label: 'stop', value: 'stop' }
    ]}
>
<TabItem value="start">

Starts a stopping/stopped Server.

```sql
EXEC google.ftp.servers.start 
@locationsId='{{ locationsId }}' --required, 
@serversId='{{ serversId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="stop">

Stops an active Server.

```sql
EXEC google.ftp.servers.stop 
@locationsId='{{ locationsId }}' --required, 
@serversId='{{ serversId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
