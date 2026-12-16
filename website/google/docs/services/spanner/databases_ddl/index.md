--- 
title: databases_ddl
hide_title: false
hide_table_of_contents: false
keywords:
  - databases_ddl
  - spanner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the databases_ddl resource in the google spanner service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>databases_ddl</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="databases_ddl" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.spanner.databases_ddl" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_instances_databases_get_ddl"
    values={[
        { label: 'projects_instances_databases_get_ddl', value: 'projects_instances_databases_get_ddl' }
    ]}
>
<TabItem value="projects_instances_databases_get_ddl">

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
    <td><CopyableCode code="protoDescriptors" /></td>
    <td><code>string (byte)</code></td>
    <td>Proto descriptors stored in the database. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).</td>
</tr>
<tr>
    <td><CopyableCode code="statements" /></td>
    <td><code>array</code></td>
    <td>A list of formatted DDL statements defining the schema of the database specified in the request.</td>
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
    <td><a href="#projects_instances_databases_get_ddl"><CopyableCode code="projects_instances_databases_get_ddl" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the schema of a Cloud Spanner database as a list of formatted DDL statements. This method does not show pending schema updates, those may be queried using the Operations API.</td>
</tr>
<tr>
    <td><a href="#projects_instances_databases_update_ddl"><CopyableCode code="projects_instances_databases_update_ddl" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-databases_id"><code>databases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the schema of a Cloud Spanner database by creating/altering/dropping tables, columns, indexes, etc. The returned long-running operation will have a name of the format `/operations/` and can be used to track execution of the schema changes. The metadata field type is UpdateDatabaseDdlMetadata. The operation has no response.</td>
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
<tr id="parameter-databases_id">
    <td><CopyableCode code="databases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: databasesId)</td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_instances_databases_get_ddl"
    values={[
        { label: 'projects_instances_databases_get_ddl', value: 'projects_instances_databases_get_ddl' }
    ]}
>
<TabItem value="projects_instances_databases_get_ddl">

Returns the schema of a Cloud Spanner database as a list of formatted DDL statements. This method does not show pending schema updates, those may be queried using the Operations API.

```sql
SELECT
protoDescriptors,
statements
FROM google.spanner.databases_ddl
WHERE instances_id = '{{ instances_id }}' -- required
AND databases_id = '{{ databases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_instances_databases_update_ddl"
    values={[
        { label: 'projects_instances_databases_update_ddl', value: 'projects_instances_databases_update_ddl' }
    ]}
>
<TabItem value="projects_instances_databases_update_ddl">

Updates the schema of a Cloud Spanner database by creating/altering/dropping tables, columns, indexes, etc. The returned long-running operation will have a name of the format `/operations/` and can be used to track execution of the schema changes. The metadata field type is UpdateDatabaseDdlMetadata. The operation has no response.

```sql
UPDATE google.spanner.databases_ddl
SET 
data__operationId = '{{ operationId }}',
data__protoDescriptors = '{{ protoDescriptors }}',
data__statements = '{{ statements }}'
WHERE 
instances_id = '{{ instances_id }}' --required
AND databases_id = '{{ databases_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>
