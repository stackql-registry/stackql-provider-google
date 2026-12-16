--- 
title: url_lists
hide_title: false
hide_table_of_contents: false
keywords:
  - url_lists
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the url_lists resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>url_lists</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="url_lists" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.url_lists" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_url_lists_get"
    values={[
        { label: 'projects_locations_url_lists_get', value: 'projects_locations_url_lists_get' },
        { label: 'projects_locations_url_lists_list', value: 'projects_locations_url_lists_list' }
    ]}
>
<TabItem value="projects_locations_url_lists_get">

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
    <td>Required. Name of the resource provided by the user. Name is of the form projects/&#123;project&#125;/locations/&#123;location&#125;/urlLists/&#123;url_list&#125; url_list should match the pattern:(^&#91;a-z&#93;([a-z0-9-]&#123;0,61&#125;[a-z0-9])?$).</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the security policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the security policy was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="values" /></td>
    <td><code>array</code></td>
    <td>Required. FQDNs and URLs.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_url_lists_list">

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
    <td>Required. Name of the resource provided by the user. Name is of the form projects/&#123;project&#125;/locations/&#123;location&#125;/urlLists/&#123;url_list&#125; url_list should match the pattern:(^&#91;a-z&#93;([a-z0-9-]&#123;0,61&#125;[a-z0-9])?$).</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the security policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the security policy was updated.</td>
</tr>
<tr>
    <td><CopyableCode code="values" /></td>
    <td><code>array</code></td>
    <td>Required. FQDNs and URLs.</td>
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
    <td><a href="#projects_locations_url_lists_get"><CopyableCode code="projects_locations_url_lists_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-url_lists_id"><code>url_lists_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single UrlList.</td>
</tr>
<tr>
    <td><a href="#projects_locations_url_lists_list"><CopyableCode code="projects_locations_url_lists_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists UrlLists in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_url_lists_create"><CopyableCode code="projects_locations_url_lists_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-url_list_id"><code>url_list_id</code></a></td>
    <td>Creates a new UrlList in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_url_lists_patch"><CopyableCode code="projects_locations_url_lists_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-url_lists_id"><code>url_lists_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single UrlList.</td>
</tr>
<tr>
    <td><a href="#projects_locations_url_lists_delete"><CopyableCode code="projects_locations_url_lists_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-url_lists_id"><code>url_lists_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single UrlList.</td>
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
<tr id="parameter-url_lists_id">
    <td><CopyableCode code="url_lists_id" /></td>
    <td><code>string</code></td>
    <td> (wire: urlListsId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-url_list_id">
    <td><CopyableCode code="url_list_id" /></td>
    <td><code>string</code></td>
    <td> (wire: urlListId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_url_lists_get"
    values={[
        { label: 'projects_locations_url_lists_get', value: 'projects_locations_url_lists_get' },
        { label: 'projects_locations_url_lists_list', value: 'projects_locations_url_lists_list' }
    ]}
>
<TabItem value="projects_locations_url_lists_get">

Gets details of a single UrlList.

```sql
SELECT
name,
createTime,
description,
updateTime,
values
FROM google.networksecurity.url_lists
WHERE locations_id = '{{ locations_id }}' -- required
AND url_lists_id = '{{ url_lists_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_url_lists_list">

Lists UrlLists in a given project and location.

```sql
SELECT
name,
createTime,
description,
updateTime,
values
FROM google.networksecurity.url_lists
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_url_lists_create"
    values={[
        { label: 'projects_locations_url_lists_create', value: 'projects_locations_url_lists_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_url_lists_create">

Creates a new UrlList in a given project and location.

```sql
INSERT INTO google.networksecurity.url_lists (
data__description,
data__name,
data__values,
locations_id,
projectsId,
url_list_id
)
SELECT 
'{{ description }}',
'{{ name }}',
'{{ values }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ url_list_id }}'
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
- name: url_lists
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the url_lists resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the url_lists resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Free-text description of the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Name of the resource provided by the user. Name is of the form projects/{project}/locations/{location}/urlLists/{url_list} url_list should match the pattern:(^&#91;a-z&#93;([a-z0-9-]{0,61}[a-z0-9])?$).
    - name: values
      value:
        - "{{ values }}"
      description: |
        Required. FQDNs and URLs.
    - name: url_list_id
      value: "{{ url_list_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_url_lists_patch"
    values={[
        { label: 'projects_locations_url_lists_patch', value: 'projects_locations_url_lists_patch' }
    ]}
>
<TabItem value="projects_locations_url_lists_patch">

Updates the parameters of a single UrlList.

```sql
UPDATE google.networksecurity.url_lists
SET 
data__description = '{{ description }}',
data__name = '{{ name }}',
data__values = '{{ values }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND url_lists_id = '{{ url_lists_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="projects_locations_url_lists_delete"
    values={[
        { label: 'projects_locations_url_lists_delete', value: 'projects_locations_url_lists_delete' }
    ]}
>
<TabItem value="projects_locations_url_lists_delete">

Deletes a single UrlList.

```sql
DELETE FROM google.networksecurity.url_lists
WHERE locations_id = '{{ locations_id }}' --required
AND url_lists_id = '{{ url_lists_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
