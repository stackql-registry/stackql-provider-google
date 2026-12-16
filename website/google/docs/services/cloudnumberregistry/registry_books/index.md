--- 
title: registry_books
hide_title: false
hide_table_of_contents: false
keywords:
  - registry_books
  - cloudnumberregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the registry_books resource in the google cloudnumberregistry service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>registry_books</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="registry_books" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudnumberregistry.registry_books" /></td></tr>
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
    <td>Required. Identifier. The resource name of the RegistryBook.</td>
</tr>
<tr>
    <td><CopyableCode code="aggregatedData" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated data for the RegistryBook. Populated only when the view is AGGREGATE. (id: AggregatedData)</td>
</tr>
<tr>
    <td><CopyableCode code="claimedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes claimed by the RegistryBook. In Preview, Only project scope is supported. Each scope is in the format of projects/&#123;project&#125;. Each scope can only be claimed once.</td>
</tr>
<tr>
    <td><CopyableCode code="claimedScopesInfo" /></td>
    <td><code>array</code></td>
    <td>Output only. Detailed scope information corresponding to each entry in `claimed_scopes`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the RegistryBook was created.</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the RegistryBook is the default one.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the RegistryBook was last updated.</td>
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
    <td>Required. Identifier. The resource name of the RegistryBook.</td>
</tr>
<tr>
    <td><CopyableCode code="aggregatedData" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated data for the RegistryBook. Populated only when the view is AGGREGATE. (id: AggregatedData)</td>
</tr>
<tr>
    <td><CopyableCode code="claimedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes claimed by the RegistryBook. In Preview, Only project scope is supported. Each scope is in the format of projects/&#123;project&#125;. Each scope can only be claimed once.</td>
</tr>
<tr>
    <td><CopyableCode code="claimedScopesInfo" /></td>
    <td><code>array</code></td>
    <td>Output only. Detailed scope information corresponding to each entry in `claimed_scopes`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the RegistryBook was created.</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the RegistryBook is the default one.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the RegistryBook was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-registry_books_id"><code>registry_books_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single RegistryBook.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists RegistryBooks in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-registry_book_id"><code>registry_book_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new RegistryBook in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-registry_books_id"><code>registry_books_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single RegistryBook.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-registry_books_id"><code>registry_books_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single RegistryBook.</td>
</tr>
<tr>
    <td><a href="#search_ip_resources"><CopyableCode code="search_ip_resources" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-registryBooksId"><code>registryBooksId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Searches IP resources in a given RegistryBook.</td>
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
<tr id="parameter-registryBooksId">
    <td><CopyableCode code="registryBooksId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-registry_books_id">
    <td><CopyableCode code="registry_books_id" /></td>
    <td><code>string</code></td>
    <td> (wire: registryBooksId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-registry_book_id">
    <td><CopyableCode code="registry_book_id" /></td>
    <td><code>string</code></td>
    <td> (wire: registryBookId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a single RegistryBook.

```sql
SELECT
name,
aggregatedData,
claimedScopes,
claimedScopesInfo,
createTime,
isDefault,
labels,
updateTime
FROM google.cloudnumberregistry.registry_books
WHERE locations_id = '{{ locations_id }}' -- required
AND registry_books_id = '{{ registry_books_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists RegistryBooks in a given project and location.

```sql
SELECT
name,
aggregatedData,
claimedScopes,
claimedScopesInfo,
createTime,
isDefault,
labels,
updateTime
FROM google.cloudnumberregistry.registry_books
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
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

Creates a new RegistryBook in a given project and location.

```sql
INSERT INTO google.cloudnumberregistry.registry_books (
data__claimedScopes,
data__labels,
data__name,
locations_id,
projectsId,
registry_book_id,
request_id
)
SELECT 
'{{ claimedScopes }}',
'{{ labels }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ registry_book_id }}',
'{{ request_id }}'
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
- name: registry_books
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the registry_books resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the registry_books resource.
    - name: claimedScopes
      value:
        - "{{ claimedScopes }}"
      description: |
        Optional. List of scopes claimed by the RegistryBook. In Preview, Only project scope is supported. Each scope is in the format of projects/{project}. Each scope can only be claimed once.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Identifier. The resource name of the RegistryBook.
    - name: registry_book_id
      value: "{{ registry_book_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single RegistryBook.

```sql
UPDATE google.cloudnumberregistry.registry_books
SET 
data__claimedScopes = '{{ claimedScopes }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND registry_books_id = '{{ registry_books_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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

Deletes a single RegistryBook.

```sql
DELETE FROM google.cloudnumberregistry.registry_books
WHERE locations_id = '{{ locations_id }}' --required
AND registry_books_id = '{{ registry_books_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="search_ip_resources"
    values={[
        { label: 'search_ip_resources', value: 'search_ip_resources' }
    ]}
>
<TabItem value="search_ip_resources">

Searches IP resources in a given RegistryBook.

```sql
EXEC google.cloudnumberregistry.registry_books.search_ip_resources 
@locationsId='{{ locationsId }}' --required, 
@registryBooksId='{{ registryBooksId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"orderBy": "{{ orderBy }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"query": "{{ query }}", 
"searchResourceTypes": "{{ searchResourceTypes }}", 
"showUtilization": {{ showUtilization }}
}'
;
```
</TabItem>
</Tabs>
