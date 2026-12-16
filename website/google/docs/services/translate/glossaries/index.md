--- 
title: glossaries
hide_title: false
hide_table_of_contents: false
keywords:
  - glossaries
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the glossaries resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>glossaries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="glossaries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.glossaries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_glossaries_get"
    values={[
        { label: 'projects_locations_glossaries_get', value: 'projects_locations_glossaries_get' },
        { label: 'projects_locations_glossaries_list', value: 'projects_locations_glossaries_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_get">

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
    <td>Identifier. The resource name of the glossary. Glossary names have the form `projects/&#123;project-number-or-id&#125;/locations/&#123;location-id&#125;/glossaries/&#123;glossary-id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the glossary.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the glossary creation was finished.</td>
</tr>
<tr>
    <td><CopyableCode code="entryCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of entries defined in the glossary.</td>
</tr>
<tr>
    <td><CopyableCode code="inputConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints. (id: GlossaryInputConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="languageCodesSet" /></td>
    <td><code>object</code></td>
    <td>Used with equivalent term set glossaries. (id: LanguageCodesSet)</td>
</tr>
<tr>
    <td><CopyableCode code="languagePair" /></td>
    <td><code>object</code></td>
    <td>Used with unidirectional glossaries. (id: LanguageCodePair)</td>
</tr>
<tr>
    <td><CopyableCode code="submitTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When CreateGlossary was called.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_glossaries_list">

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
    <td>Identifier. The resource name of the glossary. Glossary names have the form `projects/&#123;project-number-or-id&#125;/locations/&#123;location-id&#125;/glossaries/&#123;glossary-id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the glossary.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the glossary creation was finished.</td>
</tr>
<tr>
    <td><CopyableCode code="entryCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. The number of entries defined in the glossary.</td>
</tr>
<tr>
    <td><CopyableCode code="inputConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints. (id: GlossaryInputConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="languageCodesSet" /></td>
    <td><code>object</code></td>
    <td>Used with equivalent term set glossaries. (id: LanguageCodesSet)</td>
</tr>
<tr>
    <td><CopyableCode code="languagePair" /></td>
    <td><code>object</code></td>
    <td>Used with unidirectional glossaries. (id: LanguageCodePair)</td>
</tr>
<tr>
    <td><CopyableCode code="submitTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When CreateGlossary was called.</td>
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
    <td><a href="#projects_locations_glossaries_get"><CopyableCode code="projects_locations_glossaries_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a glossary. Returns NOT_FOUND, if the glossary doesn't exist.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_list"><CopyableCode code="projects_locations_glossaries_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists glossaries in a project. Returns NOT_FOUND, if the project doesn't exist.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_create"><CopyableCode code="projects_locations_glossaries_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a glossary and returns the long-running operation. Returns NOT_FOUND, if the project doesn't exist.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_patch"><CopyableCode code="projects_locations_glossaries_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a glossary. A LRO is used since the update can be async if the glossary's entry file is updated.</td>
</tr>
<tr>
    <td><a href="#projects_locations_glossaries_delete"><CopyableCode code="projects_locations_glossaries_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-glossaries_id"><code>glossaries_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a glossary, or cancels glossary construction if the glossary isn't created yet. Returns NOT_FOUND, if the glossary doesn't exist.</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_glossaries_get"
    values={[
        { label: 'projects_locations_glossaries_get', value: 'projects_locations_glossaries_get' },
        { label: 'projects_locations_glossaries_list', value: 'projects_locations_glossaries_list' }
    ]}
>
<TabItem value="projects_locations_glossaries_get">

Gets a glossary. Returns NOT_FOUND, if the glossary doesn't exist.

```sql
SELECT
name,
displayName,
endTime,
entryCount,
inputConfig,
languageCodesSet,
languagePair,
submitTime
FROM google.translate.glossaries
WHERE locations_id = '{{ locations_id }}' -- required
AND glossaries_id = '{{ glossaries_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_glossaries_list">

Lists glossaries in a project. Returns NOT_FOUND, if the project doesn't exist.

```sql
SELECT
name,
displayName,
endTime,
entryCount,
inputConfig,
languageCodesSet,
languagePair,
submitTime
FROM google.translate.glossaries
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="projects_locations_glossaries_create"
    values={[
        { label: 'projects_locations_glossaries_create', value: 'projects_locations_glossaries_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_glossaries_create">

Creates a glossary and returns the long-running operation. Returns NOT_FOUND, if the project doesn't exist.

```sql
INSERT INTO google.translate.glossaries (
data__displayName,
data__inputConfig,
data__languageCodesSet,
data__languagePair,
data__name,
locations_id,
projectsId
)
SELECT 
'{{ displayName }}',
'{{ inputConfig }}',
'{{ languageCodesSet }}',
'{{ languagePair }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}'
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
- name: glossaries
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the glossaries resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the glossaries resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The display name of the glossary.
    - name: inputConfig
      description: |
        Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.
      value:
        gcsSource:
          inputUri: "{{ inputUri }}"
    - name: languageCodesSet
      description: |
        Used with equivalent term set glossaries.
      value:
        languageCodes:
          - "{{ languageCodes }}"
    - name: languagePair
      description: |
        Used with unidirectional glossaries.
      value:
        sourceLanguageCode: "{{ sourceLanguageCode }}"
        targetLanguageCode: "{{ targetLanguageCode }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the glossary. Glossary names have the form \`projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_glossaries_patch"
    values={[
        { label: 'projects_locations_glossaries_patch', value: 'projects_locations_glossaries_patch' }
    ]}
>
<TabItem value="projects_locations_glossaries_patch">

Updates a glossary. A LRO is used since the update can be async if the glossary's entry file is updated.

```sql
UPDATE google.translate.glossaries
SET 
data__displayName = '{{ displayName }}',
data__inputConfig = '{{ inputConfig }}',
data__languageCodesSet = '{{ languageCodesSet }}',
data__languagePair = '{{ languagePair }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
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
    defaultValue="projects_locations_glossaries_delete"
    values={[
        { label: 'projects_locations_glossaries_delete', value: 'projects_locations_glossaries_delete' }
    ]}
>
<TabItem value="projects_locations_glossaries_delete">

Deletes a glossary, or cancels glossary construction if the glossary isn't created yet. Returns NOT_FOUND, if the glossary doesn't exist.

```sql
DELETE FROM google.translate.glossaries
WHERE locations_id = '{{ locations_id }}' --required
AND glossaries_id = '{{ glossaries_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
