--- 
title: schema_bundles
hide_title: false
hide_table_of_contents: false
keywords:
  - schema_bundles
  - bigtableadmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the schema_bundles resource in the google bigtableadmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>schema_bundles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="schema_bundles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigtableadmin.schema_bundles" /></td></tr>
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
    <td>Identifier. The unique name identifying this schema bundle. Values are of the form `projects/&#123;project&#125;/instances/&#123;instance&#125;/tables/&#123;table&#125;/schemaBundles/&#123;schema_bundle&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="avroSchema" /></td>
    <td><code>object</code></td>
    <td>Optional. Schema for Avros. (id: AvroSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag for this schema bundle. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. The server returns an ABORTED error on a mismatched etag.</td>
</tr>
<tr>
    <td><CopyableCode code="protoSchema" /></td>
    <td><code>object</code></td>
    <td>Schema for Protobufs. (id: ProtoSchema)</td>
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
    <td>Identifier. The unique name identifying this schema bundle. Values are of the form `projects/&#123;project&#125;/instances/&#123;instance&#125;/tables/&#123;table&#125;/schemaBundles/&#123;schema_bundle&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="avroSchema" /></td>
    <td><code>object</code></td>
    <td>Optional. Schema for Avros. (id: AvroSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. The etag for this schema bundle. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. The server returns an ABORTED error on a mismatched etag.</td>
</tr>
<tr>
    <td><CopyableCode code="protoSchema" /></td>
    <td><code>object</code></td>
    <td>Schema for Protobufs. (id: ProtoSchema)</td>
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
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-schema_bundles_id"><code>schema_bundles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets metadata information about the specified schema bundle.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists all schema bundles associated with the specified table.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-schema_bundle_id"><code>schema_bundle_id</code></a></td>
    <td>Creates a new schema bundle in the specified table.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-schema_bundles_id"><code>schema_bundles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ignore_warnings"><code>ignore_warnings</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a schema bundle in the specified table.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-tables_id"><code>tables_id</code></a>, <a href="#parameter-schema_bundles_id"><code>schema_bundles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a schema bundle in the specified table.</td>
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
<tr id="parameter-schema_bundles_id">
    <td><CopyableCode code="schema_bundles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemaBundlesId)</td>
</tr>
<tr id="parameter-tables_id">
    <td><CopyableCode code="tables_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tablesId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_warnings">
    <td><CopyableCode code="ignore_warnings" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreWarnings)</td>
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
<tr id="parameter-schema_bundle_id">
    <td><CopyableCode code="schema_bundle_id" /></td>
    <td><code>string</code></td>
    <td> (wire: schemaBundleId)</td>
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

Gets metadata information about the specified schema bundle.

```sql
SELECT
name,
avroSchema,
etag,
protoSchema
FROM google.bigtableadmin.schema_bundles
WHERE instances_id = '{{ instances_id }}' -- required
AND tables_id = '{{ tables_id }}' -- required
AND schema_bundles_id = '{{ schema_bundles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all schema bundles associated with the specified table.

```sql
SELECT
name,
avroSchema,
etag,
protoSchema
FROM google.bigtableadmin.schema_bundles
WHERE instances_id = '{{ instances_id }}' -- required
AND tables_id = '{{ tables_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a new schema bundle in the specified table.

```sql
INSERT INTO google.bigtableadmin.schema_bundles (
data__avroSchema,
data__etag,
data__name,
data__protoSchema,
instances_id,
tables_id,
projectsId,
schema_bundle_id
)
SELECT 
'{{ avroSchema }}',
'{{ etag }}',
'{{ name }}',
'{{ protoSchema }}',
'{{ instances_id }}',
'{{ tables_id }}',
'{{ projectsId }}',
'{{ schema_bundle_id }}'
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
- name: schema_bundles
  props:
    - name: instances_id
      value: "{{ instances_id }}"
      description: Required parameter for the schema_bundles resource.
    - name: tables_id
      value: "{{ tables_id }}"
      description: Required parameter for the schema_bundles resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the schema_bundles resource.
    - name: avroSchema
      description: |
        Optional. Schema for Avros.
      value:
        jsonSchemas:
          - "{{ jsonSchemas }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. The etag for this schema bundle. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. The server returns an ABORTED error on a mismatched etag.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The unique name identifying this schema bundle. Values are of the form \`projects/{project}/instances/{instance}/tables/{table}/schemaBundles/{schema_bundle}\`
    - name: protoSchema
      description: |
        Schema for Protobufs.
      value:
        protoDescriptors: "{{ protoDescriptors }}"
    - name: schema_bundle_id
      value: "{{ schema_bundle_id }}"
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

Updates a schema bundle in the specified table.

```sql
UPDATE google.bigtableadmin.schema_bundles
SET 
data__avroSchema = '{{ avroSchema }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__protoSchema = '{{ protoSchema }}'
WHERE 
instances_id = '{{ instances_id }}' --required
AND tables_id = '{{ tables_id }}' --required
AND schema_bundles_id = '{{ schema_bundles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND ignore_warnings = {{ ignore_warnings}}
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

Deletes a schema bundle in the specified table.

```sql
DELETE FROM google.bigtableadmin.schema_bundles
WHERE instances_id = '{{ instances_id }}' --required
AND tables_id = '{{ tables_id }}' --required
AND schema_bundles_id = '{{ schema_bundles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
