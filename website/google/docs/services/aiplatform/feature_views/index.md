--- 
title: feature_views
hide_title: false
hide_table_of_contents: false
keywords:
  - feature_views
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the feature_views resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>feature_views</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="feature_views" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.feature_views" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td>Identifier. Name of the FeatureView. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featureOnlineStores/&#123;feature_online_store&#125;/featureViews/&#123;feature_view&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQuerySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Configures how data is supposed to be extracted from a BigQuery source to be loaded onto the FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewBigQuerySource)</td>
</tr>
<tr>
    <td><CopyableCode code="bigtableMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata containing information about the Cloud Bigtable. (id: GoogleCloudAiplatformV1FeatureViewBigtableMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this FeatureView was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="featureRegistrySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Configures the features from a Feature Registry source that need to be loaded onto the FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewFeatureRegistrySource)</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for index preparation for vector search. It contains the required configurations to create an index from source data, so that approximate nearest neighbor (a.k.a ANN) algorithms search can be performed during online serving. (id: GoogleCloudAiplatformV1FeatureViewIndexConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your FeatureViews. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one FeatureOnlineStore(System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="optimizedConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for FeatureView created under Optimized FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewOptimizedConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountEmail" /></td>
    <td><code>string</code></td>
    <td>Output only. A Service Account unique to this FeatureView. The role bigquery.dataViewer should be granted to this service account to allow Vertex AI Feature Store to sync data to the online store.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgentType" /></td>
    <td><code>string</code></td>
    <td>Optional. Service agent type used during data sync. By default, the Vertex AI Service Agent is used. When using an IAM Policy to isolate this FeatureView within a project, a separate service account should be provisioned by setting this field to `SERVICE_AGENT_TYPE_FEATURE_VIEW`. This will generate a separate service account to access the BigQuery source table. (SERVICE_AGENT_TYPE_UNSPECIFIED, SERVICE_AGENT_TYPE_PROJECT, SERVICE_AGENT_TYPE_FEATURE_VIEW)</td>
</tr>
<tr>
    <td><CopyableCode code="syncConfig" /></td>
    <td><code>object</code></td>
    <td>Configures when data is to be synced/updated for this FeatureView. At the end of the sync the latest featureValues for each entityId of this FeatureView are made ready for online serving. (id: GoogleCloudAiplatformV1FeatureViewSyncConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this FeatureView was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vertexRagSource" /></td>
    <td><code>object</code></td>
    <td>Optional. The Vertex RAG Source that the FeatureView is linked to. (id: GoogleCloudAiplatformV1FeatureViewVertexRagSource)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. Name of the FeatureView. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featureOnlineStores/&#123;feature_online_store&#125;/featureViews/&#123;feature_view&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="bigQuerySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Configures how data is supposed to be extracted from a BigQuery source to be loaded onto the FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewBigQuerySource)</td>
</tr>
<tr>
    <td><CopyableCode code="bigtableMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata containing information about the Cloud Bigtable. (id: GoogleCloudAiplatformV1FeatureViewBigtableMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this FeatureView was created.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="featureRegistrySource" /></td>
    <td><code>object</code></td>
    <td>Optional. Configures the features from a Feature Registry source that need to be loaded onto the FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewFeatureRegistrySource)</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for index preparation for vector search. It contains the required configurations to create an index from source data, so that approximate nearest neighbor (a.k.a ANN) algorithms search can be performed during online serving. (id: GoogleCloudAiplatformV1FeatureViewIndexConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your FeatureViews. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one FeatureOnlineStore(System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="optimizedConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for FeatureView created under Optimized FeatureOnlineStore. (id: GoogleCloudAiplatformV1FeatureViewOptimizedConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountEmail" /></td>
    <td><code>string</code></td>
    <td>Output only. A Service Account unique to this FeatureView. The role bigquery.dataViewer should be granted to this service account to allow Vertex AI Feature Store to sync data to the online store.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAgentType" /></td>
    <td><code>string</code></td>
    <td>Optional. Service agent type used during data sync. By default, the Vertex AI Service Agent is used. When using an IAM Policy to isolate this FeatureView within a project, a separate service account should be provisioned by setting this field to `SERVICE_AGENT_TYPE_FEATURE_VIEW`. This will generate a separate service account to access the BigQuery source table. (SERVICE_AGENT_TYPE_UNSPECIFIED, SERVICE_AGENT_TYPE_PROJECT, SERVICE_AGENT_TYPE_FEATURE_VIEW)</td>
</tr>
<tr>
    <td><CopyableCode code="syncConfig" /></td>
    <td><code>object</code></td>
    <td>Configures when data is to be synced/updated for this FeatureView. At the end of the sync the latest featureValues for each entityId of this FeatureView are made ready for online serving. (id: GoogleCloudAiplatformV1FeatureViewSyncConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this FeatureView was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="vertexRagSource" /></td>
    <td><code>object</code></td>
    <td>Optional. The Vertex RAG Source that the FeatureView is linked to. (id: GoogleCloudAiplatformV1FeatureViewVertexRagSource)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_online_stores_id"><code>feature_online_stores_id</code></a>, <a href="#parameter-feature_views_id"><code>feature_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single FeatureView.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_online_stores_id"><code>feature_online_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists FeatureViews in a given FeatureOnlineStore.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_online_stores_id"><code>feature_online_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feature_view_id"><code>feature_view_id</code></a>, <a href="#parameter-run_sync_immediately"><code>run_sync_immediately</code></a></td>
    <td>Creates a new FeatureView in a given FeatureOnlineStore.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_online_stores_id"><code>feature_online_stores_id</code></a>, <a href="#parameter-feature_views_id"><code>feature_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single FeatureView.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_online_stores_id"><code>feature_online_stores_id</code></a>, <a href="#parameter-feature_views_id"><code>feature_views_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single FeatureView.</td>
</tr>
<tr>
    <td><a href="#direct_write"><CopyableCode code="direct_write" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureOnlineStoresId"><code>featureOnlineStoresId</code></a>, <a href="#parameter-featureViewsId"><code>featureViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Bidirectional streaming RPC to directly write to feature values in a feature view. Requests may not have a one-to-one mapping to responses and responses may be returned out-of-order to reduce latency.</td>
</tr>
<tr>
    <td><a href="#fetch_feature_values"><CopyableCode code="fetch_feature_values" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureOnlineStoresId"><code>featureOnlineStoresId</code></a>, <a href="#parameter-featureViewsId"><code>featureViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetch feature values under a FeatureView.</td>
</tr>
<tr>
    <td><a href="#generate_fetch_access_token"><CopyableCode code="generate_fetch_access_token" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureOnlineStoresId"><code>featureOnlineStoresId</code></a>, <a href="#parameter-featureViewsId"><code>featureViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>RPC to generate an access token for the given feature view. FeatureViews under the same FeatureOnlineStore share the same access token.</td>
</tr>
<tr>
    <td><a href="#search_nearest_entities"><CopyableCode code="search_nearest_entities" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureOnlineStoresId"><code>featureOnlineStoresId</code></a>, <a href="#parameter-featureViewsId"><code>featureViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Search the nearest entities under a FeatureView. Search only works for indexable feature view; if a feature view isn't indexable, returns Invalid argument response.</td>
</tr>
<tr>
    <td><a href="#sync"><CopyableCode code="sync" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureOnlineStoresId"><code>featureOnlineStoresId</code></a>, <a href="#parameter-featureViewsId"><code>featureViewsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Triggers on-demand sync for the FeatureView.</td>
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
<tr id="parameter-featureOnlineStoresId">
    <td><CopyableCode code="featureOnlineStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-featureViewsId">
    <td><CopyableCode code="featureViewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-feature_online_stores_id">
    <td><CopyableCode code="feature_online_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureOnlineStoresId)</td>
</tr>
<tr id="parameter-feature_views_id">
    <td><CopyableCode code="feature_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureViewsId)</td>
</tr>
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
<tr id="parameter-feature_view_id">
    <td><CopyableCode code="feature_view_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureViewId)</td>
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
<tr id="parameter-run_sync_immediately">
    <td><CopyableCode code="run_sync_immediately" /></td>
    <td><code>boolean</code></td>
    <td> (wire: runSyncImmediately)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single FeatureView.

```sql
SELECT
name,
bigQuerySource,
bigtableMetadata,
createTime,
etag,
featureRegistrySource,
indexConfig,
labels,
optimizedConfig,
satisfiesPzi,
satisfiesPzs,
serviceAccountEmail,
serviceAgentType,
syncConfig,
updateTime,
vertexRagSource
FROM google.aiplatform.feature_views
WHERE locations_id = '{{ locations_id }}' -- required
AND feature_online_stores_id = '{{ feature_online_stores_id }}' -- required
AND feature_views_id = '{{ feature_views_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists FeatureViews in a given FeatureOnlineStore.

```sql
SELECT
name,
bigQuerySource,
bigtableMetadata,
createTime,
etag,
featureRegistrySource,
indexConfig,
labels,
optimizedConfig,
satisfiesPzi,
satisfiesPzs,
serviceAccountEmail,
serviceAgentType,
syncConfig,
updateTime,
vertexRagSource
FROM google.aiplatform.feature_views
WHERE locations_id = '{{ locations_id }}' -- required
AND feature_online_stores_id = '{{ feature_online_stores_id }}' -- required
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new FeatureView in a given FeatureOnlineStore.

```sql
INSERT INTO google.aiplatform.feature_views (
data__bigQuerySource,
data__etag,
data__featureRegistrySource,
data__indexConfig,
data__labels,
data__name,
data__optimizedConfig,
data__serviceAgentType,
data__syncConfig,
data__vertexRagSource,
locations_id,
feature_online_stores_id,
projectsId,
feature_view_id,
run_sync_immediately
)
SELECT 
'{{ bigQuerySource }}',
'{{ etag }}',
'{{ featureRegistrySource }}',
'{{ indexConfig }}',
'{{ labels }}',
'{{ name }}',
'{{ optimizedConfig }}',
'{{ serviceAgentType }}',
'{{ syncConfig }}',
'{{ vertexRagSource }}',
'{{ locations_id }}',
'{{ feature_online_stores_id }}',
'{{ projectsId }}',
'{{ feature_view_id }}',
'{{ run_sync_immediately }}'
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
- name: feature_views
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the feature_views resource.
    - name: feature_online_stores_id
      value: "{{ feature_online_stores_id }}"
      description: Required parameter for the feature_views resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the feature_views resource.
    - name: bigQuerySource
      description: |
        Optional. Configures how data is supposed to be extracted from a BigQuery source to be loaded onto the FeatureOnlineStore.
      value:
        entityIdColumns:
          - "{{ entityIdColumns }}"
        uri: "{{ uri }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: featureRegistrySource
      description: |
        Optional. Configures the features from a Feature Registry source that need to be loaded onto the FeatureOnlineStore.
      value:
        featureGroups:
          - featureGroupId: "{{ featureGroupId }}"
            featureIds: "{{ featureIds }}"
        projectNumber: "{{ projectNumber }}"
    - name: indexConfig
      description: |
        Optional. Configuration for index preparation for vector search. It contains the required configurations to create an index from source data, so that approximate nearest neighbor (a.k.a ANN) algorithms search can be performed during online serving.
      value:
        bruteForceConfig: "{{ bruteForceConfig }}"
        crowdingColumn: "{{ crowdingColumn }}"
        distanceMeasureType: "{{ distanceMeasureType }}"
        embeddingColumn: "{{ embeddingColumn }}"
        embeddingDimension: {{ embeddingDimension }}
        filterColumns:
          - "{{ filterColumns }}"
        treeAhConfig:
          leafNodeEmbeddingCount: "{{ leafNodeEmbeddingCount }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels with user-defined metadata to organize your FeatureViews. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one FeatureOnlineStore(System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the FeatureView. Format: \`projects/{project}/locations/{location}/featureOnlineStores/{feature_online_store}/featureViews/{feature_view}\`
    - name: optimizedConfig
      description: |
        Optional. Configuration for FeatureView created under Optimized FeatureOnlineStore.
      value:
        automaticResources:
          maxReplicaCount: {{ maxReplicaCount }}
          minReplicaCount: {{ minReplicaCount }}
    - name: serviceAgentType
      value: "{{ serviceAgentType }}"
      description: |
        Optional. Service agent type used during data sync. By default, the Vertex AI Service Agent is used. When using an IAM Policy to isolate this FeatureView within a project, a separate service account should be provisioned by setting this field to \`SERVICE_AGENT_TYPE_FEATURE_VIEW\`. This will generate a separate service account to access the BigQuery source table.
      valid_values: ['SERVICE_AGENT_TYPE_UNSPECIFIED', 'SERVICE_AGENT_TYPE_PROJECT', 'SERVICE_AGENT_TYPE_FEATURE_VIEW']
    - name: syncConfig
      description: |
        Configures when data is to be synced/updated for this FeatureView. At the end of the sync the latest featureValues for each entityId of this FeatureView are made ready for online serving.
      value:
        continuous: {{ continuous }}
        cron: "{{ cron }}"
    - name: vertexRagSource
      description: |
        Optional. The Vertex RAG Source that the FeatureView is linked to.
      value:
        ragCorpusId: "{{ ragCorpusId }}"
        uri: "{{ uri }}"
    - name: feature_view_id
      value: "{{ feature_view_id }}"
    - name: run_sync_immediately
      value: {{ run_sync_immediately }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the parameters of a single FeatureView.

```sql
UPDATE google.aiplatform.feature_views
SET 
data__bigQuerySource = '{{ bigQuerySource }}',
data__etag = '{{ etag }}',
data__featureRegistrySource = '{{ featureRegistrySource }}',
data__indexConfig = '{{ indexConfig }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__optimizedConfig = '{{ optimizedConfig }}',
data__serviceAgentType = '{{ serviceAgentType }}',
data__syncConfig = '{{ syncConfig }}',
data__vertexRagSource = '{{ vertexRagSource }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND feature_online_stores_id = '{{ feature_online_stores_id }}' --required
AND feature_views_id = '{{ feature_views_id }}' --required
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single FeatureView.

```sql
DELETE FROM google.aiplatform.feature_views
WHERE locations_id = '{{ locations_id }}' --required
AND feature_online_stores_id = '{{ feature_online_stores_id }}' --required
AND feature_views_id = '{{ feature_views_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="direct_write"
    values={[
        { label: 'direct_write', value: 'direct_write' },
        { label: 'fetch_feature_values', value: 'fetch_feature_values' },
        { label: 'generate_fetch_access_token', value: 'generate_fetch_access_token' },
        { label: 'search_nearest_entities', value: 'search_nearest_entities' },
        { label: 'sync', value: 'sync' }
    ]}
>
<TabItem value="direct_write">

Bidirectional streaming RPC to directly write to feature values in a feature view. Requests may not have a one-to-one mapping to responses and responses may be returned out-of-order to reduce latency.

```sql
EXEC google.aiplatform.feature_views.direct_write 
@locationsId='{{ locationsId }}' --required, 
@featureOnlineStoresId='{{ featureOnlineStoresId }}' --required, 
@featureViewsId='{{ featureViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"dataKeyAndFeatureValues": "{{ dataKeyAndFeatureValues }}"
}'
;
```
</TabItem>
<TabItem value="fetch_feature_values">

Fetch feature values under a FeatureView.

```sql
EXEC google.aiplatform.feature_views.fetch_feature_values 
@locationsId='{{ locationsId }}' --required, 
@featureOnlineStoresId='{{ featureOnlineStoresId }}' --required, 
@featureViewsId='{{ featureViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"dataFormat": "{{ dataFormat }}", 
"dataKey": "{{ dataKey }}"
}'
;
```
</TabItem>
<TabItem value="generate_fetch_access_token">

RPC to generate an access token for the given feature view. FeatureViews under the same FeatureOnlineStore share the same access token.

```sql
EXEC google.aiplatform.feature_views.generate_fetch_access_token 
@locationsId='{{ locationsId }}' --required, 
@featureOnlineStoresId='{{ featureOnlineStoresId }}' --required, 
@featureViewsId='{{ featureViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="search_nearest_entities">

Search the nearest entities under a FeatureView. Search only works for indexable feature view; if a feature view isn't indexable, returns Invalid argument response.

```sql
EXEC google.aiplatform.feature_views.search_nearest_entities 
@locationsId='{{ locationsId }}' --required, 
@featureOnlineStoresId='{{ featureOnlineStoresId }}' --required, 
@featureViewsId='{{ featureViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"query": "{{ query }}", 
"returnFullEntity": {{ returnFullEntity }}
}'
;
```
</TabItem>
<TabItem value="sync">

Triggers on-demand sync for the FeatureView.

```sql
EXEC google.aiplatform.feature_views.sync 
@locationsId='{{ locationsId }}' --required, 
@featureOnlineStoresId='{{ featureOnlineStoresId }}' --required, 
@featureViewsId='{{ featureViewsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
