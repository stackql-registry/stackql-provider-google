--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the locations resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.locations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_get"
    values={[
        { label: 'projects_locations_get', value: 'projects_locations_get' },
        { label: 'projects_locations_list', value: 'projects_locations_list' }
    ]}
>
<TabItem value="projects_locations_get">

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
    <td>Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125; </td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: "us-east1".</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_list">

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
    <td>Resource name for the location, which may vary between implementations. For example: "projects/example-project/locations/us-east1"</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125; </td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: "us-east1".</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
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
    <td><a href="#projects_locations_get"><CopyableCode code="projects_locations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_list"><CopyableCode code="projects_locations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-extra_location_types"><code>extra_location_types</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists information about the supported locations for this service.This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: Global locations: If name is empty, the method lists the public locations available to all projects. Project-specific locations: If name follows the format projects/&#123;project&#125;, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project.For gRPC and client library implementations, the resource name is passed as the name field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lookup_context"><CopyableCode code="projects_locations_lookup_context" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Looks up LLM Context for the specified resources.Note: For each resource, LookupContext retrieves up to 5 linked Business Glossary terms (definition entry links) and includes up to 25 top-level schema fields by default (when all_schema_fields is false, subject to context_budget). On wide tables with many column-level glossary terms, some linked terms may not be returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lookup_entry"><CopyableCode code="projects_locations_lookup_entry" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-aspectTypes"><code>aspectTypes</code></a>, <a href="#parameter-entry"><code>entry</code></a>, <a href="#parameter-paths"><code>paths</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Looks up an entry by name using the permission on the source system.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lookup_entry_links"><CopyableCode code="projects_locations_lookup_entry_links" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-entry"><code>entry</code></a>, <a href="#parameter-entryLinkTypes"><code>entryLinkTypes</code></a>, <a href="#parameter-entryMode"><code>entryMode</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Looks up Entry Links referencing the specified Entry.</td>
</tr>
<tr>
    <td><a href="#projects_locations_modify_entry"><CopyableCode code="projects_locations_modify_entry" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Modifies an entry using the permission on the source system.</td>
</tr>
<tr>
    <td><a href="#projects_locations_search_entries"><CopyableCode code="projects_locations_search_entries" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-contexts"><code>contexts</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-query"><code>query</code></a>, <a href="#parameter-scope"><code>scope</code></a>, <a href="#parameter-semanticSearch"><code>semanticSearch</code></a></td>
    <td>Searches for Entries matching the given query and scope.</td>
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
<tr id="parameter-aspectTypes">
    <td><CopyableCode code="aspectTypes" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-contexts">
    <td><CopyableCode code="contexts" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-entry">
    <td><CopyableCode code="entry" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-entryLinkTypes">
    <td><CopyableCode code="entryLinkTypes" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-entryMode">
    <td><CopyableCode code="entryMode" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-extra_location_types">
    <td><CopyableCode code="extra_location_types" /></td>
    <td><code>string</code></td>
    <td> (wire: extraLocationTypes)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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
<tr id="parameter-paths">
    <td><CopyableCode code="paths" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-query">
    <td><CopyableCode code="query" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-scope">
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-semanticSearch">
    <td><CopyableCode code="semanticSearch" /></td>
    <td><code>boolean</code></td>
    <td></td>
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
    defaultValue="projects_locations_get"
    values={[
        { label: 'projects_locations_get', value: 'projects_locations_get' },
        { label: 'projects_locations_list', value: 'projects_locations_list' }
    ]}
>
<TabItem value="projects_locations_get">

Gets information about a location.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.dataplex.locations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_list">

Lists information about the supported locations for this service.This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: Global locations: If name is empty, the method lists the public locations available to all projects. Project-specific locations: If name follows the format projects/&#123;project&#125;, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project.For gRPC and client library implementations, the resource name is passed as the name field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.dataplex.locations
WHERE projectsId = '{{ projectsId }}' -- required
AND extra_location_types = '{{ extra_location_types }}'
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_lookup_context"
    values={[
        { label: 'projects_locations_lookup_context', value: 'projects_locations_lookup_context' },
        { label: 'projects_locations_lookup_entry', value: 'projects_locations_lookup_entry' },
        { label: 'projects_locations_lookup_entry_links', value: 'projects_locations_lookup_entry_links' },
        { label: 'projects_locations_modify_entry', value: 'projects_locations_modify_entry' },
        { label: 'projects_locations_search_entries', value: 'projects_locations_search_entries' }
    ]}
>
<TabItem value="projects_locations_lookup_context">

Looks up LLM Context for the specified resources.Note: For each resource, LookupContext retrieves up to 5 linked Business Glossary terms (definition entry links) and includes up to 25 top-level schema fields by default (when all_schema_fields is false, subject to context_budget). On wide tables with many column-level glossary terms, some linked terms may not be returned.

```sql
EXEC google.dataplex.locations.projects_locations_lookup_context 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"options": "{{ options }}", 
"resources": "{{ resources }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_lookup_entry">

Looks up an entry by name using the permission on the source system.

```sql
EXEC google.dataplex.locations.projects_locations_lookup_entry 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@aspectTypes='{{ aspectTypes }}', 
@entry='{{ entry }}', 
@paths='{{ paths }}', 
@view='{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_lookup_entry_links">

Looks up Entry Links referencing the specified Entry.

```sql
EXEC google.dataplex.locations.projects_locations_lookup_entry_links 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@entry='{{ entry }}', 
@entryLinkTypes='{{ entryLinkTypes }}', 
@entryMode='{{ entryMode }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="projects_locations_modify_entry">

Modifies an entry using the permission on the source system.

```sql
EXEC google.dataplex.locations.projects_locations_modify_entry 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"aspectKeys": "{{ aspectKeys }}", 
"deleteMissingAspects": {{ deleteMissingAspects }}, 
"entry": "{{ entry }}", 
"updateMask": "{{ updateMask }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_search_entries">

Searches for Entries matching the given query and scope.

```sql
EXEC google.dataplex.locations.projects_locations_search_entries 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@contexts='{{ contexts }}', 
@orderBy='{{ orderBy }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@query='{{ query }}', 
@scope='{{ scope }}', 
@semanticSearch={{ semanticSearch }}
;
```
</TabItem>
</Tabs>
