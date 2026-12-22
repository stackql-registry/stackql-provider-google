--- 
title: features
hide_title: false
hide_table_of_contents: false
keywords:
  - features
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the features resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>features</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="features" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.features" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_featurestores_entity_types_features_get"
    values={[
        { label: 'projects_locations_featurestores_entity_types_features_get', value: 'projects_locations_featurestores_entity_types_features_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_featurestores_entity_types_features_list', value: 'projects_locations_featurestores_entity_types_features_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_featurestores_entity_types_features_get">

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
    <td>Immutable. Name of the Feature. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featurestores/&#123;featurestore&#125;/entityTypes/&#123;entity_type&#125;/features/&#123;feature&#125;` `projects/&#123;project&#125;/locations/&#123;location&#125;/featureGroups/&#123;feature_group&#125;/features/&#123;feature&#125;` The last part feature is assigned by the client. The feature can be up to 64 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscore(_), and ASCII digits 0-9 starting with a letter. The value will be unique given an entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Feature.</td>
</tr>
<tr>
    <td><CopyableCode code="disableMonitoring" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Only applicable for Vertex AI Feature Store (Legacy). If not set, use the monitoring_config defined for the EntityType this Feature belongs to. Only Features with type (Feature.ValueType) BOOL, STRING, DOUBLE or INT64 can enable monitoring. If set to true, all types of data monitoring are disabled despite the config on EntityType.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your Features. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one Feature (System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatsAnomalies" /></td>
    <td><code>array</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). The list of historical stats and anomalies with specified objectives.</td>
</tr>
<tr>
    <td><CopyableCode code="pointOfContact" /></td>
    <td><code>string</code></td>
    <td>Entity responsible for maintaining this feature. Can be comma separated list of email addresses or URIs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Immutable. Only applicable for Vertex AI Feature Store (Legacy). Type of Feature value. (VALUE_TYPE_UNSPECIFIED, BOOL, BOOL_ARRAY, DOUBLE, DOUBLE_ARRAY, INT64, INT64_ARRAY, STRING, STRING_ARRAY, BYTES, STRUCT)</td>
</tr>
<tr>
    <td><CopyableCode code="versionColumnName" /></td>
    <td><code>string</code></td>
    <td>Only applicable for Vertex AI Feature Store. The name of the BigQuery Table/View column hosting data for this version. If no value is provided, will use feature_id.</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Immutable. Name of the Feature. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featurestores/&#123;featurestore&#125;/entityTypes/&#123;entity_type&#125;/features/&#123;feature&#125;` `projects/&#123;project&#125;/locations/&#123;location&#125;/featureGroups/&#123;feature_group&#125;/features/&#123;feature&#125;` The last part feature is assigned by the client. The feature can be up to 64 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscore(_), and ASCII digits 0-9 starting with a letter. The value will be unique given an entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Feature.</td>
</tr>
<tr>
    <td><CopyableCode code="disableMonitoring" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Only applicable for Vertex AI Feature Store (Legacy). If not set, use the monitoring_config defined for the EntityType this Feature belongs to. Only Features with type (Feature.ValueType) BOOL, STRING, DOUBLE or INT64 can enable monitoring. If set to true, all types of data monitoring are disabled despite the config on EntityType.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your Features. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one Feature (System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatsAnomalies" /></td>
    <td><code>array</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). The list of historical stats and anomalies with specified objectives.</td>
</tr>
<tr>
    <td><CopyableCode code="pointOfContact" /></td>
    <td><code>string</code></td>
    <td>Entity responsible for maintaining this feature. Can be comma separated list of email addresses or URIs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Immutable. Only applicable for Vertex AI Feature Store (Legacy). Type of Feature value. (VALUE_TYPE_UNSPECIFIED, BOOL, BOOL_ARRAY, DOUBLE, DOUBLE_ARRAY, INT64, INT64_ARRAY, STRING, STRING_ARRAY, BYTES, STRUCT)</td>
</tr>
<tr>
    <td><CopyableCode code="versionColumnName" /></td>
    <td><code>string</code></td>
    <td>Only applicable for Vertex AI Feature Store. The name of the BigQuery Table/View column hosting data for this version. If no value is provided, will use feature_id.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_featurestores_entity_types_features_list">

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
    <td>Immutable. Name of the Feature. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featurestores/&#123;featurestore&#125;/entityTypes/&#123;entity_type&#125;/features/&#123;feature&#125;` `projects/&#123;project&#125;/locations/&#123;location&#125;/featureGroups/&#123;feature_group&#125;/features/&#123;feature&#125;` The last part feature is assigned by the client. The feature can be up to 64 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscore(_), and ASCII digits 0-9 starting with a letter. The value will be unique given an entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Feature.</td>
</tr>
<tr>
    <td><CopyableCode code="disableMonitoring" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Only applicable for Vertex AI Feature Store (Legacy). If not set, use the monitoring_config defined for the EntityType this Feature belongs to. Only Features with type (Feature.ValueType) BOOL, STRING, DOUBLE or INT64 can enable monitoring. If set to true, all types of data monitoring are disabled despite the config on EntityType.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your Features. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one Feature (System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatsAnomalies" /></td>
    <td><code>array</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). The list of historical stats and anomalies with specified objectives.</td>
</tr>
<tr>
    <td><CopyableCode code="pointOfContact" /></td>
    <td><code>string</code></td>
    <td>Entity responsible for maintaining this feature. Can be comma separated list of email addresses or URIs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Immutable. Only applicable for Vertex AI Feature Store (Legacy). Type of Feature value. (VALUE_TYPE_UNSPECIFIED, BOOL, BOOL_ARRAY, DOUBLE, DOUBLE_ARRAY, INT64, INT64_ARRAY, STRING, STRING_ARRAY, BYTES, STRUCT)</td>
</tr>
<tr>
    <td><CopyableCode code="versionColumnName" /></td>
    <td><code>string</code></td>
    <td>Only applicable for Vertex AI Feature Store. The name of the BigQuery Table/View column hosting data for this version. If no value is provided, will use feature_id.</td>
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
    <td>Immutable. Name of the Feature. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/featurestores/&#123;featurestore&#125;/entityTypes/&#123;entity_type&#125;/features/&#123;feature&#125;` `projects/&#123;project&#125;/locations/&#123;location&#125;/featureGroups/&#123;feature_group&#125;/features/&#123;feature&#125;` The last part feature is assigned by the client. The feature can be up to 64 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscore(_), and ASCII digits 0-9 starting with a letter. The value will be unique given an entity type.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Feature.</td>
</tr>
<tr>
    <td><CopyableCode code="disableMonitoring" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Only applicable for Vertex AI Feature Store (Legacy). If not set, use the monitoring_config defined for the EntityType this Feature belongs to. Only Features with type (Feature.ValueType) BOOL, STRING, DOUBLE or INT64 can enable monitoring. If set to true, all types of data monitoring are disabled despite the config on EntityType.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your Features. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one Feature (System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.</td>
</tr>
<tr>
    <td><CopyableCode code="monitoringStatsAnomalies" /></td>
    <td><code>array</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). The list of historical stats and anomalies with specified objectives.</td>
</tr>
<tr>
    <td><CopyableCode code="pointOfContact" /></td>
    <td><code>string</code></td>
    <td>Entity responsible for maintaining this feature. Can be comma separated list of email addresses or URIs.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Only applicable for Vertex AI Feature Store (Legacy). Timestamp when this EntityType was most recently updated.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>Immutable. Only applicable for Vertex AI Feature Store (Legacy). Type of Feature value. (VALUE_TYPE_UNSPECIFIED, BOOL, BOOL_ARRAY, DOUBLE, DOUBLE_ARRAY, INT64, INT64_ARRAY, STRING, STRING_ARRAY, BYTES, STRUCT)</td>
</tr>
<tr>
    <td><CopyableCode code="versionColumnName" /></td>
    <td><code>string</code></td>
    <td>Only applicable for Vertex AI Feature Store. The name of the BigQuery Table/View column hosting data for this version. If no value is provided, will use feature_id.</td>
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
    <td><a href="#projects_locations_featurestores_entity_types_features_get"><CopyableCode code="projects_locations_featurestores_entity_types_features_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-featurestores_id"><code>featurestores_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Feature.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_groups_id"><code>feature_groups_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Feature.</td>
</tr>
<tr>
    <td><a href="#projects_locations_featurestores_entity_types_features_list"><CopyableCode code="projects_locations_featurestores_entity_types_features_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-featurestores_id"><code>featurestores_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-latest_stats_count"><code>latest_stats_count</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Features in a given EntityType.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_groups_id"><code>feature_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-latest_stats_count"><code>latest_stats_count</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Features in a given FeatureGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_featurestores_entity_types_features_create"><CopyableCode code="projects_locations_featurestores_entity_types_features_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-featurestores_id"><code>featurestores_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feature_id"><code>feature_id</code></a></td>
    <td>Creates a new Feature in a given EntityType.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_groups_id"><code>feature_groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feature_id"><code>feature_id</code></a></td>
    <td>Creates a new Feature in a given FeatureGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_featurestores_entity_types_features_patch"><CopyableCode code="projects_locations_featurestores_entity_types_features_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-featurestores_id"><code>featurestores_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Feature.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_groups_id"><code>feature_groups_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Feature.</td>
</tr>
<tr>
    <td><a href="#projects_locations_featurestores_entity_types_features_delete"><CopyableCode code="projects_locations_featurestores_entity_types_features_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-featurestores_id"><code>featurestores_id</code></a>, <a href="#parameter-entity_types_id"><code>entity_types_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single Feature.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-feature_groups_id"><code>feature_groups_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single Feature.</td>
</tr>
<tr>
    <td><a href="#batch_create"><CopyableCode code="batch_create" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featureGroupsId"><code>featureGroupsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a batch of Features in a given FeatureGroup.</td>
</tr>
<tr>
    <td><a href="#projects_locations_featurestores_entity_types_features_batch_create"><CopyableCode code="projects_locations_featurestores_entity_types_features_batch_create" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-featurestoresId"><code>featurestoresId</code></a>, <a href="#parameter-entityTypesId"><code>entityTypesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a batch of Features in a given EntityType.</td>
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
<tr id="parameter-entityTypesId">
    <td><CopyableCode code="entityTypesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-entity_types_id">
    <td><CopyableCode code="entity_types_id" /></td>
    <td><code>string</code></td>
    <td> (wire: entityTypesId)</td>
</tr>
<tr id="parameter-featureGroupsId">
    <td><CopyableCode code="featureGroupsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-feature_groups_id">
    <td><CopyableCode code="feature_groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureGroupsId)</td>
</tr>
<tr id="parameter-features_id">
    <td><CopyableCode code="features_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featuresId)</td>
</tr>
<tr id="parameter-featurestoresId">
    <td><CopyableCode code="featurestoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-featurestores_id">
    <td><CopyableCode code="featurestores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featurestoresId)</td>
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
<tr id="parameter-feature_id">
    <td><CopyableCode code="feature_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-latest_stats_count">
    <td><CopyableCode code="latest_stats_count" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: latestStatsCount)</td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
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
    defaultValue="projects_locations_featurestores_entity_types_features_get"
    values={[
        { label: 'projects_locations_featurestores_entity_types_features_get', value: 'projects_locations_featurestores_entity_types_features_get' },
        { label: 'get', value: 'get' },
        { label: 'projects_locations_featurestores_entity_types_features_list', value: 'projects_locations_featurestores_entity_types_features_list' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_featurestores_entity_types_features_get">

Gets details of a single Feature.

```sql
SELECT
name,
createTime,
description,
disableMonitoring,
etag,
labels,
monitoringStatsAnomalies,
pointOfContact,
updateTime,
valueType,
versionColumnName
FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' -- required
AND featurestores_id = '{{ featurestores_id }}' -- required
AND entity_types_id = '{{ entity_types_id }}' -- required
AND features_id = '{{ features_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets details of a single Feature.

```sql
SELECT
name,
createTime,
description,
disableMonitoring,
etag,
labels,
monitoringStatsAnomalies,
pointOfContact,
updateTime,
valueType,
versionColumnName
FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' -- required
AND feature_groups_id = '{{ feature_groups_id }}' -- required
AND features_id = '{{ features_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_featurestores_entity_types_features_list">

Lists Features in a given EntityType.

```sql
SELECT
name,
createTime,
description,
disableMonitoring,
etag,
labels,
monitoringStatsAnomalies,
pointOfContact,
updateTime,
valueType,
versionColumnName
FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' -- required
AND featurestores_id = '{{ featurestores_id }}' -- required
AND entity_types_id = '{{ entity_types_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND latest_stats_count = '{{ latest_stats_count }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="list">

Lists Features in a given FeatureGroup.

```sql
SELECT
name,
createTime,
description,
disableMonitoring,
etag,
labels,
monitoringStatsAnomalies,
pointOfContact,
updateTime,
valueType,
versionColumnName
FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' -- required
AND feature_groups_id = '{{ feature_groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND latest_stats_count = '{{ latest_stats_count }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_featurestores_entity_types_features_create"
    values={[
        { label: 'projects_locations_featurestores_entity_types_features_create', value: 'projects_locations_featurestores_entity_types_features_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_featurestores_entity_types_features_create">

Creates a new Feature in a given EntityType.

```sql
INSERT INTO google.aiplatform.features (
data__description,
data__disableMonitoring,
data__etag,
data__labels,
data__name,
data__pointOfContact,
data__valueType,
data__versionColumnName,
locations_id,
featurestores_id,
entity_types_id,
projectsId,
feature_id
)
SELECT 
'{{ description }}',
{{ disableMonitoring }},
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ pointOfContact }}',
'{{ valueType }}',
'{{ versionColumnName }}',
'{{ locations_id }}',
'{{ featurestores_id }}',
'{{ entity_types_id }}',
'{{ projectsId }}',
'{{ feature_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="create">

Creates a new Feature in a given FeatureGroup.

```sql
INSERT INTO google.aiplatform.features (
data__description,
data__disableMonitoring,
data__etag,
data__labels,
data__name,
data__pointOfContact,
data__valueType,
data__versionColumnName,
locations_id,
feature_groups_id,
projectsId,
feature_id
)
SELECT 
'{{ description }}',
{{ disableMonitoring }},
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ pointOfContact }}',
'{{ valueType }}',
'{{ versionColumnName }}',
'{{ locations_id }}',
'{{ feature_groups_id }}',
'{{ projectsId }}',
'{{ feature_id }}'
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
- name: features
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the features resource.
    - name: featurestores_id
      value: "{{ featurestores_id }}"
      description: Required parameter for the features resource.
    - name: entity_types_id
      value: "{{ entity_types_id }}"
      description: Required parameter for the features resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the features resource.
    - name: feature_groups_id
      value: "{{ feature_groups_id }}"
      description: Required parameter for the features resource.
    - name: description
      value: "{{ description }}"
      description: |
        Description of the Feature.
    - name: disableMonitoring
      value: {{ disableMonitoring }}
      description: |
        Optional. Only applicable for Vertex AI Feature Store (Legacy). If not set, use the monitoring_config defined for the EntityType this Feature belongs to. Only Features with type (Feature.ValueType) BOOL, STRING, DOUBLE or INT64 can enable monitoring. If set to true, all types of data monitoring are disabled despite the config on EntityType.
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform a consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels with user-defined metadata to organize your Features. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information on and examples of labels. No more than 64 user labels can be associated with one Feature (System labels are excluded)." System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Name of the Feature. Format: \`projects/{project}/locations/{location}/featurestores/{featurestore}/entityTypes/{entity_type}/features/{feature}\` \`projects/{project}/locations/{location}/featureGroups/{feature_group}/features/{feature}\` The last part feature is assigned by the client. The feature can be up to 64 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscore(_), and ASCII digits 0-9 starting with a letter. The value will be unique given an entity type.
    - name: pointOfContact
      value: "{{ pointOfContact }}"
      description: |
        Entity responsible for maintaining this feature. Can be comma separated list of email addresses or URIs.
    - name: valueType
      value: "{{ valueType }}"
      description: |
        Immutable. Only applicable for Vertex AI Feature Store (Legacy). Type of Feature value.
      valid_values: ['VALUE_TYPE_UNSPECIFIED', 'BOOL', 'BOOL_ARRAY', 'DOUBLE', 'DOUBLE_ARRAY', 'INT64', 'INT64_ARRAY', 'STRING', 'STRING_ARRAY', 'BYTES', 'STRUCT']
    - name: versionColumnName
      value: "{{ versionColumnName }}"
      description: |
        Only applicable for Vertex AI Feature Store. The name of the BigQuery Table/View column hosting data for this version. If no value is provided, will use feature_id.
    - name: feature_id
      value: "{{ feature_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_featurestores_entity_types_features_patch"
    values={[
        { label: 'projects_locations_featurestores_entity_types_features_patch', value: 'projects_locations_featurestores_entity_types_features_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="projects_locations_featurestores_entity_types_features_patch">

Updates the parameters of a single Feature.

```sql
UPDATE google.aiplatform.features
SET 
data__description = '{{ description }}',
data__disableMonitoring = {{ disableMonitoring }},
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__pointOfContact = '{{ pointOfContact }}',
data__valueType = '{{ valueType }}',
data__versionColumnName = '{{ versionColumnName }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND featurestores_id = '{{ featurestores_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND features_id = '{{ features_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disableMonitoring,
etag,
labels,
monitoringStatsAnomalies,
pointOfContact,
updateTime,
valueType,
versionColumnName;
```
</TabItem>
<TabItem value="patch">

Updates the parameters of a single Feature.

```sql
UPDATE google.aiplatform.features
SET 
data__description = '{{ description }}',
data__disableMonitoring = {{ disableMonitoring }},
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__pointOfContact = '{{ pointOfContact }}',
data__valueType = '{{ valueType }}',
data__versionColumnName = '{{ versionColumnName }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND feature_groups_id = '{{ feature_groups_id }}' --required
AND features_id = '{{ features_id }}' --required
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
    defaultValue="projects_locations_featurestores_entity_types_features_delete"
    values={[
        { label: 'projects_locations_featurestores_entity_types_features_delete', value: 'projects_locations_featurestores_entity_types_features_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_featurestores_entity_types_features_delete">

Deletes a single Feature.

```sql
DELETE FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' --required
AND featurestores_id = '{{ featurestores_id }}' --required
AND entity_types_id = '{{ entity_types_id }}' --required
AND features_id = '{{ features_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="delete">

Deletes a single Feature.

```sql
DELETE FROM google.aiplatform.features
WHERE locations_id = '{{ locations_id }}' --required
AND feature_groups_id = '{{ feature_groups_id }}' --required
AND features_id = '{{ features_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_create"
    values={[
        { label: 'batch_create', value: 'batch_create' },
        { label: 'projects_locations_featurestores_entity_types_features_batch_create', value: 'projects_locations_featurestores_entity_types_features_batch_create' }
    ]}
>
<TabItem value="batch_create">

Creates a batch of Features in a given FeatureGroup.

```sql
EXEC google.aiplatform.features.batch_create 
@locationsId='{{ locationsId }}' --required, 
@featureGroupsId='{{ featureGroupsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requests": "{{ requests }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_featurestores_entity_types_features_batch_create">

Creates a batch of Features in a given EntityType.

```sql
EXEC google.aiplatform.features.projects_locations_featurestores_entity_types_features_batch_create 
@locationsId='{{ locationsId }}' --required, 
@featurestoresId='{{ featurestoresId }}' --required, 
@entityTypesId='{{ entityTypesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requests": "{{ requests }}"
}'
;
```
</TabItem>
</Tabs>
