--- 
title: categories
hide_title: false
hide_table_of_contents: false
keywords:
  - categories
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the categories resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>categories</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="categories" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.categories" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_glossaries_categories_get"
    values={[
        { label: 'projects_locations_glossaries_categories_get', value: 'projects_locations_glossaries_categories_get' },
        { label: 'projects_locations_glossaries_categories_list', value: 'projects_locations_glossaries_categories_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_categories_get">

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
    <td>Output only. Identifier. The resource name of the GlossaryCategory. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125;/categories/&#123;category_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the GlossaryCategory was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-mutable description of the GlossaryCategory.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name of the GlossaryCategory. This is user-mutable. This will be same as the GlossaryCategoryId, if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the GlossaryCategory.</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>Required. The immediate parent of the GlossaryCategory in the resource-hierarchy. It can either be a Glossary or a GlossaryCategory. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125; OR projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125;/categories/&#123;category_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique id for the GlossaryCategory. This ID will be different if the GlossaryCategory is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the GlossaryCategory was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_glossaries_categories_list">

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
    <td>Output only. Identifier. The resource name of the GlossaryCategory. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125;/categories/&#123;category_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the GlossaryCategory was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-mutable description of the GlossaryCategory.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name of the GlossaryCategory. This is user-mutable. This will be same as the GlossaryCategoryId, if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the GlossaryCategory.</td>
</tr>
<tr>
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td>Required. The immediate parent of the GlossaryCategory in the resource-hierarchy. It can either be a Glossary or a GlossaryCategory. Format: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125; OR projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/glossaries/&#123;glossary_id&#125;/categories/&#123;category_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated unique id for the GlossaryCategory. This ID will be different if the GlossaryCategory is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the GlossaryCategory was last updated.</td>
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
    <td><a href="#projects_locations_glossaries_categories_get"><CopyableCode code="projects_locations_glossaries_categories_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-categories_id"><code>categories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a GlossaryCategory resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_categories_list"><CopyableCode code="projects_locations_glossaries_categories_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists GlossaryCategory resources in a Glossary.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_categories_create"><CopyableCode code="projects_locations_glossaries_categories_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-category_id"><code>category_id</code></a></td>
    <td>Creates a new GlossaryCategory resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_categories_patch"><CopyableCode code="projects_locations_glossaries_categories_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-categories_id"><code>categories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a GlossaryCategory resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_categories_delete"><CopyableCode code="projects_locations_glossaries_categories_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-categories_id"><code>categories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a GlossaryCategory resource. All the GlossaryCategories and GlossaryTerms nested directly under the specified GlossaryCategory will be moved one level up to the parent in the hierarchy.</td>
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
<tr id="parameter-categories_id">
    <td><CopyableCode code="categories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: categoriesId)</td>
</tr>
<tr id="parameter-glossaries_id">
    <td><CopyableCode code="glossaries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: glossariesId)</td>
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
<tr id="parameter-category_id">
    <td><CopyableCode code="category_id" /></td>
    <td><code>string</code></td>
    <td> (wire: categoryId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_glossaries_categories_get"
    values={[
        { label: 'projects_locations_glossaries_categories_get', value: 'projects_locations_glossaries_categories_get' },
        { label: 'projects_locations_glossaries_categories_list', value: 'projects_locations_glossaries_categories_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_categories_get">

Gets a GlossaryCategory resource.

```sql
SELECT
name,
createTime,
description,
displayName,
labels,
parent,
uid,
updateTime
FROM google.dataplex.categories
WHERE locations_id = '{{ locations_id }}' -- required
AND glossaries_id = '{{ glossaries_id }}' -- required
AND categories_id = '{{ categories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_glossaries_categories_list">

Lists GlossaryCategory resources in a Glossary.

```sql
SELECT
name,
createTime,
description,
displayName,
labels,
parent,
uid,
updateTime
FROM google.dataplex.categories
WHERE locations_id = '{{ locations_id }}' -- required
AND glossaries_id = '{{ glossaries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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
    defaultValue="projects_locations_glossaries_categories_create"
    values={[
        { label: 'projects_locations_glossaries_categories_create', value: 'projects_locations_glossaries_categories_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_glossaries_categories_create">

Creates a new GlossaryCategory resource.

```sql
INSERT INTO google.dataplex.categories (
data__description,
data__displayName,
data__labels,
data__parent,
locations_id,
glossaries_id,
projectsId,
category_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ labels }}',
'{{ parent }}',
'{{ locations_id }}',
'{{ glossaries_id }}',
'{{ projectsId }}',
'{{ category_id }}'
RETURNING
name,
createTime,
description,
displayName,
labels,
parent,
uid,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: categories
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the categories resource.
    - name: glossaries_id
      value: "{{ glossaries_id }}"
      description: Required parameter for the categories resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the categories resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The user-mutable description of the GlossaryCategory.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name of the GlossaryCategory. This is user-mutable. This will be same as the GlossaryCategoryId, if not specified.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the GlossaryCategory.
    - name: parent
      value: "{{ parent }}"
      description: |
        Required. The immediate parent of the GlossaryCategory in the resource-hierarchy. It can either be a Glossary or a GlossaryCategory. Format: projects/{project_id_or_number}/locations/{location_id}/glossaries/{glossary_id} OR projects/{project_id_or_number}/locations/{location_id}/glossaries/{glossary_id}/categories/{category_id}
    - name: category_id
      value: "{{ category_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_glossaries_categories_patch"
    values={[
        { label: 'projects_locations_glossaries_categories_patch', value: 'projects_locations_glossaries_categories_patch' }
    ]}
>
<TabItem value="projects_locations_glossaries_categories_patch">

Updates a GlossaryCategory resource.

```sql
UPDATE google.dataplex.categories
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}',
data__parent = '{{ parent }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
AND categories_id = '{{ categories_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
labels,
parent,
uid,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_glossaries_categories_delete"
    values={[
        { label: 'projects_locations_glossaries_categories_delete', value: 'projects_locations_glossaries_categories_delete' }
    ]}
>
<TabItem value="projects_locations_glossaries_categories_delete">

Deletes a GlossaryCategory resource. All the GlossaryCategories and GlossaryTerms nested directly under the specified GlossaryCategory will be moved one level up to the parent in the hierarchy.

```sql
DELETE FROM google.dataplex.categories
WHERE locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
AND categories_id = '{{ categories_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
