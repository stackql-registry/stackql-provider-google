--- 
title: entry_links
hide_title: false
hide_table_of_contents: false
keywords:
  - entry_links
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the entry_links resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>entry_links</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="entry_links" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.entry_links" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_entry_groups_entry_links_get"
    values={[
        { label: 'projects_locations_entry_groups_entry_links_get', value: 'projects_locations_entry_groups_entry_links_get' },
        { label: 'projects_locations_entry_groups_entry_links_list', value: 'projects_locations_entry_groups_entry_links_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entry_links_get">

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
    <td>Output only. Immutable. Identifier. The relative resource name of the Entry Link, of the form: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entryLinks/&#123;entry_link_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="aspects" /></td>
    <td><code>object</code></td>
    <td>Optional. The aspects that are attached to the entry link. The format of the aspect key has to be the following: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125; Currently, only a single aspect of a Dataplex-owned Aspect Type is allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Entry Link was created.</td>
</tr>
<tr>
    <td><CopyableCode code="entryLinkType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Relative resource name of the Entry Link Type used to create this Entry Link. For example: Entry link between synonym terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/synonym Entry link between related terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/related Entry link between glossary terms and data assets: projects/dataplex-types/locations/global/entryLinkTypes/definition</td>
</tr>
<tr>
    <td><CopyableCode code="entryReferences" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. Specifies the Entries referenced in the Entry Link. There should be exactly two entry references.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Entry Link was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_entry_groups_entry_links_list">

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
    <td>Output only. Immutable. Identifier. The relative resource name of the Entry Link, of the form: projects/&#123;project_id_or_number&#125;/locations/&#123;location_id&#125;/entryGroups/&#123;entry_group_id&#125;/entryLinks/&#123;entry_link_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="aspects" /></td>
    <td><code>object</code></td>
    <td>Optional. The aspects that are attached to the entry link. The format of the aspect key has to be the following: &#123;project_id_or_number&#125;.&#123;location_id&#125;.&#123;aspect_type_id&#125; Currently, only a single aspect of a Dataplex-owned Aspect Type is allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Entry Link was created.</td>
</tr>
<tr>
    <td><CopyableCode code="entryLinkType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. Relative resource name of the Entry Link Type used to create this Entry Link. For example: Entry link between synonym terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/synonym Entry link between related terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/related Entry link between glossary terms and data assets: projects/dataplex-types/locations/global/entryLinkTypes/definition</td>
</tr>
<tr>
    <td><CopyableCode code="entryReferences" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. Specifies the Entries referenced in the Entry Link. There should be exactly two entry references.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the Entry Link was last updated.</td>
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
    <td><a href="#projects_locations_entry_groups_entry_links_get"><CopyableCode code="projects_locations_entry_groups_entry_links_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entry_links_id"><code>entry_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an Entry Link.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entry_links_list"><CopyableCode code="projects_locations_entry_groups_entry_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Entry Links within an Entry Group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entry_links_create"><CopyableCode code="projects_locations_entry_groups_entry_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-entry_link_id"><code>entry_link_id</code></a></td>
    <td>Creates an Entry Link.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entry_links_patch"><CopyableCode code="projects_locations_entry_groups_entry_links_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entry_links_id"><code>entry_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-aspect_keys"><code>aspect_keys</code></a></td>
    <td>Updates an Entry Link.</td>
</tr>
<tr>
    <td><a href="#projects_locations_entry_groups_entry_links_delete"><CopyableCode code="projects_locations_entry_groups_entry_links_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-entry_groups_id"><code>entry_groups_id</code></a>, <a href="#parameter-entry_links_id"><code>entry_links_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an Entry Link.</td>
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
<tr id="parameter-entry_groups_id">
    <td><CopyableCode code="entry_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryGroupsId)</td>
</tr>
<tr id="parameter-entry_links_id">
    <td><CopyableCode code="entry_links_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryLinksId)</td>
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
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-aspect_keys">
    <td><CopyableCode code="aspect_keys" /></td>
    <td><code>string</code></td>
    <td> (wire: aspectKeys)</td>
</tr>
<tr id="parameter-entry_link_id">
    <td><CopyableCode code="entry_link_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entryLinkId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="projects_locations_entry_groups_entry_links_get"
    values={[
        { label: 'projects_locations_entry_groups_entry_links_get', value: 'projects_locations_entry_groups_entry_links_get' },
        { label: 'projects_locations_entry_groups_entry_links_list', value: 'projects_locations_entry_groups_entry_links_list' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entry_links_get">

Gets an Entry Link.

```sql
SELECT
name,
aspects,
createTime,
entryLinkType,
entryReferences,
updateTime
FROM google.dataplex.entry_links
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_groups_id = '{{ entry_groups_id }}' -- required
AND entry_links_id = '{{ entry_links_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_entry_groups_entry_links_list">

Lists Entry Links within an Entry Group.

```sql
SELECT
name,
aspects,
createTime,
entryLinkType,
entryReferences,
updateTime
FROM google.dataplex.entry_links
WHERE locations_id = '{{ locations_id }}' -- required
AND entry_groups_id = '{{ entry_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entry_links_create"
    values={[
        { label: 'projects_locations_entry_groups_entry_links_create', value: 'projects_locations_entry_groups_entry_links_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entry_links_create">

Creates an Entry Link.

```sql
INSERT INTO google.dataplex.entry_links (
data__aspects,
data__entryLinkType,
data__entryReferences,
locations_id,
entry_groups_id,
projectsId,
entry_link_id
)
SELECT 
'{{ aspects }}',
'{{ entryLinkType }}',
'{{ entryReferences }}',
'{{ locations_id }}',
'{{ entry_groups_id }}',
'{{ projectsId }}',
'{{ entry_link_id }}'
RETURNING
name,
aspects,
createTime,
entryLinkType,
entryReferences,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: entry_links
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the entry_links resource.
    - name: entry_groups_id
      value: "{{ entry_groups_id }}"
      description: Required parameter for the entry_links resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the entry_links resource.
    - name: aspects
      value: "{{ aspects }}"
      description: |
        Optional. The aspects that are attached to the entry link. The format of the aspect key has to be the following: {project_id_or_number}.{location_id}.{aspect_type_id} Currently, only a single aspect of a Dataplex-owned Aspect Type is allowed.
    - name: entryLinkType
      value: "{{ entryLinkType }}"
      description: |
        Required. Immutable. Relative resource name of the Entry Link Type used to create this Entry Link. For example: Entry link between synonym terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/synonym Entry link between related terms in a glossary: projects/dataplex-types/locations/global/entryLinkTypes/related Entry link between glossary terms and data assets: projects/dataplex-types/locations/global/entryLinkTypes/definition
    - name: entryReferences
      description: |
        Required. Immutable. Specifies the Entries referenced in the Entry Link. There should be exactly two entry references.
      value:
        - name: "{{ name }}"
          path: "{{ path }}"
          type: "{{ type }}"
    - name: entry_link_id
      value: "{{ entry_link_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entry_links_patch"
    values={[
        { label: 'projects_locations_entry_groups_entry_links_patch', value: 'projects_locations_entry_groups_entry_links_patch' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entry_links_patch">

Updates an Entry Link.

```sql
UPDATE google.dataplex.entry_links
SET 
data__aspects = '{{ aspects }}',
data__entryLinkType = '{{ entryLinkType }}',
data__entryReferences = '{{ entryReferences }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND entry_links_id = '{{ entry_links_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND aspect_keys = '{{ aspect_keys}}'
RETURNING
name,
aspects,
createTime,
entryLinkType,
entryReferences,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_entry_groups_entry_links_delete"
    values={[
        { label: 'projects_locations_entry_groups_entry_links_delete', value: 'projects_locations_entry_groups_entry_links_delete' }
    ]}
>
<TabItem value="projects_locations_entry_groups_entry_links_delete">

Deletes an Entry Link.

```sql
DELETE FROM google.dataplex.entry_links
WHERE locations_id = '{{ locations_id }}' --required
AND entry_groups_id = '{{ entry_groups_id }}' --required
AND entry_links_id = '{{ entry_links_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
