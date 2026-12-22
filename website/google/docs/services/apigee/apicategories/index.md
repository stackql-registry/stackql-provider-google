--- 
title: apicategories
hide_title: false
hide_table_of_contents: false
keywords:
  - apicategories
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the apicategories resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>apicategories</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="apicategories" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.apicategories" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_sites_apicategories_get"
    values={[
        { label: 'organizations_sites_apicategories_get', value: 'organizations_sites_apicategories_get' },
        { label: 'organizations_sites_apicategories_list', value: 'organizations_sites_apicategories_list' }
    ]}
>
<TabItem value="organizations_sites_apicategories_get">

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
    <td><CopyableCode code="data" /></td>
    <td><code>object</code></td>
    <td>The API category resource. (id: GoogleCloudApigeeV1ApiCategory)</td>
</tr>
<tr>
    <td><CopyableCode code="errorCode" /></td>
    <td><code>string</code></td>
    <td>Unique error code for the request, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="message" /></td>
    <td><code>string</code></td>
    <td>Description of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td>Unique ID of the request.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of the operation.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_sites_apicategories_list">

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
    <td><CopyableCode code="data" /></td>
    <td><code>array</code></td>
    <td>The API category resources.</td>
</tr>
<tr>
    <td><CopyableCode code="errorCode" /></td>
    <td><code>string</code></td>
    <td>Unique error code for the request, if any.</td>
</tr>
<tr>
    <td><CopyableCode code="message" /></td>
    <td><code>string</code></td>
    <td>Description of the operation.</td>
</tr>
<tr>
    <td><CopyableCode code="requestId" /></td>
    <td><code>string</code></td>
    <td>Unique ID of the request.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Status of the operation.</td>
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
    <td><a href="#organizations_sites_apicategories_get"><CopyableCode code="organizations_sites_apicategories_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sites_id"><code>sites_id</code></a>, <a href="#parameter-apicategories_id"><code>apicategories_id</code></a></td>
    <td></td>
    <td>Gets an API category.</td>
</tr>
<tr>
    <td><a href="#organizations_sites_apicategories_list"><CopyableCode code="organizations_sites_apicategories_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sites_id"><code>sites_id</code></a></td>
    <td></td>
    <td>Returns the API categories associated with a portal.</td>
</tr>
<tr>
    <td><a href="#organizations_sites_apicategories_create"><CopyableCode code="organizations_sites_apicategories_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sites_id"><code>sites_id</code></a></td>
    <td></td>
    <td>Creates a new API category.</td>
</tr>
<tr>
    <td><a href="#organizations_sites_apicategories_patch"><CopyableCode code="organizations_sites_apicategories_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sites_id"><code>sites_id</code></a>, <a href="#parameter-apicategories_id"><code>apicategories_id</code></a></td>
    <td></td>
    <td>Updates an API category.</td>
</tr>
<tr>
    <td><a href="#organizations_sites_apicategories_delete"><CopyableCode code="organizations_sites_apicategories_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sites_id"><code>sites_id</code></a>, <a href="#parameter-apicategories_id"><code>apicategories_id</code></a></td>
    <td></td>
    <td>Deletes an API category.</td>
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
<tr id="parameter-apicategories_id">
    <td><CopyableCode code="apicategories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apicategoriesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-sites_id">
    <td><CopyableCode code="sites_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sitesId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_sites_apicategories_get"
    values={[
        { label: 'organizations_sites_apicategories_get', value: 'organizations_sites_apicategories_get' },
        { label: 'organizations_sites_apicategories_list', value: 'organizations_sites_apicategories_list' }
    ]}
>
<TabItem value="organizations_sites_apicategories_get">

Gets an API category.

```sql
SELECT
data,
errorCode,
message,
requestId,
status
FROM google.apigee.apicategories
WHERE organizations_id = '{{ organizations_id }}' -- required
AND sites_id = '{{ sites_id }}' -- required
AND apicategories_id = '{{ apicategories_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_sites_apicategories_list">

Returns the API categories associated with a portal.

```sql
SELECT
data,
errorCode,
message,
requestId,
status
FROM google.apigee.apicategories
WHERE organizations_id = '{{ organizations_id }}' -- required
AND sites_id = '{{ sites_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_sites_apicategories_create"
    values={[
        { label: 'organizations_sites_apicategories_create', value: 'organizations_sites_apicategories_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_sites_apicategories_create">

Creates a new API category.

```sql
INSERT INTO google.apigee.apicategories (
data__id,
data__name,
data__siteId,
data__updateTime,
organizations_id,
sites_id
)
SELECT 
'{{ id }}',
'{{ name }}',
'{{ siteId }}',
'{{ updateTime }}',
'{{ organizations_id }}',
'{{ sites_id }}'
RETURNING
data,
errorCode,
message,
requestId,
status
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: apicategories
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the apicategories resource.
    - name: sites_id
      value: "{{ sites_id }}"
      description: Required parameter for the apicategories resource.
    - name: id
      value: "{{ id }}"
      description: |
        ID of the category (a UUID).
    - name: name
      value: "{{ name }}"
      description: |
        Name of the category.
    - name: siteId
      value: "{{ siteId }}"
      description: |
        Name of the portal.
    - name: updateTime
      value: "{{ updateTime }}"
      description: |
        Time the category was last modified in milliseconds since epoch.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_sites_apicategories_patch"
    values={[
        { label: 'organizations_sites_apicategories_patch', value: 'organizations_sites_apicategories_patch' }
    ]}
>
<TabItem value="organizations_sites_apicategories_patch">

Updates an API category.

```sql
UPDATE google.apigee.apicategories
SET 
data__id = '{{ id }}',
data__name = '{{ name }}',
data__siteId = '{{ siteId }}',
data__updateTime = '{{ updateTime }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND sites_id = '{{ sites_id }}' --required
AND apicategories_id = '{{ apicategories_id }}' --required
RETURNING
data,
errorCode,
message,
requestId,
status;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_sites_apicategories_delete"
    values={[
        { label: 'organizations_sites_apicategories_delete', value: 'organizations_sites_apicategories_delete' }
    ]}
>
<TabItem value="organizations_sites_apicategories_delete">

Deletes an API category.

```sql
DELETE FROM google.apigee.apicategories
WHERE organizations_id = '{{ organizations_id }}' --required
AND sites_id = '{{ sites_id }}' --required
AND apicategories_id = '{{ apicategories_id }}' --required
;
```
</TabItem>
</Tabs>
