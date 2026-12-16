--- 
title: config
hide_title: false
hide_table_of_contents: false
keywords:
  - config
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the config resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_config_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_config_get', value: 'projects_locations_schema_registries_contexts_config_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_config_get">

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
    <td><CopyableCode code="alias" /></td>
    <td><code>string</code></td>
    <td>Optional. The subject to which this subject is an alias of. Only applicable for subject config.</td>
</tr>
<tr>
    <td><CopyableCode code="compatibility" /></td>
    <td><code>string</code></td>
    <td>Required. The compatibility type of the schema. The default value is BACKWARD. If unset in a SchemaSubject-level SchemaConfig, defaults to the global value. If unset in a SchemaRegistry-level SchemaConfig, reverts to the default value. (NONE, BACKWARD, BACKWARD_TRANSITIVE, FORWARD, FORWARD_TRANSITIVE, FULL, FULL_TRANSITIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="normalize" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, the schema will be normalized before being stored or looked up. The default is false. If unset in a SchemaSubject-level SchemaConfig, the global value will be used. If unset in a SchemaRegistry-level SchemaConfig, reverts to the default value.</td>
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
    <td><CopyableCode code="alias" /></td>
    <td><code>string</code></td>
    <td>Optional. The subject to which this subject is an alias of. Only applicable for subject config.</td>
</tr>
<tr>
    <td><CopyableCode code="compatibility" /></td>
    <td><code>string</code></td>
    <td>Required. The compatibility type of the schema. The default value is BACKWARD. If unset in a SchemaSubject-level SchemaConfig, defaults to the global value. If unset in a SchemaRegistry-level SchemaConfig, reverts to the default value. (NONE, BACKWARD, BACKWARD_TRANSITIVE, FORWARD, FORWARD_TRANSITIVE, FULL, FULL_TRANSITIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="normalize" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, the schema will be normalized before being stored or looked up. The default is false. If unset in a SchemaSubject-level SchemaConfig, the global value will be used. If unset in a SchemaRegistry-level SchemaConfig, reverts to the default value.</td>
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
    <td><a href="#projects_locations_schema_registries_contexts_config_get"><CopyableCode code="projects_locations_schema_registries_contexts_config_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-default_to_global"><code>default_to_global</code></a></td>
    <td>Get schema config at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-default_to_global"><code>default_to_global</code></a></td>
    <td>Get schema config at global level or for a subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_config_update"><CopyableCode code="projects_locations_schema_registries_contexts_config_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update config at global level or for a subject. Creates a SchemaSubject-level SchemaConfig if it does not exist.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update config at global level or for a subject. Creates a SchemaSubject-level SchemaConfig if it does not exist.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_config_delete"><CopyableCode code="projects_locations_schema_registries_contexts_config_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete schema config for a subject.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-config_id"><code>config_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete schema config for a subject.</td>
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
<tr id="parameter-config_id">
    <td><CopyableCode code="config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configId)</td>
</tr>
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
<tr id="parameter-default_to_global">
    <td><CopyableCode code="default_to_global" /></td>
    <td><code>boolean</code></td>
    <td> (wire: defaultToGlobal)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_config_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_config_get', value: 'projects_locations_schema_registries_contexts_config_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_config_get">

Get schema config at global level or for a subject.

```sql
SELECT
alias,
compatibility,
normalize
FROM google.managedkafka.config
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND config_id = '{{ config_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND default_to_global = '{{ default_to_global }}'
;
```
</TabItem>
<TabItem value="get">

Get schema config at global level or for a subject.

```sql
SELECT
alias,
compatibility,
normalize
FROM google.managedkafka.config
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND config_id = '{{ config_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND default_to_global = '{{ default_to_global }}'
;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_config_update"
    values={[
        { label: 'projects_locations_schema_registries_contexts_config_update', value: 'projects_locations_schema_registries_contexts_config_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_config_update">

Update config at global level or for a subject. Creates a SchemaSubject-level SchemaConfig if it does not exist.

```sql
REPLACE google.managedkafka.config
SET 
data__compatibility = '{{ compatibility }}',
data__normalize = {{ normalize }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND config_id = '{{ config_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
alias,
compatibility,
normalize;
```
</TabItem>
<TabItem value="update">

Update config at global level or for a subject. Creates a SchemaSubject-level SchemaConfig if it does not exist.

```sql
REPLACE google.managedkafka.config
SET 
data__compatibility = '{{ compatibility }}',
data__normalize = {{ normalize }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND config_id = '{{ config_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
alias,
compatibility,
normalize;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_config_delete"
    values={[
        { label: 'projects_locations_schema_registries_contexts_config_delete', value: 'projects_locations_schema_registries_contexts_config_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_config_delete">

Delete schema config for a subject.

```sql
DELETE FROM google.managedkafka.config
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND config_id = '{{ config_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete">

Delete schema config for a subject.

```sql
DELETE FROM google.managedkafka.config
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND config_id = '{{ config_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
