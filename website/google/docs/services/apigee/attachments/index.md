--- 
title: attachments
hide_title: false
hide_table_of_contents: false
keywords:
  - attachments
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the attachments resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>attachments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="attachments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.attachments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_envgroups_attachments_get"
    values={[
        { label: 'organizations_envgroups_attachments_get', value: 'organizations_envgroups_attachments_get' },
        { label: 'organizations_instances_attachments_get', value: 'organizations_instances_attachments_get' },
        { label: 'organizations_envgroups_attachments_list', value: 'organizations_envgroups_attachments_list' },
        { label: 'organizations_instances_attachments_list', value: 'organizations_instances_attachments_list' }
    ]}
>
<TabItem value="organizations_envgroups_attachments_get">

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
    <td>ID of the environment group attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group attachment was created as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Required. ID of the attached environment.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the environment group.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_instances_attachments_get">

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
    <td>Output only. ID of the attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Time the attachment was created in milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>ID of the attached environment.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_envgroups_attachments_list">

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
    <td>ID of the environment group attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time at which the environment group attachment was created as milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Required. ID of the attached environment.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentGroupId" /></td>
    <td><code>string</code></td>
    <td>Output only. ID of the environment group.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_instances_attachments_list">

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
    <td>Output only. ID of the attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="createdAt" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Time the attachment was created in milliseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>ID of the attached environment.</td>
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
    <td><a href="#organizations_envgroups_attachments_get"><CopyableCode code="organizations_envgroups_attachments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a>, <a href="#parameter-attachments_id"><code>attachments_id</code></a></td>
    <td></td>
    <td>Gets an environment group attachment.</td>
</tr>
<tr>
    <td><a href="#organizations_instances_attachments_get"><CopyableCode code="organizations_instances_attachments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-attachments_id"><code>attachments_id</code></a></td>
    <td></td>
    <td>Gets an attachment. **Note:** Not supported for Apigee hybrid.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_attachments_list"><CopyableCode code="organizations_envgroups_attachments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all attachments of an environment group.</td>
</tr>
<tr>
    <td><a href="#organizations_instances_attachments_list"><CopyableCode code="organizations_instances_attachments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all attachments to an instance. **Note:** Not supported for Apigee hybrid.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_attachments_create"><CopyableCode code="organizations_envgroups_attachments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a></td>
    <td></td>
    <td>Creates a new attachment of an environment to an environment group.</td>
</tr>
<tr>
    <td><a href="#organizations_instances_attachments_create"><CopyableCode code="organizations_instances_attachments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a></td>
    <td></td>
    <td>Creates a new attachment of an environment to an instance. **Note:** Not supported for Apigee hybrid.</td>
</tr>
<tr>
    <td><a href="#organizations_envgroups_attachments_delete"><CopyableCode code="organizations_envgroups_attachments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-envgroups_id"><code>envgroups_id</code></a>, <a href="#parameter-attachments_id"><code>attachments_id</code></a></td>
    <td></td>
    <td>Deletes an environment group attachment.</td>
</tr>
<tr>
    <td><a href="#organizations_instances_attachments_delete"><CopyableCode code="organizations_instances_attachments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-attachments_id"><code>attachments_id</code></a></td>
    <td></td>
    <td>Deletes an attachment. **Note:** Not supported for Apigee hybrid.</td>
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
<tr id="parameter-attachments_id">
    <td><CopyableCode code="attachments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: attachmentsId)</td>
</tr>
<tr id="parameter-envgroups_id">
    <td><CopyableCode code="envgroups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: envgroupsId)</td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_envgroups_attachments_get"
    values={[
        { label: 'organizations_envgroups_attachments_get', value: 'organizations_envgroups_attachments_get' },
        { label: 'organizations_instances_attachments_get', value: 'organizations_instances_attachments_get' },
        { label: 'organizations_envgroups_attachments_list', value: 'organizations_envgroups_attachments_list' },
        { label: 'organizations_instances_attachments_list', value: 'organizations_instances_attachments_list' }
    ]}
>
<TabItem value="organizations_envgroups_attachments_get">

Gets an environment group attachment.

```sql
SELECT
name,
createdAt,
environment,
environmentGroupId
FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND envgroups_id = '{{ envgroups_id }}' -- required
AND attachments_id = '{{ attachments_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_instances_attachments_get">

Gets an attachment. **Note:** Not supported for Apigee hybrid.

```sql
SELECT
name,
createdAt,
environment
FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND attachments_id = '{{ attachments_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_envgroups_attachments_list">

Lists all attachments of an environment group.

```sql
SELECT
name,
createdAt,
environment,
environmentGroupId
FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND envgroups_id = '{{ envgroups_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_instances_attachments_list">

Lists all attachments to an instance. **Note:** Not supported for Apigee hybrid.

```sql
SELECT
name,
createdAt,
environment
FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_envgroups_attachments_create"
    values={[
        { label: 'organizations_envgroups_attachments_create', value: 'organizations_envgroups_attachments_create' },
        { label: 'organizations_instances_attachments_create', value: 'organizations_instances_attachments_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_envgroups_attachments_create">

Creates a new attachment of an environment to an environment group.

```sql
INSERT INTO google.apigee.attachments (
data__environment,
data__name,
organizations_id,
envgroups_id
)
SELECT 
'{{ environment }}',
'{{ name }}',
'{{ organizations_id }}',
'{{ envgroups_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_instances_attachments_create">

Creates a new attachment of an environment to an instance. **Note:** Not supported for Apigee hybrid.

```sql
INSERT INTO google.apigee.attachments (
data__environment,
organizations_id,
instances_id
)
SELECT 
'{{ environment }}',
'{{ organizations_id }}',
'{{ instances_id }}'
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
- name: attachments
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the attachments resource.
    - name: envgroups_id
      value: "{{ envgroups_id }}"
      description: Required parameter for the attachments resource.
    - name: instances_id
      value: "{{ instances_id }}"
      description: Required parameter for the attachments resource.
    - name: environment
      value: "{{ environment }}"
      description: |
        ID of the attached environment.
    - name: name
      value: "{{ name }}"
      description: |
        ID of the environment group attachment.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_envgroups_attachments_delete"
    values={[
        { label: 'organizations_envgroups_attachments_delete', value: 'organizations_envgroups_attachments_delete' },
        { label: 'organizations_instances_attachments_delete', value: 'organizations_instances_attachments_delete' }
    ]}
>
<TabItem value="organizations_envgroups_attachments_delete">

Deletes an environment group attachment.

```sql
DELETE FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' --required
AND envgroups_id = '{{ envgroups_id }}' --required
AND attachments_id = '{{ attachments_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_instances_attachments_delete">

Deletes an attachment. **Note:** Not supported for Apigee hybrid.

```sql
DELETE FROM google.apigee.attachments
WHERE organizations_id = '{{ organizations_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND attachments_id = '{{ attachments_id }}' --required
;
```
</TabItem>
</Tabs>
