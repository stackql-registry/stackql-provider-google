--- 
title: repositories
hide_title: false
hide_table_of_contents: false
keywords:
  - repositories
  - cloudbuild
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>repositories</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="repositories" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudbuild.repositories" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_connections_repositories_get"
    values={[
        { label: 'projects_locations_connections_repositories_get', value: 'projects_locations_connections_repositories_get' },
        { label: 'projects_locations_connections_repositories_list', value: 'projects_locations_connections_repositories_list' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_get">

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
    <td>Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Server assigned timestamp for when the connection was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="remoteUri" /></td>
    <td><code>string</code></td>
    <td>Required. Git Clone HTTPS URI.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Server assigned timestamp for when the connection was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="webhookId" /></td>
    <td><code>string</code></td>
    <td>Output only. External ID of the webhook created for the repository.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_connections_repositories_list">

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
    <td>Immutable. Resource name of the repository, in the format `projects/*/locations/*/connections/*/repositories/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows clients to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Server assigned timestamp for when the connection was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="remoteUri" /></td>
    <td><code>string</code></td>
    <td>Required. Git Clone HTTPS URI.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Server assigned timestamp for when the connection was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="webhookId" /></td>
    <td><code>string</code></td>
    <td>Output only. External ID of the webhook created for the repository.</td>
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
    <td><a href="#projects_locations_connections_repositories_get"><CopyableCode code="projects_locations_connections_repositories_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single repository.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_list"><CopyableCode code="projects_locations_connections_repositories_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists Repositories in a given connection.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_batch_create"><CopyableCode code="projects_locations_connections_repositories_batch_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates multiple repositories inside a connection.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_create"><CopyableCode code="projects_locations_connections_repositories_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-repository_id"><code>repository_id</code></a></td>
    <td>Creates a Repository.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_delete"><CopyableCode code="projects_locations_connections_repositories_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-connections_id"><code>connections_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single repository.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_access_read_token"><CopyableCode code="projects_locations_connections_repositories_access_read_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetches read token of a given repository.</td>
</tr>
<tr>
    <td><a href="#projects_locations_connections_repositories_access_read_write_token"><CopyableCode code="projects_locations_connections_repositories_access_read_write_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-connectionsId"><code>connectionsId</code></a>, <a href="#parameter-repositoriesId"><code>repositoriesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetches read/write token of a given repository.</td>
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
<tr id="parameter-connectionsId">
    <td><CopyableCode code="connectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-repositoriesId">
    <td><CopyableCode code="repositoriesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-repository_id">
    <td><CopyableCode code="repository_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoryId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_connections_repositories_get"
    values={[
        { label: 'projects_locations_connections_repositories_get', value: 'projects_locations_connections_repositories_get' },
        { label: 'projects_locations_connections_repositories_list', value: 'projects_locations_connections_repositories_list' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_get">

Gets details of a single repository.

```sql
SELECT
name,
annotations,
createTime,
etag,
remoteUri,
updateTime,
webhookId
FROM google.cloudbuild.repositories
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_connections_repositories_list">

Lists Repositories in a given connection.

```sql
SELECT
name,
annotations,
createTime,
etag,
remoteUri,
updateTime,
webhookId
FROM google.cloudbuild.repositories
WHERE locations_id = '{{ locations_id }}' -- required
AND connections_id = '{{ connections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_connections_repositories_batch_create"
    values={[
        { label: 'projects_locations_connections_repositories_batch_create', value: 'projects_locations_connections_repositories_batch_create' },
        { label: 'projects_locations_connections_repositories_create', value: 'projects_locations_connections_repositories_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_batch_create">

Creates multiple repositories inside a connection.

```sql
INSERT INTO google.cloudbuild.repositories (
data__requests,
locations_id,
connections_id,
projectsId
)
SELECT 
'{{ requests }}',
'{{ locations_id }}',
'{{ connections_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_connections_repositories_create">

Creates a Repository.

```sql
INSERT INTO google.cloudbuild.repositories (
data__annotations,
data__etag,
data__name,
data__remoteUri,
locations_id,
connections_id,
projectsId,
repository_id
)
SELECT 
'{{ annotations }}',
'{{ etag }}',
'{{ name }}',
'{{ remoteUri }}',
'{{ locations_id }}',
'{{ connections_id }}',
'{{ projectsId }}',
'{{ repository_id }}'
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
- name: repositories
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the repositories resource.
    - name: connections_id
      value: "{{ connections_id }}"
      description: Required parameter for the repositories resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the repositories resource.
    - name: requests
      description: |
        Required. The request messages specifying the repositories to create.
      value:
        - parent: "{{ parent }}"
          repository:
            annotations: "{{ annotations }}"
            createTime: "{{ createTime }}"
            etag: "{{ etag }}"
            name: "{{ name }}"
            remoteUri: "{{ remoteUri }}"
            updateTime: "{{ updateTime }}"
            webhookId: "{{ webhookId }}"
          repositoryId: "{{ repositoryId }}"
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Allows clients to store small amounts of arbitrary data.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Resource name of the repository, in the format \`projects/*/locations/*/connections/*/repositories/*\`.
    - name: remoteUri
      value: "{{ remoteUri }}"
      description: |
        Required. Git Clone HTTPS URI.
    - name: repository_id
      value: "{{ repository_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_connections_repositories_delete"
    values={[
        { label: 'projects_locations_connections_repositories_delete', value: 'projects_locations_connections_repositories_delete' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_delete">

Deletes a single repository.

```sql
DELETE FROM google.cloudbuild.repositories
WHERE locations_id = '{{ locations_id }}' --required
AND connections_id = '{{ connections_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_connections_repositories_access_read_token"
    values={[
        { label: 'projects_locations_connections_repositories_access_read_token', value: 'projects_locations_connections_repositories_access_read_token' },
        { label: 'projects_locations_connections_repositories_access_read_write_token', value: 'projects_locations_connections_repositories_access_read_write_token' }
    ]}
>
<TabItem value="projects_locations_connections_repositories_access_read_token">

Fetches read token of a given repository.

```sql
EXEC google.cloudbuild.repositories.projects_locations_connections_repositories_access_read_token 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_connections_repositories_access_read_write_token">

Fetches read/write token of a given repository.

```sql
EXEC google.cloudbuild.repositories.projects_locations_connections_repositories_access_read_write_token 
@locationsId='{{ locationsId }}' --required, 
@connectionsId='{{ connectionsId }}' --required, 
@repositoriesId='{{ repositoriesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
