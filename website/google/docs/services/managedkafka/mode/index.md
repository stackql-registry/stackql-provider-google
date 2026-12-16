--- 
title: mode
hide_title: false
hide_table_of_contents: false
keywords:
  - mode
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the mode resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>mode</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="mode" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.mode" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_mode_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_mode_get', value: 'projects_locations_schema_registries_contexts_mode_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_mode_get">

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
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Required. The mode type of a schema registry (READWRITE by default) or of a subject (unset by default, which means use the global schema registry setting). (NONE, READONLY, READWRITE, IMPORT)</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td>Required. The mode type of a schema registry (READWRITE by default) or of a subject (unset by default, which means use the global schema registry setting). (NONE, READONLY, READWRITE, IMPORT)</td>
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
    <td><a href="#projects_locations_schema_registries_contexts_mode_get"><CopyableCode code="projects_locations_schema_registries_contexts_mode_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get mode at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get mode at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_mode_update"><CopyableCode code="projects_locations_schema_registries_contexts_mode_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update mode at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update mode at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_mode_delete"><CopyableCode code="projects_locations_schema_registries_contexts_mode_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete schema mode for a subject.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-mode_id"><code>mode_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete schema mode for a subject.</td>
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
<tr id="parameter-contexts_id">
    <td><CopyableCode code="contexts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: contextsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-mode_id">
    <td><CopyableCode code="mode_id" /></td>
    <td><code>string</code></td>
    <td> (wire: modeId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-schema_registries_id">
    <td><CopyableCode code="schema_registries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemaRegistriesId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_mode_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_mode_get', value: 'projects_locations_schema_registries_contexts_mode_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_mode_get">

Get mode at global level or for a subject.

```sql
SELECT
mode
FROM google.managedkafka.mode
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND mode_id = '{{ mode_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Get mode at global level or for a subject.

```sql
SELECT
mode
FROM google.managedkafka.mode
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND mode_id = '{{ mode_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_mode_update"
    values={[
        { label: 'projects_locations_schema_registries_contexts_mode_update', value: 'projects_locations_schema_registries_contexts_mode_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_mode_update">

Update mode at global level or for a subject.

```sql
REPLACE google.managedkafka.mode
SET 
data__mode = '{{ mode }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND mode_id = '{{ mode_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
mode;
```
</TabItem>
<TabItem value="update">

Update mode at global level or for a subject.

```sql
REPLACE google.managedkafka.mode
SET 
data__mode = '{{ mode }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND mode_id = '{{ mode_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
mode;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_mode_delete"
    values={[
        { label: 'projects_locations_schema_registries_contexts_mode_delete', value: 'projects_locations_schema_registries_contexts_mode_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_mode_delete">

Delete schema mode for a subject.

```sql
DELETE FROM google.managedkafka.mode
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND mode_id = '{{ mode_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete">

Delete schema mode for a subject.

```sql
DELETE FROM google.managedkafka.mode
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND mode_id = '{{ mode_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
