--- 
title: sitemaps
hide_title: false
hide_table_of_contents: false
keywords:
  - sitemaps
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sitemaps resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sitemaps</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sitemaps" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.sitemaps" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch', value: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch' },
        { label: 'projects_locations_data_stores_site_search_engine_sitemaps_fetch', value: 'projects_locations_data_stores_site_search_engine_sitemaps_fetch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch">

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
    <td><CopyableCode code="sitemapsMetadata" /></td>
    <td><code>array</code></td>
    <td>List of Sitemaps fetched.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_sitemaps_fetch">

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
    <td><CopyableCode code="sitemapsMetadata" /></td>
    <td><code>array</code></td>
    <td>List of Sitemaps fetched.</td>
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
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-matcher.uris_matcher.uris"><code>matcher.uris_matcher.uris</code></a></td>
    <td>Fetch Sitemaps in a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_sitemaps_fetch"><CopyableCode code="projects_locations_data_stores_site_search_engine_sitemaps_fetch" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-matcher.uris_matcher.uris"><code>matcher.uris_matcher.uris</code></a></td>
    <td>Fetch Sitemaps in a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_sitemaps_create"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_sitemaps_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Sitemap.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_sitemaps_create"><CopyableCode code="projects_locations_data_stores_site_search_engine_sitemaps_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Sitemap.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_sitemaps_delete"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_sitemaps_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sitemaps_id"><code>sitemaps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Sitemap.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_sitemaps_delete"><CopyableCode code="projects_locations_data_stores_site_search_engine_sitemaps_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-sitemaps_id"><code>sitemaps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Sitemap.</td>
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
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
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
<tr id="parameter-sitemaps_id">
    <td><CopyableCode code="sitemaps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sitemapsId)</td>
</tr>
<tr id="parameter-matcher.uris_matcher.uris">
    <td><CopyableCode code="matcher.uris_matcher.uris" /></td>
    <td><code>string</code></td>
    <td> (wire: matcher.urisMatcher.uris)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch', value: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch' },
        { label: 'projects_locations_data_stores_site_search_engine_sitemaps_fetch', value: 'projects_locations_data_stores_site_search_engine_sitemaps_fetch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_sitemaps_fetch">

Fetch Sitemaps in a DataStore.

```sql
SELECT
sitemapsMetadata
FROM google.discoveryengine.sitemaps
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND matcher.uris_matcher.uris = '{{ matcher.uris_matcher.uris }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_sitemaps_fetch">

Fetch Sitemaps in a DataStore.

```sql
SELECT
sitemapsMetadata
FROM google.discoveryengine.sitemaps
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND matcher.uris_matcher.uris = '{{ matcher.uris_matcher.uris }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_sitemaps_create"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_create', value: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_create' },
        { label: 'projects_locations_data_stores_site_search_engine_sitemaps_create', value: 'projects_locations_data_stores_site_search_engine_sitemaps_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_sitemaps_create">

Creates a Sitemap.

```sql
INSERT INTO google.discoveryengine.sitemaps (
data__uri,
locations_id,
collections_id,
data_stores_id,
projectsId
)
SELECT 
'{{ uri }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ data_stores_id }}',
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
<TabItem value="projects_locations_data_stores_site_search_engine_sitemaps_create">

Creates a Sitemap.

```sql
INSERT INTO google.discoveryengine.sitemaps (
data__uri,
locations_id,
data_stores_id,
projectsId
)
SELECT 
'{{ uri }}',
'{{ locations_id }}',
'{{ data_stores_id }}',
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
- name: sitemaps
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the sitemaps resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the sitemaps resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the sitemaps resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the sitemaps resource.
    - name: uri
      value: "{{ uri }}"
      description: |
        Public URI for the sitemap, e.g. \`www.example.com/sitemap.xml\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_sitemaps_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_delete', value: 'projects_locations_collections_data_stores_site_search_engine_sitemaps_delete' },
        { label: 'projects_locations_data_stores_site_search_engine_sitemaps_delete', value: 'projects_locations_data_stores_site_search_engine_sitemaps_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_sitemaps_delete">

Deletes a Sitemap.

```sql
DELETE FROM google.discoveryengine.sitemaps
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sitemaps_id = '{{ sitemaps_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_sitemaps_delete">

Deletes a Sitemap.

```sql
DELETE FROM google.discoveryengine.sitemaps
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND sitemaps_id = '{{ sitemaps_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
