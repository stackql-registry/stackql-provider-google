--- 
title: org_number_registries
hide_title: false
hide_table_of_contents: false
keywords:
  - org_number_registries
  - cloudnumberregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the org_number_registries resource in the google cloudnumberregistry service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>org_number_registries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="org_number_registries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudnumberregistry.org_number_registries" /></td></tr>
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
    <td>Identifier. The resource name of the OrgNumberRegistry.</td>
</tr>
<tr>
    <td><CopyableCode code="adminProject" /></td>
    <td><code>string</code></td>
    <td>Required. The project that will act as the admin project for CNR resources Format: projects/&#123;project_number&#125; or projects/&#123;project_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the OrgNumberRegistry was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="targetScopes" /></td>
    <td><code>array</code></td>
    <td>Required. The scopes within the organization that the project is able to manage. Currently only organization scope is supported. For example, "organizations/1234567890".</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the OrgNumberRegistry was last updated.</td>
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
    <td>Identifier. The resource name of the OrgNumberRegistry.</td>
</tr>
<tr>
    <td><CopyableCode code="adminProject" /></td>
    <td><code>string</code></td>
    <td>Required. The project that will act as the admin project for CNR resources Format: projects/&#123;project_number&#125; or projects/&#123;project_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the OrgNumberRegistry was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="targetScopes" /></td>
    <td><code>array</code></td>
    <td>Required. The scopes within the organization that the project is able to manage. Currently only organization scope is supported. For example, "organizations/1234567890".</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the OrgNumberRegistry was last updated.</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-org_number_registries_id"><code>org_number_registries_id</code></a></td>
    <td></td>
    <td>Gets details of a single OrgNumberRegistry.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists OrgNumberRegistries in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-org_number_registry_id"><code>org_number_registry_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new OrgNumberRegistry in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-org_number_registries_id"><code>org_number_registries_id</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single OrgNumberRegistry.</td>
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
<tr id="parameter-org_number_registries_id">
    <td><CopyableCode code="org_number_registries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: orgNumberRegistriesId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-org_number_registry_id">
    <td><CopyableCode code="org_number_registry_id" /></td>
    <td><code>string</code></td>
    <td> (wire: orgNumberRegistryId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a single OrgNumberRegistry.

```sql
SELECT
name,
adminProject,
createTime,
labels,
targetScopes,
updateTime
FROM google.cloudnumberregistry.org_number_registries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND org_number_registries_id = '{{ org_number_registries_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists OrgNumberRegistries in a given organization and location.

```sql
SELECT
name,
adminProject,
createTime,
labels,
targetScopes,
updateTime
FROM google.cloudnumberregistry.org_number_registries
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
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

Creates a new OrgNumberRegistry in a given organization and location.

```sql
INSERT INTO google.cloudnumberregistry.org_number_registries (
data__adminProject,
data__labels,
data__name,
data__targetScopes,
organizations_id,
locations_id,
org_number_registry_id,
request_id
)
SELECT 
'{{ adminProject }}',
'{{ labels }}',
'{{ name }}',
'{{ targetScopes }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ org_number_registry_id }}',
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
- name: org_number_registries
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the org_number_registries resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the org_number_registries resource.
    - name: adminProject
      value: "{{ adminProject }}"
      description: |
        Required. The project that will act as the admin project for CNR resources Format: projects/{project_number} or projects/{project_id}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the OrgNumberRegistry.
    - name: targetScopes
      value:
        - "{{ targetScopes }}"
      description: |
        Required. The scopes within the organization that the project is able to manage. Currently only organization scope is supported. For example, "organizations/1234567890".
    - name: org_number_registry_id
      value: "{{ org_number_registry_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes a single OrgNumberRegistry.

```sql
DELETE FROM google.cloudnumberregistry.org_number_registries
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND org_number_registries_id = '{{ org_number_registries_id }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
