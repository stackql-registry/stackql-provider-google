--- 
title: versions_schema
hide_title: false
hide_table_of_contents: false
keywords:
  - versions_schema
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions_schema resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions_schema</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions_schema" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.versions_schema" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_get_schema"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_get_schema', value: 'projects_locations_schema_registries_contexts_subjects_versions_get_schema' },
        { label: 'get_schema', value: 'get_schema' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_get_schema">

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
    <td><CopyableCode code="contentType" /></td>
    <td><code>string</code></td>
    <td>The HTTP Content-Type header value specifying the content type of the body.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>string (byte)</code></td>
    <td>The HTTP request/response body as raw binary.</td>
</tr>
<tr>
    <td><CopyableCode code="extensions" /></td>
    <td><code>array</code></td>
    <td>Application specific response metadata. Must be set in the first response for streaming APIs.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_schema">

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
    <td><CopyableCode code="contentType" /></td>
    <td><code>string</code></td>
    <td>The HTTP Content-Type header value specifying the content type of the body.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>string (byte)</code></td>
    <td>The HTTP request/response body as raw binary.</td>
</tr>
<tr>
    <td><CopyableCode code="extensions" /></td>
    <td><code>array</code></td>
    <td>Application specific response metadata. Must be set in the first response for streaming APIs.</td>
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
    <td><a href="#projects_locations_schema_registries_contexts_subjects_versions_get_schema"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_versions_get_schema" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get the schema string only for a version of a subject. The response will be the schema string.</td>
</tr>
<tr>
    <td><a href="#get_schema"><CopyableCode code="get_schema" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get the schema string only for a version of a subject. The response will be the schema string.</td>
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
<tr id="parameter-subjects_id">
    <td><CopyableCode code="subjects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: subjectsId)</td>
</tr>
<tr id="parameter-versions_id">
    <td><CopyableCode code="versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: versionsId)</td>
</tr>
<tr id="parameter-deleted">
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_get_schema"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_get_schema', value: 'projects_locations_schema_registries_contexts_subjects_versions_get_schema' },
        { label: 'get_schema', value: 'get_schema' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_get_schema">

Get the schema string only for a version of a subject. The response will be the schema string.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions_schema
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND subjects_id = '{{ subjects_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
;
```
</TabItem>
<TabItem value="get_schema">

Get the schema string only for a version of a subject. The response will be the schema string.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions_schema
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND subjects_id = '{{ subjects_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
;
```
</TabItem>
</Tabs>
