--- 
title: placements
hide_title: false
hide_table_of_contents: false
keywords:
  - placements
  - retail
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the placements resource in the google retail service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>placements</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="placements" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.retail.placements" /></td></tr>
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
    <td><a href="#projects_locations_catalogs_placements_conversational_search"><CopyableCode code="projects_locations_catalogs_placements_conversational_search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-catalogsId"><code>catalogsId</code></a>, <a href="#parameter-placementsId"><code>placementsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Performs a conversational search. This feature is only available for users who have Conversational Search enabled.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_placements_predict"><CopyableCode code="projects_locations_catalogs_placements_predict" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-catalogsId"><code>catalogsId</code></a>, <a href="#parameter-placementsId"><code>placementsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Makes a recommendation prediction.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_placements_search"><CopyableCode code="projects_locations_catalogs_placements_search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-catalogsId"><code>catalogsId</code></a>, <a href="#parameter-placementsId"><code>placementsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Performs a search. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.</td>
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
<tr id="parameter-catalogsId">
    <td><CopyableCode code="catalogsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-placementsId">
    <td><CopyableCode code="placementsId" /></td>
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
    defaultValue="projects_locations_catalogs_placements_conversational_search"
    values={[
        { label: 'projects_locations_catalogs_placements_conversational_search', value: 'projects_locations_catalogs_placements_conversational_search' },
        { label: 'projects_locations_catalogs_placements_predict', value: 'projects_locations_catalogs_placements_predict' },
        { label: 'projects_locations_catalogs_placements_search', value: 'projects_locations_catalogs_placements_search' }
    ]}
>
<TabItem value="projects_locations_catalogs_placements_conversational_search">

Performs a conversational search. This feature is only available for users who have Conversational Search enabled.

```sql
EXEC google.retail.placements.projects_locations_catalogs_placements_conversational_search 
@locationsId='{{ locationsId }}' --required, 
@catalogsId='{{ catalogsId }}' --required, 
@placementsId='{{ placementsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"branch": "{{ branch }}", 
"conversationId": "{{ conversationId }}", 
"conversationalFilteringSpec": "{{ conversationalFilteringSpec }}", 
"pageCategories": "{{ pageCategories }}", 
"query": "{{ query }}", 
"safetySettings": "{{ safetySettings }}", 
"searchParams": "{{ searchParams }}", 
"userInfo": "{{ userInfo }}", 
"userLabels": "{{ userLabels }}", 
"visitorId": "{{ visitorId }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_catalogs_placements_predict">

Makes a recommendation prediction.

```sql
EXEC google.retail.placements.projects_locations_catalogs_placements_predict 
@locationsId='{{ locationsId }}' --required, 
@catalogsId='{{ catalogsId }}' --required, 
@placementsId='{{ placementsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}", 
"labels": "{{ labels }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"params": "{{ params }}", 
"userEvent": "{{ userEvent }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="projects_locations_catalogs_placements_search">

Performs a search. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.

```sql
EXEC google.retail.placements.projects_locations_catalogs_placements_search 
@locationsId='{{ locationsId }}' --required, 
@catalogsId='{{ catalogsId }}' --required, 
@placementsId='{{ placementsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"boostSpec": "{{ boostSpec }}", 
"branch": "{{ branch }}", 
"canonicalFilter": "{{ canonicalFilter }}", 
"conversationalSearchSpec": "{{ conversationalSearchSpec }}", 
"dynamicFacetSpec": "{{ dynamicFacetSpec }}", 
"entity": "{{ entity }}", 
"facetSpecs": "{{ facetSpecs }}", 
"filter": "{{ filter }}", 
"labels": "{{ labels }}", 
"languageCode": "{{ languageCode }}", 
"offset": {{ offset }}, 
"orderBy": "{{ orderBy }}", 
"pageCategories": "{{ pageCategories }}", 
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"personalizationSpec": "{{ personalizationSpec }}", 
"placeId": "{{ placeId }}", 
"query": "{{ query }}", 
"queryExpansionSpec": "{{ queryExpansionSpec }}", 
"regionCode": "{{ regionCode }}", 
"searchMode": "{{ searchMode }}", 
"spellCorrectionSpec": "{{ spellCorrectionSpec }}", 
"tileNavigationSpec": "{{ tileNavigationSpec }}", 
"userAttributes": "{{ userAttributes }}", 
"userInfo": "{{ userInfo }}", 
"variantRollupKeys": "{{ variantRollupKeys }}", 
"visitorId": "{{ visitorId }}"
}'
;
```
</TabItem>
</Tabs>
