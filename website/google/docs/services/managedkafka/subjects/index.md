--- 
title: subjects
hide_title: false
hide_table_of_contents: false
keywords:
  - subjects
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the subjects resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>subjects</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="subjects" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.subjects" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_schemas_subjects_list"
    values={[
        { label: 'projects_locations_schema_registries_contexts_schemas_subjects_list', value: 'projects_locations_schema_registries_contexts_schemas_subjects_list' },
        { label: 'projects_locations_schema_registries_contexts_subjects_list', value: 'projects_locations_schema_registries_contexts_subjects_list' },
        { label: 'projects_locations_schema_registries_schemas_subjects_list', value: 'projects_locations_schema_registries_schemas_subjects_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_schemas_subjects_list">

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
<TabItem value="projects_locations_schema_registries_contexts_subjects_list">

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
<TabItem value="projects_locations_schema_registries_schemas_subjects_list">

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
    <td><a href="#projects_locations_schema_registries_contexts_schemas_subjects_list"><CopyableCode code="projects_locations_schema_registries_contexts_schemas_subjects_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject"><code>subject</code></a></td>
    <td>List subjects which reference a particular schema id. The response will be an array of subject names.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_list"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject_prefix"><code>subject_prefix</code></a></td>
    <td>List subjects in the schema registry. The response will be an array of subject names.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_schemas_subjects_list"><CopyableCode code="projects_locations_schema_registries_schemas_subjects_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject"><code>subject</code></a></td>
    <td>List subjects which reference a particular schema id. The response will be an array of subject names.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject_prefix"><code>subject_prefix</code></a></td>
    <td>List subjects in the schema registry. The response will be an array of subject names.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_delete"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-permanent"><code>permanent</code></a></td>
    <td>Delete a subject. The response will be an array of versions of the deleted subject.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-permanent"><code>permanent</code></a></td>
    <td>Delete a subject. The response will be an array of versions of the deleted subject.</td>
</tr>
<tr>
    <td><a href="#lookup_version"><CopyableCode code="lookup_version" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-schemaRegistriesId"><code>schemaRegistriesId</code></a>, <a href="#parameter-subjectsId"><code>subjectsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Lookup a schema under the specified subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_lookup_version"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_lookup_version" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-schemaRegistriesId"><code>schemaRegistriesId</code></a>, <a href="#parameter-contextsId"><code>contextsId</code></a>, <a href="#parameter-subjectsId"><code>subjectsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Lookup a schema under the specified subject.</td>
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
<tr id="parameter-contextsId">
    <td><CopyableCode code="contextsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-contexts_id">
    <td><CopyableCode code="contexts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: contextsId)</td>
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
<tr id="parameter-schemaRegistriesId">
    <td><CopyableCode code="schemaRegistriesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-schema_registries_id">
    <td><CopyableCode code="schema_registries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemaRegistriesId)</td>
</tr>
<tr id="parameter-schemas_id">
    <td><CopyableCode code="schemas_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemasId)</td>
</tr>
<tr id="parameter-subjectsId">
    <td><CopyableCode code="subjectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-subjects_id">
    <td><CopyableCode code="subjects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: subjectsId)</td>
</tr>
<tr id="parameter-deleted">
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-permanent">
    <td><CopyableCode code="permanent" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-subject">
    <td><CopyableCode code="subject" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-subject_prefix">
    <td><CopyableCode code="subject_prefix" /></td>
    <td><code>string</code></td>
    <td> (wire: subjectPrefix)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_schemas_subjects_list"
    values={[
        { label: 'projects_locations_schema_registries_contexts_schemas_subjects_list', value: 'projects_locations_schema_registries_contexts_schemas_subjects_list' },
        { label: 'projects_locations_schema_registries_contexts_subjects_list', value: 'projects_locations_schema_registries_contexts_subjects_list' },
        { label: 'projects_locations_schema_registries_schemas_subjects_list', value: 'projects_locations_schema_registries_schemas_subjects_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_schemas_subjects_list">

List subjects which reference a particular schema id. The response will be an array of subject names.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND schemas_id = '{{ schemas_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
AND subject = '{{ subject }}'
;
```
</TabItem>
<TabItem value="projects_locations_schema_registries_contexts_subjects_list">

List subjects in the schema registry. The response will be an array of subject names.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
AND subject_prefix = '{{ subject_prefix }}'
;
```
</TabItem>
<TabItem value="projects_locations_schema_registries_schemas_subjects_list">

List subjects which reference a particular schema id. The response will be an array of subject names.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND schemas_id = '{{ schemas_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
AND subject = '{{ subject }}'
;
```
</TabItem>
<TabItem value="list">

List subjects in the schema registry. The response will be an array of subject names.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
AND subject_prefix = '{{ subject_prefix }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_delete"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_delete', value: 'projects_locations_schema_registries_contexts_subjects_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_delete">

Delete a subject. The response will be an array of versions of the deleted subject.

```sql
DELETE FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND subjects_id = '{{ subjects_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND permanent = '{{ permanent }}'
;
```
</TabItem>
<TabItem value="delete">

Delete a subject. The response will be an array of versions of the deleted subject.

```sql
DELETE FROM google.managedkafka.subjects
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND subjects_id = '{{ subjects_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND permanent = '{{ permanent }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="lookup_version"
    values={[
        { label: 'lookup_version', value: 'lookup_version' },
        { label: 'projects_locations_schema_registries_contexts_subjects_lookup_version', value: 'projects_locations_schema_registries_contexts_subjects_lookup_version' }
    ]}
>
<TabItem value="lookup_version">

Lookup a schema under the specified subject.

```sql
EXEC google.managedkafka.subjects.lookup_version 
@locationsId='{{ locationsId }}' --required, 
@schemaRegistriesId='{{ schemaRegistriesId }}' --required, 
@subjectsId='{{ subjectsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deleted": {{ deleted }}, 
"normalize": {{ normalize }}, 
"references": "{{ references }}", 
"schema": "{{ schema }}", 
"schemaType": "{{ schemaType }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_schema_registries_contexts_subjects_lookup_version">

Lookup a schema under the specified subject.

```sql
EXEC google.managedkafka.subjects.projects_locations_schema_registries_contexts_subjects_lookup_version 
@locationsId='{{ locationsId }}' --required, 
@schemaRegistriesId='{{ schemaRegistriesId }}' --required, 
@contextsId='{{ contextsId }}' --required, 
@subjectsId='{{ subjectsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deleted": {{ deleted }}, 
"normalize": {{ normalize }}, 
"references": "{{ references }}", 
"schema": "{{ schema }}", 
"schemaType": "{{ schemaType }}"
}'
;
```
</TabItem>
</Tabs>
