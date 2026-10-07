--- 
title: target_sites
hide_title: false
hide_table_of_contents: false
keywords:
  - target_sites
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>target_sites</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="target_sites" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.target_sites" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_target_sites_get"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_get', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_get' },
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_list', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_list' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_get', value: 'projects_locations_data_stores_site_search_engine_target_sites_get' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_list', value: 'projects_locations_data_stores_site_search_engine_target_sites_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_get">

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
    <td>Output only. The fully qualified resource name of the target site. `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/siteSearchEngine/targetSites/&#123;target_site&#125;` The `target_site_id` is system-generated.</td>
</tr>
<tr>
    <td><CopyableCode code="exactMatch" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. If set to false, a uri_pattern is generated to include all pages whose address contains the provided_uri_pattern. If set to true, an uri_pattern is generated to try to be an exact match of the provided_uri_pattern or just the specific page if the provided_uri_pattern is a specific one. provided_uri_pattern is always normalized to generate the URI pattern to be used by the search engine.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>object</code></td>
    <td>Output only. Failure reason. (id: GoogleCloudDiscoveryengineV1TargetSiteFailureReason)</td>
</tr>
<tr>
    <td><CopyableCode code="generatedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Output only. This is system-generated based on the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="indexingStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Indexing status. (INDEXING_STATUS_UNSPECIFIED, PENDING, FAILED, SUCCEEDED, DELETING, CANCELLABLE, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Required. Input only. The user provided URI pattern from which the `generated_uri_pattern` is generated.</td>
</tr>
<tr>
    <td><CopyableCode code="rootDomainUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Root domain of the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="siteVerificationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Site ownership and validity verification status. (id: GoogleCloudDiscoveryengineV1SiteVerificationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the target site, e.g., whether the site is to be included or excluded. (TYPE_UNSPECIFIED, INCLUDE, EXCLUDE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The target site's last updated time.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_list">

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
    <td>Output only. The fully qualified resource name of the target site. `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/siteSearchEngine/targetSites/&#123;target_site&#125;` The `target_site_id` is system-generated.</td>
</tr>
<tr>
    <td><CopyableCode code="exactMatch" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. If set to false, a uri_pattern is generated to include all pages whose address contains the provided_uri_pattern. If set to true, an uri_pattern is generated to try to be an exact match of the provided_uri_pattern or just the specific page if the provided_uri_pattern is a specific one. provided_uri_pattern is always normalized to generate the URI pattern to be used by the search engine.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>object</code></td>
    <td>Output only. Failure reason. (id: GoogleCloudDiscoveryengineV1TargetSiteFailureReason)</td>
</tr>
<tr>
    <td><CopyableCode code="generatedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Output only. This is system-generated based on the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="indexingStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Indexing status. (INDEXING_STATUS_UNSPECIFIED, PENDING, FAILED, SUCCEEDED, DELETING, CANCELLABLE, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Required. Input only. The user provided URI pattern from which the `generated_uri_pattern` is generated.</td>
</tr>
<tr>
    <td><CopyableCode code="rootDomainUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Root domain of the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="siteVerificationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Site ownership and validity verification status. (id: GoogleCloudDiscoveryengineV1SiteVerificationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the target site, e.g., whether the site is to be included or excluded. (TYPE_UNSPECIFIED, INCLUDE, EXCLUDE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The target site's last updated time.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_get">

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
    <td>Output only. The fully qualified resource name of the target site. `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/siteSearchEngine/targetSites/&#123;target_site&#125;` The `target_site_id` is system-generated.</td>
</tr>
<tr>
    <td><CopyableCode code="exactMatch" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. If set to false, a uri_pattern is generated to include all pages whose address contains the provided_uri_pattern. If set to true, an uri_pattern is generated to try to be an exact match of the provided_uri_pattern or just the specific page if the provided_uri_pattern is a specific one. provided_uri_pattern is always normalized to generate the URI pattern to be used by the search engine.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>object</code></td>
    <td>Output only. Failure reason. (id: GoogleCloudDiscoveryengineV1TargetSiteFailureReason)</td>
</tr>
<tr>
    <td><CopyableCode code="generatedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Output only. This is system-generated based on the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="indexingStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Indexing status. (INDEXING_STATUS_UNSPECIFIED, PENDING, FAILED, SUCCEEDED, DELETING, CANCELLABLE, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Required. Input only. The user provided URI pattern from which the `generated_uri_pattern` is generated.</td>
</tr>
<tr>
    <td><CopyableCode code="rootDomainUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Root domain of the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="siteVerificationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Site ownership and validity verification status. (id: GoogleCloudDiscoveryengineV1SiteVerificationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the target site, e.g., whether the site is to be included or excluded. (TYPE_UNSPECIFIED, INCLUDE, EXCLUDE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The target site's last updated time.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_list">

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
    <td>Output only. The fully qualified resource name of the target site. `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection&#125;/dataStores/&#123;data_store&#125;/siteSearchEngine/targetSites/&#123;target_site&#125;` The `target_site_id` is system-generated.</td>
</tr>
<tr>
    <td><CopyableCode code="exactMatch" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. If set to false, a uri_pattern is generated to include all pages whose address contains the provided_uri_pattern. If set to true, an uri_pattern is generated to try to be an exact match of the provided_uri_pattern or just the specific page if the provided_uri_pattern is a specific one. provided_uri_pattern is always normalized to generate the URI pattern to be used by the search engine.</td>
</tr>
<tr>
    <td><CopyableCode code="failureReason" /></td>
    <td><code>object</code></td>
    <td>Output only. Failure reason. (id: GoogleCloudDiscoveryengineV1TargetSiteFailureReason)</td>
</tr>
<tr>
    <td><CopyableCode code="generatedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Output only. This is system-generated based on the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="indexingStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Indexing status. (INDEXING_STATUS_UNSPECIFIED, PENDING, FAILED, SUCCEEDED, DELETING, CANCELLABLE, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="providedUriPattern" /></td>
    <td><code>string</code></td>
    <td>Required. Input only. The user provided URI pattern from which the `generated_uri_pattern` is generated.</td>
</tr>
<tr>
    <td><CopyableCode code="rootDomainUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Root domain of the provided_uri_pattern.</td>
</tr>
<tr>
    <td><CopyableCode code="siteVerificationInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Site ownership and validity verification status. (id: GoogleCloudDiscoveryengineV1SiteVerificationInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the target site, e.g., whether the site is to be included or excluded. (TYPE_UNSPECIFIED, INCLUDE, EXCLUDE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The target site's last updated time.</td>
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
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_get"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_list"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Gets a list of TargetSites.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_get"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_list"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Gets a list of TargetSites.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates TargetSite in a batch.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_create"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_batch_create"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_batch_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates TargetSite in a batch.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_create"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_patch"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_patch"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_site_search_engine_target_sites_delete"><CopyableCode code="projects_locations_collections_data_stores_site_search_engine_target_sites_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a TargetSite.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_site_search_engine_target_sites_delete"><CopyableCode code="projects_locations_data_stores_site_search_engine_target_sites_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-target_sites_id"><code>target_sites_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a TargetSite.</td>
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
<tr id="parameter-target_sites_id">
    <td><CopyableCode code="target_sites_id" /></td>
    <td><code>string</code></td>
    <td> (wire: targetSitesId)</td>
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
    defaultValue="projects_locations_collections_data_stores_site_search_engine_target_sites_get"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_get', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_get' },
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_list', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_list' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_get', value: 'projects_locations_data_stores_site_search_engine_target_sites_get' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_list', value: 'projects_locations_data_stores_site_search_engine_target_sites_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_get">

Gets a TargetSite.

```sql
SELECT
name,
exactMatch,
failureReason,
generatedUriPattern,
indexingStatus,
providedUriPattern,
rootDomainUri,
siteVerificationInfo,
type,
updateTime
FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND target_sites_id = '{{ target_sites_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_list">

Gets a list of TargetSites.

```sql
SELECT
name,
exactMatch,
failureReason,
generatedUriPattern,
indexingStatus,
providedUriPattern,
rootDomainUri,
siteVerificationInfo,
type,
updateTime
FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_get">

Gets a TargetSite.

```sql
SELECT
name,
exactMatch,
failureReason,
generatedUriPattern,
indexingStatus,
providedUriPattern,
rootDomainUri,
siteVerificationInfo,
type,
updateTime
FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND target_sites_id = '{{ target_sites_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_list">

Gets a list of TargetSites.

```sql
SELECT
name,
exactMatch,
failureReason,
generatedUriPattern,
indexingStatus,
providedUriPattern,
rootDomainUri,
siteVerificationInfo,
type,
updateTime
FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create' },
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_create', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_create' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_batch_create', value: 'projects_locations_data_stores_site_search_engine_target_sites_batch_create' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_create', value: 'projects_locations_data_stores_site_search_engine_target_sites_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_batch_create">

Creates TargetSite in a batch.

```sql
INSERT INTO google.discoveryengine.target_sites (
data__requests,
locations_id,
collections_id,
data_stores_id,
projectsId
)
SELECT 
'{{ requests }}',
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
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_create">

Creates a TargetSite.

```sql
INSERT INTO google.discoveryengine.target_sites (
data__exactMatch,
data__providedUriPattern,
data__type,
locations_id,
collections_id,
data_stores_id,
projectsId
)
SELECT 
{{ exactMatch }},
'{{ providedUriPattern }}',
'{{ type }}',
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
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_batch_create">

Creates TargetSite in a batch.

```sql
INSERT INTO google.discoveryengine.target_sites (
data__requests,
locations_id,
data_stores_id,
projectsId
)
SELECT 
'{{ requests }}',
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
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_create">

Creates a TargetSite.

```sql
INSERT INTO google.discoveryengine.target_sites (
data__exactMatch,
data__providedUriPattern,
data__type,
locations_id,
data_stores_id,
projectsId
)
SELECT 
{{ exactMatch }},
'{{ providedUriPattern }}',
'{{ type }}',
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
- name: target_sites
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the target_sites resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the target_sites resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the target_sites resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the target_sites resource.
    - name: requests
      description: |
        Required. The request message specifying the resources to create. A maximum of 20 TargetSites can be created in a batch.
      value:
        - parent: "{{ parent }}"
          targetSite:
            exactMatch: {{ exactMatch }}
            failureReason:
              quotaFailure:
                totalRequiredQuota: "{{ totalRequiredQuota }}"
            generatedUriPattern: "{{ generatedUriPattern }}"
            indexingStatus: "{{ indexingStatus }}"
            name: "{{ name }}"
            providedUriPattern: "{{ providedUriPattern }}"
            rootDomainUri: "{{ rootDomainUri }}"
            siteVerificationInfo:
              siteVerificationState: "{{ siteVerificationState }}"
              verifyTime: "{{ verifyTime }}"
            type: "{{ type }}"
            updateTime: "{{ updateTime }}"
    - name: exactMatch
      value: {{ exactMatch }}
      description: |
        Immutable. If set to false, a uri_pattern is generated to include all pages whose address contains the provided_uri_pattern. If set to true, an uri_pattern is generated to try to be an exact match of the provided_uri_pattern or just the specific page if the provided_uri_pattern is a specific one. provided_uri_pattern is always normalized to generate the URI pattern to be used by the search engine.
    - name: providedUriPattern
      value: "{{ providedUriPattern }}"
      description: |
        Required. Input only. The user provided URI pattern from which the \`generated_uri_pattern\` is generated.
    - name: type
      value: "{{ type }}"
      description: |
        The type of the target site, e.g., whether the site is to be included or excluded.
      valid_values: ['TYPE_UNSPECIFIED', 'INCLUDE', 'EXCLUDE']
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_site_search_engine_target_sites_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_patch', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_patch' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_patch', value: 'projects_locations_data_stores_site_search_engine_target_sites_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_patch">

Updates a TargetSite.

```sql
UPDATE google.discoveryengine.target_sites
SET 
data__exactMatch = {{ exactMatch }},
data__providedUriPattern = '{{ providedUriPattern }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND target_sites_id = '{{ target_sites_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_patch">

Updates a TargetSite.

```sql
UPDATE google.discoveryengine.target_sites
SET 
data__exactMatch = {{ exactMatch }},
data__providedUriPattern = '{{ providedUriPattern }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND target_sites_id = '{{ target_sites_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="projects_locations_collections_data_stores_site_search_engine_target_sites_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_site_search_engine_target_sites_delete', value: 'projects_locations_collections_data_stores_site_search_engine_target_sites_delete' },
        { label: 'projects_locations_data_stores_site_search_engine_target_sites_delete', value: 'projects_locations_data_stores_site_search_engine_target_sites_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_site_search_engine_target_sites_delete">

Deletes a TargetSite.

```sql
DELETE FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND target_sites_id = '{{ target_sites_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_site_search_engine_target_sites_delete">

Deletes a TargetSite.

```sql
DELETE FROM google.discoveryengine.target_sites
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND target_sites_id = '{{ target_sites_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
