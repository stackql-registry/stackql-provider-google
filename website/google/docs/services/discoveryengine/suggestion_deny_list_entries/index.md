--- 
title: suggestion_deny_list_entries
hide_title: false
hide_table_of_contents: false
keywords:
  - suggestion_deny_list_entries
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the suggestion_deny_list_entries resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>suggestion_deny_list_entries</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="suggestion_deny_list_entries" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.suggestion_deny_list_entries" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#projects_locations_collections_data_stores_suggestion_deny_list_entries_import"><CopyableCode code="projects_locations_collections_data_stores_suggestion_deny_list_entries_import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports all SuggestionDenyListEntry for a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_suggestion_deny_list_entries_purge"><CopyableCode code="projects_locations_collections_data_stores_suggestion_deny_list_entries_purge" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Permanently deletes all SuggestionDenyListEntry for a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_suggestion_deny_list_entries_import"><CopyableCode code="projects_locations_data_stores_suggestion_deny_list_entries_import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports all SuggestionDenyListEntry for a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_suggestion_deny_list_entries_purge"><CopyableCode code="projects_locations_data_stores_suggestion_deny_list_entries_purge" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Permanently deletes all SuggestionDenyListEntry for a DataStore.</td>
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
<tr id="parameter-collectionsId">
    <td><CopyableCode code="collectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-dataStoresId">
    <td><CopyableCode code="dataStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_collections_data_stores_suggestion_deny_list_entries_import"
    values={[
        { label: 'projects_locations_collections_data_stores_suggestion_deny_list_entries_import', value: 'projects_locations_collections_data_stores_suggestion_deny_list_entries_import' },
        { label: 'projects_locations_collections_data_stores_suggestion_deny_list_entries_purge', value: 'projects_locations_collections_data_stores_suggestion_deny_list_entries_purge' },
        { label: 'projects_locations_data_stores_suggestion_deny_list_entries_import', value: 'projects_locations_data_stores_suggestion_deny_list_entries_import' },
        { label: 'projects_locations_data_stores_suggestion_deny_list_entries_purge', value: 'projects_locations_data_stores_suggestion_deny_list_entries_purge' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_suggestion_deny_list_entries_import">

Imports all SuggestionDenyListEntry for a DataStore.

```sql
EXEC google.discoveryengine.suggestion_deny_list_entries.projects_locations_collections_data_stores_suggestion_deny_list_entries_import 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"gcsSource": "{{ gcsSource }}", 
"inlineSource": "{{ inlineSource }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_suggestion_deny_list_entries_purge">

Permanently deletes all SuggestionDenyListEntry for a DataStore.

```sql
EXEC google.discoveryengine.suggestion_deny_list_entries.projects_locations_collections_data_stores_suggestion_deny_list_entries_purge 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_suggestion_deny_list_entries_import">

Imports all SuggestionDenyListEntry for a DataStore.

```sql
EXEC google.discoveryengine.suggestion_deny_list_entries.projects_locations_data_stores_suggestion_deny_list_entries_import 
@locationsId='{{ locationsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"gcsSource": "{{ gcsSource }}", 
"inlineSource": "{{ inlineSource }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_suggestion_deny_list_entries_purge">

Permanently deletes all SuggestionDenyListEntry for a DataStore.

```sql
EXEC google.discoveryengine.suggestion_deny_list_entries.projects_locations_data_stores_suggestion_deny_list_entries_purge 
@locationsId='{{ locationsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
