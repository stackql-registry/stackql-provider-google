--- 
title: glossary_entries
hide_title: false
hide_table_of_contents: false
keywords:
  - glossary_entries
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the glossary_entries resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>glossary_entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="glossary_entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.glossary_entries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_glossaries_glossary_entries_get"
    values={[
        { label: 'projects_locations_glossaries_glossary_entries_get', value: 'projects_locations_glossaries_glossary_entries_get' },
        { label: 'projects_locations_glossaries_glossary_entries_list', value: 'projects_locations_glossaries_glossary_entries_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_glossary_entries_get">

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
    <td>Identifier. The resource name of the entry. Format: `projects/*/locations/*/glossaries/*/glossaryEntries/*`</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Describes the glossary entry.</td>
</tr>
<tr>
    <td><CopyableCode code="termsPair" /></td>
    <td><code>object</code></td>
    <td>Used for an unidirectional glossary. (id: GlossaryTermsPair)</td>
</tr>
<tr>
    <td><CopyableCode code="termsSet" /></td>
    <td><code>object</code></td>
    <td>Used for an equivalent term sets glossary. (id: GlossaryTermsSet)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_glossaries_glossary_entries_list">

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
    <td>Identifier. The resource name of the entry. Format: `projects/*/locations/*/glossaries/*/glossaryEntries/*`</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Describes the glossary entry.</td>
</tr>
<tr>
    <td><CopyableCode code="termsPair" /></td>
    <td><code>object</code></td>
    <td>Used for an unidirectional glossary. (id: GlossaryTermsPair)</td>
</tr>
<tr>
    <td><CopyableCode code="termsSet" /></td>
    <td><code>object</code></td>
    <td>Used for an equivalent term sets glossary. (id: GlossaryTermsSet)</td>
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
    <td><a href="#projects_locations_glossaries_glossary_entries_get"><CopyableCode code="projects_locations_glossaries_glossary_entries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-glossary_entries_id"><code>glossary_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a single glossary entry by the given id.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_glossary_entries_list"><CopyableCode code="projects_locations_glossaries_glossary_entries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List the entries for the glossary.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_glossary_entries_create"><CopyableCode code="projects_locations_glossaries_glossary_entries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a glossary entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_glossary_entries_patch"><CopyableCode code="projects_locations_glossaries_glossary_entries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-glossary_entries_id"><code>glossary_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a glossary entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_glossary_entries_delete"><CopyableCode code="projects_locations_glossaries_glossary_entries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-glossary_entries_id"><code>glossary_entries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single entry from the glossary</td>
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
<tr id="parameter-glossaries_id">
    <td><CopyableCode code="glossaries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: glossariesId)</td>
</tr>
<tr id="parameter-glossary_entries_id">
    <td><CopyableCode code="glossary_entries_id" /></td>
    <td><code>string</code></td>
    <td> (wire: glossaryEntriesId)</td>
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
    defaultValue="projects_locations_glossaries_glossary_entries_get"
    values={[
        { label: 'projects_locations_glossaries_glossary_entries_get', value: 'projects_locations_glossaries_glossary_entries_get' },
        { label: 'projects_locations_glossaries_glossary_entries_list', value: 'projects_locations_glossaries_glossary_entries_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_glossary_entries_get">

Gets a single glossary entry by the given id.

```sql
SELECT
name,
description,
termsPair,
termsSet
FROM google.translate.glossary_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND glossaries_id = '{{ glossaries_id }}' -- required
AND glossary_entries_id = '{{ glossary_entries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_glossaries_glossary_entries_list">

List the entries for the glossary.

```sql
SELECT
name,
description,
termsPair,
termsSet
FROM google.translate.glossary_entries
WHERE locations_id = '{{ locations_id }}' -- required
AND glossaries_id = '{{ glossaries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_glossaries_glossary_entries_create"
    values={[
        { label: 'projects_locations_glossaries_glossary_entries_create', value: 'projects_locations_glossaries_glossary_entries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_glossaries_glossary_entries_create">

Creates a glossary entry.

```sql
INSERT INTO google.translate.glossary_entries (
data__description,
data__name,
data__termsPair,
data__termsSet,
locations_id,
glossaries_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ name }}',
'{{ termsPair }}',
'{{ termsSet }}',
'{{ locations_id }}',
'{{ glossaries_id }}',
'{{ projectsId }}'
RETURNING
name,
description,
termsPair,
termsSet
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: glossary_entries
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the glossary_entries resource.
    - name: glossaries_id
      value: "{{ glossaries_id }}"
      description: Required parameter for the glossary_entries resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the glossary_entries resource.
    - name: description
      value: "{{ description }}"
      description: |
        Describes the glossary entry.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the entry. Format: \`projects/*/locations/*/glossaries/*/glossaryEntries/*\`
    - name: termsPair
      description: |
        Used for an unidirectional glossary.
      value:
        sourceTerm:
          languageCode: "{{ languageCode }}"
          text: "{{ text }}"
        targetTerm:
          languageCode: "{{ languageCode }}"
          text: "{{ text }}"
    - name: termsSet
      description: |
        Used for an equivalent term sets glossary.
      value:
        terms:
          - languageCode: "{{ languageCode }}"
            text: "{{ text }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_glossaries_glossary_entries_patch"
    values={[
        { label: 'projects_locations_glossaries_glossary_entries_patch', value: 'projects_locations_glossaries_glossary_entries_patch' }
    ]}
>
<TabItem value="projects_locations_glossaries_glossary_entries_patch">

Updates a glossary entry.

```sql
UPDATE google.translate.glossary_entries
SET 
data__description = '{{ description }}',
data__name = '{{ name }}',
data__termsPair = '{{ termsPair }}',
data__termsSet = '{{ termsSet }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
AND glossary_entries_id = '{{ glossary_entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
description,
termsPair,
termsSet;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_glossaries_glossary_entries_delete"
    values={[
        { label: 'projects_locations_glossaries_glossary_entries_delete', value: 'projects_locations_glossaries_glossary_entries_delete' }
    ]}
>
<TabItem value="projects_locations_glossaries_glossary_entries_delete">

Deletes a single entry from the glossary

```sql
DELETE FROM google.translate.glossary_entries
WHERE locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
AND glossary_entries_id = '{{ glossary_entries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
