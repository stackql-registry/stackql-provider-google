--- 
title: versions
hide_title: false
hide_table_of_contents: false
keywords:
  - versions
  - managedkafka
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions resource in the google managedkafka service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.managedkafka.versions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_get', value: 'projects_locations_schema_registries_contexts_subjects_versions_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_schema_registries_contexts_schemas_versions_list', value: 'projects_locations_schema_registries_contexts_schemas_versions_list' },
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_list', value: 'projects_locations_schema_registries_contexts_subjects_versions_list' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_schema_registries_subjects_versions_list', value: 'projects_locations_schema_registries_subjects_versions_list' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. The schema ID.</td>
</tr>
<tr>
    <td><CopyableCode code="references" /></td>
    <td><code>array</code></td>
    <td>Optional. The schema references used by the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>string</code></td>
    <td>Required. The schema payload.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaType" /></td>
    <td><code>string</code></td>
    <td>Optional. The schema type of the schema. (SCHEMA_TYPE_UNSPECIFIED, AVRO, JSON, PROTOBUF)</td>
</tr>
<tr>
    <td><CopyableCode code="subject" /></td>
    <td><code>string</code></td>
    <td>Required. The subject of the version.</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. The version ID</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. The schema ID.</td>
</tr>
<tr>
    <td><CopyableCode code="references" /></td>
    <td><code>array</code></td>
    <td>Optional. The schema references used by the schema.</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>string</code></td>
    <td>Required. The schema payload.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaType" /></td>
    <td><code>string</code></td>
    <td>Optional. The schema type of the schema. (SCHEMA_TYPE_UNSPECIFIED, AVRO, JSON, PROTOBUF)</td>
</tr>
<tr>
    <td><CopyableCode code="subject" /></td>
    <td><code>string</code></td>
    <td>Required. The subject of the version.</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. The version ID</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_schema_registries_contexts_schemas_versions_list">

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
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_list">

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
<TabItem value="projects_locations_schema_registries_subjects_versions_list">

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
    <td><a href="#projects_locations_schema_registries_contexts_subjects_versions_get"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get a versioned schema (schema with subject/version) of a subject.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get a versioned schema (schema with subject/version) of a subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_schemas_versions_list"><CopyableCode code="projects_locations_schema_registries_contexts_schemas_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject"><code>subject</code></a></td>
    <td>List the schema versions for the given schema id. The response will be an array of subject-version pairs as: [&#123;"subject":"subject1", "version":1&#125;, &#123;"subject":"subject2", "version":2&#125;].</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_versions_list"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get all versions of a subject. The response will be an array of versions of the subject.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-schemas_id"><code>schemas_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a>, <a href="#parameter-subject"><code>subject</code></a></td>
    <td>List the schema versions for the given schema id. The response will be an array of subject-version pairs as: [&#123;"subject":"subject1", "version":1&#125;, &#123;"subject":"subject2", "version":2&#125;].</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_subjects_versions_list"><CopyableCode code="projects_locations_schema_registries_subjects_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deleted"><code>deleted</code></a></td>
    <td>Get all versions of a subject. The response will be an array of versions of the subject.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_versions_create"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Register a new version under a given subject with the given schema.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Register a new version under a given subject with the given schema.</td>
</tr>
<tr>
    <td><a href="#projects_locations_schema_registries_contexts_subjects_versions_delete"><CopyableCode code="projects_locations_schema_registries_contexts_subjects_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-contexts_id"><code>contexts_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-permanent"><code>permanent</code></a></td>
    <td>Delete a version of a subject. The response will be the deleted version id.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-schema_registries_id"><code>schema_registries_id</code></a>, <a href="#parameter-subjects_id"><code>subjects_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-permanent"><code>permanent</code></a></td>
    <td>Delete a version of a subject. The response will be the deleted version id.</td>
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
<tr id="parameter-schemas_id">
    <td><CopyableCode code="schemas_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemasId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_get"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_get', value: 'projects_locations_schema_registries_contexts_subjects_versions_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_schema_registries_contexts_schemas_versions_list', value: 'projects_locations_schema_registries_contexts_schemas_versions_list' },
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_list', value: 'projects_locations_schema_registries_contexts_subjects_versions_list' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_schema_registries_subjects_versions_list', value: 'projects_locations_schema_registries_subjects_versions_list' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_get">

Get a versioned schema (schema with subject/version) of a subject.

```sql
SELECT
id,
references,
schema,
schemaType,
subject,
version
FROM google.managedkafka.versions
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
<TabItem value="get">

Get a versioned schema (schema with subject/version) of a subject.

```sql
SELECT
id,
references,
schema,
schemaType,
subject,
version
FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND subjects_id = '{{ subjects_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
;
```
</TabItem>
<TabItem value="projects_locations_schema_registries_contexts_schemas_versions_list">

List the schema versions for the given schema id. The response will be an array of subject-version pairs as: [&#123;"subject":"subject1", "version":1&#125;, &#123;"subject":"subject2", "version":2&#125;].

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions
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
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_list">

Get all versions of a subject. The response will be an array of versions of the subject.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND contexts_id = '{{ contexts_id }}' -- required
AND subjects_id = '{{ subjects_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
;
```
</TabItem>
<TabItem value="list">

List the schema versions for the given schema id. The response will be an array of subject-version pairs as: [&#123;"subject":"subject1", "version":1&#125;, &#123;"subject":"subject2", "version":2&#125;].

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND schemas_id = '{{ schemas_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
AND subject = '{{ subject }}'
;
```
</TabItem>
<TabItem value="projects_locations_schema_registries_subjects_versions_list">

Get all versions of a subject. The response will be an array of versions of the subject.

```sql
SELECT
contentType,
data,
extensions
FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND schema_registries_id = '{{ schema_registries_id }}' -- required
AND subjects_id = '{{ subjects_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND deleted = '{{ deleted }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_create"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_create', value: 'projects_locations_schema_registries_contexts_subjects_versions_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_create">

Register a new version under a given subject with the given schema.

```sql
INSERT INTO google.managedkafka.versions (
data__id,
data__normalize,
data__references,
data__schema,
data__schemaType,
data__version,
locations_id,
schema_registries_id,
contexts_id,
subjects_id,
projectsId
)
SELECT 
{{ id }},
{{ normalize }},
'{{ references }}',
'{{ schema }}',
'{{ schemaType }}',
{{ version }},
'{{ locations_id }}',
'{{ schema_registries_id }}',
'{{ contexts_id }}',
'{{ subjects_id }}',
'{{ projectsId }}'
RETURNING
id
;
```
</TabItem>
<TabItem value="create">

Register a new version under a given subject with the given schema.

```sql
INSERT INTO google.managedkafka.versions (
data__id,
data__normalize,
data__references,
data__schema,
data__schemaType,
data__version,
locations_id,
schema_registries_id,
subjects_id,
projectsId
)
SELECT 
{{ id }},
{{ normalize }},
'{{ references }}',
'{{ schema }}',
'{{ schemaType }}',
{{ version }},
'{{ locations_id }}',
'{{ schema_registries_id }}',
'{{ subjects_id }}',
'{{ projectsId }}'
RETURNING
id
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: versions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the versions resource.
    - name: schema_registries_id
      value: "{{ schema_registries_id }}"
      description: Required parameter for the versions resource.
    - name: contexts_id
      value: "{{ contexts_id }}"
      description: Required parameter for the versions resource.
    - name: subjects_id
      value: "{{ subjects_id }}"
      description: Required parameter for the versions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the versions resource.
    - name: id
      value: {{ id }}
      description: |
        Optional. The schema ID of the schema. If not specified, the schema ID will be generated by the server. If the schema ID is specified, it must not be used by an existing schema that is different from the schema to be created.
    - name: normalize
      value: {{ normalize }}
      description: |
        Optional. If true, the schema will be normalized before being stored. The default is false.
    - name: references
      description: |
        Optional. The schema references used by the schema.
      value:
        - name: "{{ name }}"
          subject: "{{ subject }}"
          version: {{ version }}
    - name: schema
      value: "{{ schema }}"
      description: |
        Required. The schema payload
    - name: schemaType
      value: "{{ schemaType }}"
      description: |
        Optional. The type of the schema. It is optional. If not specified, the schema type will be AVRO.
      valid_values: ['SCHEMA_TYPE_UNSPECIFIED', 'AVRO', 'JSON', 'PROTOBUF']
    - name: version
      value: {{ version }}
      description: |
        Optional. The version to create. It is optional. If not specified, the version will be created with the max version ID of the subject increased by 1. If the version ID is specified, it will be used as the new version ID and must not be used by an existing version of the subject.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_schema_registries_contexts_subjects_versions_delete"
    values={[
        { label: 'projects_locations_schema_registries_contexts_subjects_versions_delete', value: 'projects_locations_schema_registries_contexts_subjects_versions_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_schema_registries_contexts_subjects_versions_delete">

Delete a version of a subject. The response will be the deleted version id.

```sql
DELETE FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND contexts_id = '{{ contexts_id }}' --required
AND subjects_id = '{{ subjects_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND permanent = '{{ permanent }}'
;
```
</TabItem>
<TabItem value="delete">

Delete a version of a subject. The response will be the deleted version id.

```sql
DELETE FROM google.managedkafka.versions
WHERE locations_id = '{{ locations_id }}' --required
AND schema_registries_id = '{{ schema_registries_id }}' --required
AND subjects_id = '{{ subjects_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND permanent = '{{ permanent }}'
;
```
</TabItem>
</Tabs>
