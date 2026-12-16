--- 
title: conversion_workspaces
hide_title: false
hide_table_of_contents: false
keywords:
  - conversion_workspaces
  - datamigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the conversion_workspaces resource in the google datamigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>conversion_workspaces</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="conversion_workspaces" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datamigration.conversion_workspaces" /></td></tr>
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
    <td>Full name of the workspace resource, in the form of: projects/&#123;project&#125;/locations/&#123;location&#125;/conversionWorkspaces/&#123;conversion_workspace&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>object</code></td>
    <td>Required. The destination engine details. (id: DatabaseEngineInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="destinationProvider" /></td>
    <td><code>string</code></td>
    <td>Optional. The provider for the destination database. (DATABASE_PROVIDER_UNSPECIFIED, CLOUDSQL, RDS, AURORA, ALLOYDB, AZURE_DATABASE)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name for the workspace.</td>
</tr>
<tr>
    <td><CopyableCode code="globalSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. A generic list of settings for the workspace. The settings are database pair dependant and can indicate default behavior for the mapping rules engine or turn on or off specific features. Such examples can be: convert_foreign_key_to_interleave=true, skip_triggers=false, ignore_non_table_synonyms=true</td>
</tr>
<tr>
    <td><CopyableCode code="hasUncommittedChanges" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the workspace has uncommitted changes (changes which were made after the workspace was committed).</td>
</tr>
<tr>
    <td><CopyableCode code="latestApplyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. The timestamp when the workspace was last applied.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCommitId" /></td>
    <td><code>string</code></td>
    <td>Output only. The latest commit ID.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCommitTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace was committed.</td>
</tr>
<tr>
    <td><CopyableCode code="latestConvertTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. The timestamp when the workspace was last converted.</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td>Required. The source engine details. (id: DatabaseEngineInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceProvider" /></td>
    <td><code>string</code></td>
    <td>Optional. The provider for the source database. (DATABASE_PROVIDER_UNSPECIFIED, CLOUDSQL, RDS, AURORA, ALLOYDB, AZURE_DATABASE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace resource was last updated.</td>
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
    <td>Full name of the workspace resource, in the form of: projects/&#123;project&#125;/locations/&#123;location&#125;/conversionWorkspaces/&#123;conversion_workspace&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>object</code></td>
    <td>Required. The destination engine details. (id: DatabaseEngineInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="destinationProvider" /></td>
    <td><code>string</code></td>
    <td>Optional. The provider for the destination database. (DATABASE_PROVIDER_UNSPECIFIED, CLOUDSQL, RDS, AURORA, ALLOYDB, AZURE_DATABASE)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name for the workspace.</td>
</tr>
<tr>
    <td><CopyableCode code="globalSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. A generic list of settings for the workspace. The settings are database pair dependant and can indicate default behavior for the mapping rules engine or turn on or off specific features. Such examples can be: convert_foreign_key_to_interleave=true, skip_triggers=false, ignore_non_table_synonyms=true</td>
</tr>
<tr>
    <td><CopyableCode code="hasUncommittedChanges" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the workspace has uncommitted changes (changes which were made after the workspace was committed).</td>
</tr>
<tr>
    <td><CopyableCode code="latestApplyTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. The timestamp when the workspace was last applied.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCommitId" /></td>
    <td><code>string</code></td>
    <td>Output only. The latest commit ID.</td>
</tr>
<tr>
    <td><CopyableCode code="latestCommitTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace was committed.</td>
</tr>
<tr>
    <td><CopyableCode code="latestConvertTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. Output only. The timestamp when the workspace was last converted.</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td>Required. The source engine details. (id: DatabaseEngineInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceProvider" /></td>
    <td><code>string</code></td>
    <td>Optional. The provider for the source database. (DATABASE_PROVIDER_UNSPECIFIED, CLOUDSQL, RDS, AURORA, ALLOYDB, AZURE_DATABASE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the workspace resource was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversion_workspaces_id"><code>conversion_workspaces_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single conversion workspace.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists conversion workspaces in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-conversion_workspace_id"><code>conversion_workspace_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new conversion workspace in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversion_workspaces_id"><code>conversion_workspaces_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single conversion workspace.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversion_workspaces_id"><code>conversion_workspaces_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single conversion workspace.</td>
</tr>
<tr>
    <td><a href="#apply"><CopyableCode code="apply" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Applies draft tree onto a specific destination database.</td>
</tr>
<tr>
    <td><a href="#commit"><CopyableCode code="commit" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Marks all the data in the conversion workspace as committed.</td>
</tr>
<tr>
    <td><a href="#convert"><CopyableCode code="convert" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a draft tree schema for the destination database.</td>
</tr>
<tr>
    <td><a href="#describe_conversion_workspace_revisions"><CopyableCode code="describe_conversion_workspace_revisions" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-commitId"><code>commitId</code></a></td>
    <td>Retrieves a list of committed revisions of a specific conversion workspace.</td>
</tr>
<tr>
    <td><a href="#describe_database_entities"><CopyableCode code="describe_database_entities" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-commitId"><code>commitId</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-tree"><code>tree</code></a>, <a href="#parameter-uncommitted"><code>uncommitted</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Describes the database entities tree for a specific conversion workspace and a specific tree type. Database entities are not resources like conversion workspaces or mapping rules, and they can't be created, updated or deleted. Instead, they are simple data objects describing the structure of the client database.</td>
</tr>
<tr>
    <td><a href="#rollback"><CopyableCode code="rollback" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Rolls back a conversion workspace to the last committed snapshot.</td>
</tr>
<tr>
    <td><a href="#search_background_jobs"><CopyableCode code="search_background_jobs" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-completedUntilTime"><code>completedUntilTime</code></a>, <a href="#parameter-maxSize"><code>maxSize</code></a>, <a href="#parameter-returnMostRecentPerJobType"><code>returnMostRecentPerJobType</code></a></td>
    <td>Searches/lists the background jobs for a specific conversion workspace. The background jobs are not resources like conversion workspaces or mapping rules, and they can't be created, updated or deleted. Instead, they are a way to expose the data plane jobs log.</td>
</tr>
<tr>
    <td><a href="#seed"><CopyableCode code="seed" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports a snapshot of the source database into the conversion workspace.</td>
</tr>
<tr>
    <td><a href="#set_draft_entity_ddl"><CopyableCode code="set_draft_entity_ddl" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversionWorkspacesId"><code>conversionWorkspacesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the draft DDL of an entity.</td>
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
<tr id="parameter-conversionWorkspacesId">
    <td><CopyableCode code="conversionWorkspacesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-conversion_workspaces_id">
    <td><CopyableCode code="conversion_workspaces_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversionWorkspacesId)</td>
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
<tr id="parameter-commitId">
    <td><CopyableCode code="commitId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-completedUntilTime">
    <td><CopyableCode code="completedUntilTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td></td>
</tr>
<tr id="parameter-conversion_workspace_id">
    <td><CopyableCode code="conversion_workspace_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversionWorkspaceId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-maxSize">
    <td><CopyableCode code="maxSize" /></td>
    <td><code>integer (int32)</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-returnMostRecentPerJobType">
    <td><CopyableCode code="returnMostRecentPerJobType" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-tree">
    <td><CopyableCode code="tree" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-uncommitted">
    <td><CopyableCode code="uncommitted" /></td>
    <td><code>boolean</code></td>
    <td></td>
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

Gets details of a single conversion workspace.

```sql
SELECT
name,
createTime,
destination,
destinationProvider,
displayName,
globalSettings,
hasUncommittedChanges,
latestApplyTime,
latestCommitId,
latestCommitTime,
latestConvertTime,
source,
sourceProvider,
updateTime
FROM google.datamigration.conversion_workspaces
WHERE locations_id = '{{ locations_id }}' -- required
AND conversion_workspaces_id = '{{ conversion_workspaces_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists conversion workspaces in a given project and location.

```sql
SELECT
name,
createTime,
destination,
destinationProvider,
displayName,
globalSettings,
hasUncommittedChanges,
latestApplyTime,
latestCommitId,
latestCommitTime,
latestConvertTime,
source,
sourceProvider,
updateTime
FROM google.datamigration.conversion_workspaces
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new conversion workspace in a given project and location.

```sql
INSERT INTO google.datamigration.conversion_workspaces (
data__destination,
data__destinationProvider,
data__displayName,
data__globalSettings,
data__name,
data__source,
data__sourceProvider,
locations_id,
projectsId,
conversion_workspace_id,
request_id
)
SELECT 
'{{ destination }}',
'{{ destinationProvider }}',
'{{ displayName }}',
'{{ globalSettings }}',
'{{ name }}',
'{{ source }}',
'{{ sourceProvider }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ conversion_workspace_id }}',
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
- name: conversion_workspaces
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the conversion_workspaces resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the conversion_workspaces resource.
    - name: destination
      description: |
        Required. The destination engine details.
      value:
        engine: "{{ engine }}"
        version: "{{ version }}"
    - name: destinationProvider
      value: "{{ destinationProvider }}"
      description: |
        Optional. The provider for the destination database.
      valid_values: ['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS', 'AURORA', 'ALLOYDB', 'AZURE_DATABASE']
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The display name for the workspace.
    - name: globalSettings
      value: "{{ globalSettings }}"
      description: |
        Optional. A generic list of settings for the workspace. The settings are database pair dependant and can indicate default behavior for the mapping rules engine or turn on or off specific features. Such examples can be: convert_foreign_key_to_interleave=true, skip_triggers=false, ignore_non_table_synonyms=true
    - name: name
      value: "{{ name }}"
      description: |
        Full name of the workspace resource, in the form of: projects/{project}/locations/{location}/conversionWorkspaces/{conversion_workspace}.
    - name: source
      description: |
        Required. The source engine details.
      value:
        engine: "{{ engine }}"
        version: "{{ version }}"
    - name: sourceProvider
      value: "{{ sourceProvider }}"
      description: |
        Optional. The provider for the source database.
      valid_values: ['DATABASE_PROVIDER_UNSPECIFIED', 'CLOUDSQL', 'RDS', 'AURORA', 'ALLOYDB', 'AZURE_DATABASE']
    - name: conversion_workspace_id
      value: "{{ conversion_workspace_id }}"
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

Updates the parameters of a single conversion workspace.

```sql
UPDATE google.datamigration.conversion_workspaces
SET 
data__destination = '{{ destination }}',
data__destinationProvider = '{{ destinationProvider }}',
data__displayName = '{{ displayName }}',
data__globalSettings = '{{ globalSettings }}',
data__name = '{{ name }}',
data__source = '{{ source }}',
data__sourceProvider = '{{ sourceProvider }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND conversion_workspaces_id = '{{ conversion_workspaces_id }}' --required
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

Deletes a single conversion workspace.

```sql
DELETE FROM google.datamigration.conversion_workspaces
WHERE locations_id = '{{ locations_id }}' --required
AND conversion_workspaces_id = '{{ conversion_workspaces_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="apply"
    values={[
        { label: 'apply', value: 'apply' },
        { label: 'commit', value: 'commit' },
        { label: 'convert', value: 'convert' },
        { label: 'describe_conversion_workspace_revisions', value: 'describe_conversion_workspace_revisions' },
        { label: 'describe_database_entities', value: 'describe_database_entities' },
        { label: 'rollback', value: 'rollback' },
        { label: 'search_background_jobs', value: 'search_background_jobs' },
        { label: 'seed', value: 'seed' },
        { label: 'set_draft_entity_ddl', value: 'set_draft_entity_ddl' }
    ]}
>
<TabItem value="apply">

Applies draft tree onto a specific destination database.

```sql
EXEC google.datamigration.conversion_workspaces.apply 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoCommit": {{ autoCommit }}, 
"connectionProfile": "{{ connectionProfile }}", 
"dryRun": {{ dryRun }}, 
"filter": "{{ filter }}"
}'
;
```
</TabItem>
<TabItem value="commit">

Marks all the data in the conversion workspace as committed.

```sql
EXEC google.datamigration.conversion_workspaces.commit 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"commitName": "{{ commitName }}"
}'
;
```
</TabItem>
<TabItem value="convert">

Creates a draft tree schema for the destination database.

```sql
EXEC google.datamigration.conversion_workspaces.convert 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoCommit": {{ autoCommit }}, 
"convertFullPath": {{ convertFullPath }}, 
"filter": "{{ filter }}"
}'
;
```
</TabItem>
<TabItem value="describe_conversion_workspace_revisions">

Retrieves a list of committed revisions of a specific conversion workspace.

```sql
EXEC google.datamigration.conversion_workspaces.describe_conversion_workspace_revisions 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@commitId='{{ commitId }}'
;
```
</TabItem>
<TabItem value="describe_database_entities">

Describes the database entities tree for a specific conversion workspace and a specific tree type. Database entities are not resources like conversion workspaces or mapping rules, and they can't be created, updated or deleted. Instead, they are simple data objects describing the structure of the client database.

```sql
EXEC google.datamigration.conversion_workspaces.describe_database_entities 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@commitId='{{ commitId }}', 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@tree='{{ tree }}', 
@uncommitted={{ uncommitted }}, 
@view='{{ view }}'
;
```
</TabItem>
<TabItem value="rollback">

Rolls back a conversion workspace to the last committed snapshot.

```sql
EXEC google.datamigration.conversion_workspaces.rollback 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="search_background_jobs">

Searches/lists the background jobs for a specific conversion workspace. The background jobs are not resources like conversion workspaces or mapping rules, and they can't be created, updated or deleted. Instead, they are a way to expose the data plane jobs log.

```sql
EXEC google.datamigration.conversion_workspaces.search_background_jobs 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@completedUntilTime='{{ completedUntilTime }}', 
@maxSize='{{ maxSize }}', 
@returnMostRecentPerJobType={{ returnMostRecentPerJobType }}
;
```
</TabItem>
<TabItem value="seed">

Imports a snapshot of the source database into the conversion workspace.

```sql
EXEC google.datamigration.conversion_workspaces.seed 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoCommit": {{ autoCommit }}, 
"destinationConnectionProfile": "{{ destinationConnectionProfile }}", 
"gcsSource": "{{ gcsSource }}", 
"sourceConnectionProfile": "{{ sourceConnectionProfile }}"
}'
;
```
</TabItem>
<TabItem value="set_draft_entity_ddl">

Updates the draft DDL of an entity.

```sql
EXEC google.datamigration.conversion_workspaces.set_draft_entity_ddl 
@locationsId='{{ locationsId }}' --required, 
@conversionWorkspacesId='{{ conversionWorkspacesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"basedOnDdlKind": "{{ basedOnDdlKind }}", 
"ddl": "{{ ddl }}", 
"ddlKind": "{{ ddlKind }}", 
"entityName": "{{ entityName }}", 
"entityType": "{{ entityType }}", 
"explanation": "{{ explanation }}"
}'
;
```
</TabItem>
</Tabs>
