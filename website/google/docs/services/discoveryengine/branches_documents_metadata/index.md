--- 
title: branches_documents_metadata
hide_title: false
hide_table_of_contents: false
keywords:
  - branches_documents_metadata
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the branches_documents_metadata resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>branches_documents_metadata</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="branches_documents_metadata" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.branches_documents_metadata" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_branches_batch_get_documents_metadata"
    values={[
        { label: 'projects_locations_collections_data_stores_branches_batch_get_documents_metadata', value: 'projects_locations_collections_data_stores_branches_batch_get_documents_metadata' },
        { label: 'projects_locations_data_stores_branches_batch_get_documents_metadata', value: 'projects_locations_data_stores_branches_batch_get_documents_metadata' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_branches_batch_get_documents_metadata">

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
    <td><CopyableCode code="documentsMetadata" /></td>
    <td><code>array</code></td>
    <td>The metadata of the Documents.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_branches_batch_get_documents_metadata">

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
    <td><CopyableCode code="documentsMetadata" /></td>
    <td><code>array</code></td>
    <td>The metadata of the Documents.</td>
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
    <td><a href="#projects_locations_collections_data_stores_branches_batch_get_documents_metadata"><CopyableCode code="projects_locations_collections_data_stores_branches_batch_get_documents_metadata" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-branches_id"><code>branches_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-matcher.fhir_matcher.fhir_resources"><code>matcher.fhir_matcher.fhir_resources</code></a>, <a href="#parameter-matcher.uris_matcher.uris"><code>matcher.uris_matcher.uris</code></a></td>
    <td>Gets index freshness metadata for Documents. Supported for website search only.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_branches_batch_get_documents_metadata"><CopyableCode code="projects_locations_data_stores_branches_batch_get_documents_metadata" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-branches_id"><code>branches_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-matcher.fhir_matcher.fhir_resources"><code>matcher.fhir_matcher.fhir_resources</code></a>, <a href="#parameter-matcher.uris_matcher.uris"><code>matcher.uris_matcher.uris</code></a></td>
    <td>Gets index freshness metadata for Documents. Supported for website search only.</td>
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
<tr id="parameter-branches_id">
    <td><CopyableCode code="branches_id" /></td>
    <td><code>string</code></td>
    <td> (wire: branchesId)</td>
</tr>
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
<tr id="parameter-matcher.fhir_matcher.fhir_resources">
    <td><CopyableCode code="matcher.fhir_matcher.fhir_resources" /></td>
    <td><code>string</code></td>
    <td> (wire: matcher.fhirMatcher.fhirResources)</td>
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
    defaultValue="projects_locations_collections_data_stores_branches_batch_get_documents_metadata"
    values={[
        { label: 'projects_locations_collections_data_stores_branches_batch_get_documents_metadata', value: 'projects_locations_collections_data_stores_branches_batch_get_documents_metadata' },
        { label: 'projects_locations_data_stores_branches_batch_get_documents_metadata', value: 'projects_locations_data_stores_branches_batch_get_documents_metadata' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_branches_batch_get_documents_metadata">

Gets index freshness metadata for Documents. Supported for website search only.

```sql
SELECT
documentsMetadata
FROM google.discoveryengine.branches_documents_metadata
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND branches_id = '{{ branches_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND matcher.fhir_matcher.fhir_resources = '{{ matcher.fhir_matcher.fhir_resources }}'
AND matcher.uris_matcher.uris = '{{ matcher.uris_matcher.uris }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_branches_batch_get_documents_metadata">

Gets index freshness metadata for Documents. Supported for website search only.

```sql
SELECT
documentsMetadata
FROM google.discoveryengine.branches_documents_metadata
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND branches_id = '{{ branches_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND matcher.fhir_matcher.fhir_resources = '{{ matcher.fhir_matcher.fhir_resources }}'
AND matcher.uris_matcher.uris = '{{ matcher.uris_matcher.uris }}'
;
```
</TabItem>
</Tabs>
