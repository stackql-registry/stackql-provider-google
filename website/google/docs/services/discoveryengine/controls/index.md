--- 
title: controls
hide_title: false
hide_table_of_contents: false
keywords:
  - controls
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the controls resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>controls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="controls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.controls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_controls_get"
    values={[
        { label: 'projects_locations_collections_data_stores_controls_get', value: 'projects_locations_collections_data_stores_controls_get' },
        { label: 'projects_locations_collections_engines_controls_get', value: 'projects_locations_collections_engines_controls_get' },
        { label: 'projects_locations_collections_data_stores_controls_list', value: 'projects_locations_collections_data_stores_controls_list' },
        { label: 'projects_locations_collections_engines_controls_list', value: 'projects_locations_collections_engines_controls_list' },
        { label: 'projects_locations_data_stores_controls_get', value: 'projects_locations_data_stores_controls_get' },
        { label: 'projects_locations_data_stores_controls_list', value: 'projects_locations_data_stores_controls_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_controls_get">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_get">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_controls_list">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_list">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_controls_get">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_controls_list">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/dataStore/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of all ServingConfig IDs this control is attached to. May take up to 10 minutes to update after changes.</td>
</tr>
<tr>
    <td><CopyableCode code="boostAction" /></td>
    <td><code>object</code></td>
    <td>Defines a boost-type control (id: GoogleCloudDiscoveryengineV1ControlBoostAction)</td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td>Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="filterAction" /></td>
    <td><code>object</code></td>
    <td>Defines a filter-type control Currently not supported by Recommendation (id: GoogleCloudDiscoveryengineV1ControlFilterAction)</td>
</tr>
<tr>
    <td><CopyableCode code="onewaySynonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term. (id: GoogleCloudDiscoveryengineV1ControlOnewaySynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="promoteAction" /></td>
    <td><code>object</code></td>
    <td>Promote certain links based on predefined trigger queries. (id: GoogleCloudDiscoveryengineV1ControlPromoteAction)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectAction" /></td>
    <td><code>object</code></td>
    <td>Defines a redirect-type control. (id: GoogleCloudDiscoveryengineV1ControlRedirectAction)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown. (SOLUTION_TYPE_UNSPECIFIED, SOLUTION_TYPE_RECOMMENDATION, SOLUTION_TYPE_SEARCH, SOLUTION_TYPE_CHAT, SOLUTION_TYPE_GENERATIVE_CHAT, SOLUTION_TYPE_AI_MODE)</td>
</tr>
<tr>
    <td><CopyableCode code="synonymsAction" /></td>
    <td><code>object</code></td>
    <td>Treats a group of terms as synonyms of one another. (id: GoogleCloudDiscoveryengineV1ControlSynonymsAction)</td>
</tr>
<tr>
    <td><CopyableCode code="useCases" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.</td>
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
    <td><a href="#projects_locations_collections_data_stores_controls_get"><CopyableCode code="projects_locations_collections_data_stores_controls_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Control.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_controls_get"><CopyableCode code="projects_locations_collections_engines_controls_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Control.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_controls_list"><CopyableCode code="projects_locations_collections_data_stores_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Controls by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_controls_list"><CopyableCode code="projects_locations_collections_engines_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Controls by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_controls_get"><CopyableCode code="projects_locations_data_stores_controls_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Control.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_controls_list"><CopyableCode code="projects_locations_data_stores_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Controls by their parent DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_controls_create"><CopyableCode code="projects_locations_collections_data_stores_controls_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-control_id"><code>control_id</code></a></td>
    <td>Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_controls_create"><CopyableCode code="projects_locations_collections_engines_controls_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-control_id"><code>control_id</code></a></td>
    <td>Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_controls_create"><CopyableCode code="projects_locations_data_stores_controls_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-control_id"><code>control_id</code></a></td>
    <td>Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_controls_patch"><CopyableCode code="projects_locations_collections_data_stores_controls_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_controls_patch"><CopyableCode code="projects_locations_collections_engines_controls_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_controls_patch"><CopyableCode code="projects_locations_data_stores_controls_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_controls_delete"><CopyableCode code="projects_locations_collections_data_stores_controls_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_engines_controls_delete"><CopyableCode code="projects_locations_collections_engines_controls_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-engines_id"><code>engines_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_controls_delete"><CopyableCode code="projects_locations_data_stores_controls_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.</td>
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
<tr id="parameter-controls_id">
    <td><CopyableCode code="controls_id" /></td>
    <td><code>string</code></td>
    <td> (wire: controlsId)</td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
</tr>
<tr id="parameter-engines_id">
    <td><CopyableCode code="engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: enginesId)</td>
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
<tr id="parameter-control_id">
    <td><CopyableCode code="control_id" /></td>
    <td><code>string</code></td>
    <td> (wire: controlId)</td>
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
    defaultValue="projects_locations_collections_data_stores_controls_get"
    values={[
        { label: 'projects_locations_collections_data_stores_controls_get', value: 'projects_locations_collections_data_stores_controls_get' },
        { label: 'projects_locations_collections_engines_controls_get', value: 'projects_locations_collections_engines_controls_get' },
        { label: 'projects_locations_collections_data_stores_controls_list', value: 'projects_locations_collections_data_stores_controls_list' },
        { label: 'projects_locations_collections_engines_controls_list', value: 'projects_locations_collections_engines_controls_list' },
        { label: 'projects_locations_data_stores_controls_get', value: 'projects_locations_data_stores_controls_get' },
        { label: 'projects_locations_data_stores_controls_list', value: 'projects_locations_data_stores_controls_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_controls_get">

Gets a Control.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND controls_id = '{{ controls_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_get">

Gets a Control.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND controls_id = '{{ controls_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_controls_list">

Lists all Controls by their parent DataStore.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_list">

Lists all Controls by their parent DataStore.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND engines_id = '{{ engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_controls_get">

Gets a Control.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND controls_id = '{{ controls_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_controls_list">

Lists all Controls by their parent DataStore.

```sql
SELECT
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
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
    defaultValue="projects_locations_collections_data_stores_controls_create"
    values={[
        { label: 'projects_locations_collections_data_stores_controls_create', value: 'projects_locations_collections_data_stores_controls_create' },
        { label: 'projects_locations_collections_engines_controls_create', value: 'projects_locations_collections_engines_controls_create' },
        { label: 'projects_locations_data_stores_controls_create', value: 'projects_locations_data_stores_controls_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_controls_create">

Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.controls (
data__boostAction,
data__conditions,
data__displayName,
data__filterAction,
data__name,
data__onewaySynonymsAction,
data__promoteAction,
data__redirectAction,
data__solutionType,
data__synonymsAction,
data__useCases,
locations_id,
collections_id,
data_stores_id,
projectsId,
control_id
)
SELECT 
'{{ boostAction }}',
'{{ conditions }}',
'{{ displayName }}',
'{{ filterAction }}',
'{{ name }}',
'{{ onewaySynonymsAction }}',
'{{ promoteAction }}',
'{{ redirectAction }}',
'{{ solutionType }}',
'{{ synonymsAction }}',
'{{ useCases }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ control_id }}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_create">

Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.controls (
data__boostAction,
data__conditions,
data__displayName,
data__filterAction,
data__name,
data__onewaySynonymsAction,
data__promoteAction,
data__redirectAction,
data__solutionType,
data__synonymsAction,
data__useCases,
locations_id,
collections_id,
engines_id,
projectsId,
control_id
)
SELECT 
'{{ boostAction }}',
'{{ conditions }}',
'{{ displayName }}',
'{{ filterAction }}',
'{{ name }}',
'{{ onewaySynonymsAction }}',
'{{ promoteAction }}',
'{{ redirectAction }}',
'{{ solutionType }}',
'{{ synonymsAction }}',
'{{ useCases }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ engines_id }}',
'{{ projectsId }}',
'{{ control_id }}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_controls_create">

Creates a Control. By default 1000 controls are allowed for a data store. A request can be submitted to adjust this limit. If the Control to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.discoveryengine.controls (
data__boostAction,
data__conditions,
data__displayName,
data__filterAction,
data__name,
data__onewaySynonymsAction,
data__promoteAction,
data__redirectAction,
data__solutionType,
data__synonymsAction,
data__useCases,
locations_id,
data_stores_id,
projectsId,
control_id
)
SELECT 
'{{ boostAction }}',
'{{ conditions }}',
'{{ displayName }}',
'{{ filterAction }}',
'{{ name }}',
'{{ onewaySynonymsAction }}',
'{{ promoteAction }}',
'{{ redirectAction }}',
'{{ solutionType }}',
'{{ synonymsAction }}',
'{{ useCases }}',
'{{ locations_id }}',
'{{ data_stores_id }}',
'{{ projectsId }}',
'{{ control_id }}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: controls
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the controls resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the controls resource.
    - name: data_stores_id
      value: "{{ data_stores_id }}"
      description: Required parameter for the controls resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the controls resource.
    - name: engines_id
      value: "{{ engines_id }}"
      description: Required parameter for the controls resource.
    - name: boostAction
      description: |
        Defines a boost-type control
      value:
        boost: {{ boost }}
        dataStore: "{{ dataStore }}"
        filter: "{{ filter }}"
        fixedBoost: {{ fixedBoost }}
        interpolationBoostSpec:
          attributeType: "{{ attributeType }}"
          controlPoints:
            - attributeValue: "{{ attributeValue }}"
              boostAmount: {{ boostAmount }}
          fieldName: "{{ fieldName }}"
          interpolationType: "{{ interpolationType }}"
    - name: conditions
      description: |
        Determines when the associated action will trigger. Omit to always apply the action. Currently only a single condition may be specified. Otherwise an INVALID ARGUMENT error is thrown.
      value:
        - activeTimeRange: "{{ activeTimeRange }}"
          queryRegex: "{{ queryRegex }}"
          queryTerms: "{{ queryTerms }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Human readable name. The identifier used in UI views. Must be UTF-8 encoded string. Length limit is 128 characters. Otherwise an INVALID ARGUMENT error is thrown.
    - name: filterAction
      description: |
        Defines a filter-type control Currently not supported by Recommendation
      value:
        dataStore: "{{ dataStore }}"
        filter: "{{ filter }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Fully qualified name \`projects/*/locations/global/dataStore/*/controls/*\`
    - name: onewaySynonymsAction
      description: |
        Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term.
      value:
        synonyms:
          - "{{ synonyms }}"
        terms:
          - "{{ terms }}"
    - name: promoteAction
      description: |
        Promote certain links based on predefined trigger queries.
      value:
        dataStore: "{{ dataStore }}"
        searchLinkPromotion:
          description: "{{ description }}"
          document: "{{ document }}"
          enabled: {{ enabled }}
          imageUri: "{{ imageUri }}"
          title: "{{ title }}"
          uri: "{{ uri }}"
    - name: redirectAction
      description: |
        Defines a redirect-type control.
      value:
        redirectUri: "{{ redirectUri }}"
    - name: solutionType
      value: "{{ solutionType }}"
      description: |
        Required. Immutable. What solution the control belongs to. Must be compatible with vertical of resource. Otherwise an INVALID ARGUMENT error is thrown.
      valid_values: ['SOLUTION_TYPE_UNSPECIFIED', 'SOLUTION_TYPE_RECOMMENDATION', 'SOLUTION_TYPE_SEARCH', 'SOLUTION_TYPE_CHAT', 'SOLUTION_TYPE_GENERATIVE_CHAT', 'SOLUTION_TYPE_AI_MODE']
    - name: synonymsAction
      description: |
        Treats a group of terms as synonyms of one another.
      value:
        synonyms:
          - "{{ synonyms }}"
    - name: useCases
      value:
        - "{{ useCases }}"
      description: |
        Specifies the use case for the control. Affects what condition fields can be set. Only applies to SOLUTION_TYPE_SEARCH. Currently only allow one use case per control. Must be set when solution_type is SolutionType.SOLUTION_TYPE_SEARCH.
    - name: control_id
      value: "{{ control_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_controls_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_controls_patch', value: 'projects_locations_collections_data_stores_controls_patch' },
        { label: 'projects_locations_collections_engines_controls_patch', value: 'projects_locations_collections_engines_controls_patch' },
        { label: 'projects_locations_data_stores_controls_patch', value: 'projects_locations_data_stores_controls_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_controls_patch">

Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.controls
SET 
data__boostAction = '{{ boostAction }}',
data__conditions = '{{ conditions }}',
data__displayName = '{{ displayName }}',
data__filterAction = '{{ filterAction }}',
data__name = '{{ name }}',
data__onewaySynonymsAction = '{{ onewaySynonymsAction }}',
data__promoteAction = '{{ promoteAction }}',
data__redirectAction = '{{ redirectAction }}',
data__solutionType = '{{ solutionType }}',
data__synonymsAction = '{{ synonymsAction }}',
data__useCases = '{{ useCases }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_patch">

Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.controls
SET 
data__boostAction = '{{ boostAction }}',
data__conditions = '{{ conditions }}',
data__displayName = '{{ displayName }}',
data__filterAction = '{{ filterAction }}',
data__name = '{{ name }}',
data__onewaySynonymsAction = '{{ onewaySynonymsAction }}',
data__promoteAction = '{{ promoteAction }}',
data__redirectAction = '{{ redirectAction }}',
data__solutionType = '{{ solutionType }}',
data__synonymsAction = '{{ synonymsAction }}',
data__useCases = '{{ useCases }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases;
```
</TabItem>
<TabItem value="projects_locations_data_stores_controls_patch">

Updates a Control. Control action type cannot be changed. If the Control to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.discoveryengine.controls
SET 
data__boostAction = '{{ boostAction }}',
data__conditions = '{{ conditions }}',
data__displayName = '{{ displayName }}',
data__filterAction = '{{ filterAction }}',
data__name = '{{ name }}',
data__onewaySynonymsAction = '{{ onewaySynonymsAction }}',
data__promoteAction = '{{ promoteAction }}',
data__redirectAction = '{{ redirectAction }}',
data__solutionType = '{{ solutionType }}',
data__synonymsAction = '{{ synonymsAction }}',
data__useCases = '{{ useCases }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
associatedServingConfigIds,
boostAction,
conditions,
displayName,
filterAction,
onewaySynonymsAction,
promoteAction,
redirectAction,
solutionType,
synonymsAction,
useCases;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_controls_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_controls_delete', value: 'projects_locations_collections_data_stores_controls_delete' },
        { label: 'projects_locations_collections_engines_controls_delete', value: 'projects_locations_collections_engines_controls_delete' },
        { label: 'projects_locations_data_stores_controls_delete', value: 'projects_locations_data_stores_controls_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_controls_delete">

Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_collections_engines_controls_delete">

Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND engines_id = '{{ engines_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_controls_delete">

Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.discoveryengine.controls
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
