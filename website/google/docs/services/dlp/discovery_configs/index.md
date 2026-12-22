--- 
title: discovery_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - discovery_configs
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the discovery_configs resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>discovery_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="discovery_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.discovery_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_discovery_configs_get"
    values={[
        { label: 'organizations_locations_discovery_configs_get', value: 'organizations_locations_discovery_configs_get' },
        { label: 'projects_locations_discovery_configs_get', value: 'projects_locations_discovery_configs_get' },
        { label: 'organizations_locations_discovery_configs_list', value: 'organizations_locations_discovery_configs_list' },
        { label: 'projects_locations_discovery_configs_list', value: 'projects_locations_discovery_configs_list' }
    ]}
>
<TabItem value="organizations_locations_discovery_configs_get">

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
    <td>Output only. Unique resource name for the DiscoveryConfig, assigned by the service when the DiscoveryConfig is created, for example `projects/dlp-test-project/locations/global/discoveryConfigs/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Actions to execute at the completion of scanning.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a DiscoveryConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the config was activated. Repeated errors may result in the config automatically being paused. Output only field. Will return the last 100 errors. Whenever the config is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplates" /></td>
    <td><code>array</code></td>
    <td>Detection logic for profile generation. Not all template features are used by Discovery. FindingLimits, include_quote and exclude_info_types have no impact on Discovery. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region's data will not be scanned. For more information, see https://docs.cloud.google.com/sensitive-data-protection/docs/data-profiles#data-residency.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this config was executed.</td>
</tr>
<tr>
    <td><CopyableCode code="orgConfig" /></td>
    <td><code>object</code></td>
    <td>Only set when the parent is an org. (id: GooglePrivacyDlpV2OrgConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="otherCloudStartingLocation" /></td>
    <td><code>object</code></td>
    <td>Must be set only when scanning other clouds. (id: GooglePrivacyDlpV2OtherCloudDiscoveryStartingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="processingLocation" /></td>
    <td><code>object</code></td>
    <td>Optional. Processing location configuration. Scanning managed datasets in Gemini will set processing_location.image_fallback_type to MultiRegionProcessing by default. (id: GooglePrivacyDlpV2ProcessingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this configuration. (STATUS_UNSPECIFIED, RUNNING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="targets" /></td>
    <td><code>array</code></td>
    <td>Target to match against for determining what to scan and how frequently.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a DiscoveryConfig.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_discovery_configs_get">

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
    <td>Output only. Unique resource name for the DiscoveryConfig, assigned by the service when the DiscoveryConfig is created, for example `projects/dlp-test-project/locations/global/discoveryConfigs/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Actions to execute at the completion of scanning.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a DiscoveryConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the config was activated. Repeated errors may result in the config automatically being paused. Output only field. Will return the last 100 errors. Whenever the config is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplates" /></td>
    <td><code>array</code></td>
    <td>Detection logic for profile generation. Not all template features are used by Discovery. FindingLimits, include_quote and exclude_info_types have no impact on Discovery. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region's data will not be scanned. For more information, see https://docs.cloud.google.com/sensitive-data-protection/docs/data-profiles#data-residency.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this config was executed.</td>
</tr>
<tr>
    <td><CopyableCode code="orgConfig" /></td>
    <td><code>object</code></td>
    <td>Only set when the parent is an org. (id: GooglePrivacyDlpV2OrgConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="otherCloudStartingLocation" /></td>
    <td><code>object</code></td>
    <td>Must be set only when scanning other clouds. (id: GooglePrivacyDlpV2OtherCloudDiscoveryStartingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="processingLocation" /></td>
    <td><code>object</code></td>
    <td>Optional. Processing location configuration. Scanning managed datasets in Gemini will set processing_location.image_fallback_type to MultiRegionProcessing by default. (id: GooglePrivacyDlpV2ProcessingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this configuration. (STATUS_UNSPECIFIED, RUNNING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="targets" /></td>
    <td><code>array</code></td>
    <td>Target to match against for determining what to scan and how frequently.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a DiscoveryConfig.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_discovery_configs_list">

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
    <td>Output only. Unique resource name for the DiscoveryConfig, assigned by the service when the DiscoveryConfig is created, for example `projects/dlp-test-project/locations/global/discoveryConfigs/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Actions to execute at the completion of scanning.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a DiscoveryConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the config was activated. Repeated errors may result in the config automatically being paused. Output only field. Will return the last 100 errors. Whenever the config is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplates" /></td>
    <td><code>array</code></td>
    <td>Detection logic for profile generation. Not all template features are used by Discovery. FindingLimits, include_quote and exclude_info_types have no impact on Discovery. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region's data will not be scanned. For more information, see https://docs.cloud.google.com/sensitive-data-protection/docs/data-profiles#data-residency.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this config was executed.</td>
</tr>
<tr>
    <td><CopyableCode code="orgConfig" /></td>
    <td><code>object</code></td>
    <td>Only set when the parent is an org. (id: GooglePrivacyDlpV2OrgConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="otherCloudStartingLocation" /></td>
    <td><code>object</code></td>
    <td>Must be set only when scanning other clouds. (id: GooglePrivacyDlpV2OtherCloudDiscoveryStartingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="processingLocation" /></td>
    <td><code>object</code></td>
    <td>Optional. Processing location configuration. Scanning managed datasets in Gemini will set processing_location.image_fallback_type to MultiRegionProcessing by default. (id: GooglePrivacyDlpV2ProcessingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this configuration. (STATUS_UNSPECIFIED, RUNNING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="targets" /></td>
    <td><code>array</code></td>
    <td>Target to match against for determining what to scan and how frequently.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a DiscoveryConfig.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_discovery_configs_list">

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
    <td>Output only. Unique resource name for the DiscoveryConfig, assigned by the service when the DiscoveryConfig is created, for example `projects/dlp-test-project/locations/global/discoveryConfigs/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Actions to execute at the completion of scanning.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a DiscoveryConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the config was activated. Repeated errors may result in the config automatically being paused. Output only field. Will return the last 100 errors. Whenever the config is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectTemplates" /></td>
    <td><code>array</code></td>
    <td>Detection logic for profile generation. Not all template features are used by Discovery. FindingLimits, include_quote and exclude_info_types have no impact on Discovery. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region's data will not be scanned. For more information, see https://docs.cloud.google.com/sensitive-data-protection/docs/data-profiles#data-residency.</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this config was executed.</td>
</tr>
<tr>
    <td><CopyableCode code="orgConfig" /></td>
    <td><code>object</code></td>
    <td>Only set when the parent is an org. (id: GooglePrivacyDlpV2OrgConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="otherCloudStartingLocation" /></td>
    <td><code>object</code></td>
    <td>Must be set only when scanning other clouds. (id: GooglePrivacyDlpV2OtherCloudDiscoveryStartingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="processingLocation" /></td>
    <td><code>object</code></td>
    <td>Optional. Processing location configuration. Scanning managed datasets in Gemini will set processing_location.image_fallback_type to MultiRegionProcessing by default. (id: GooglePrivacyDlpV2ProcessingLocation)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this configuration. (STATUS_UNSPECIFIED, RUNNING, PAUSED)</td>
</tr>
<tr>
    <td><CopyableCode code="targets" /></td>
    <td><code>array</code></td>
    <td>Target to match against for determining what to scan and how frequently.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a DiscoveryConfig.</td>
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
    <td><a href="#organizations_locations_discovery_configs_get"><CopyableCode code="organizations_locations_discovery_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a></td>
    <td></td>
    <td>Gets a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_discovery_configs_get"><CopyableCode code="projects_locations_discovery_configs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_discovery_configs_list"><CopyableCode code="organizations_locations_discovery_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists discovery configurations.</td>
</tr>
<tr>
    <td><a href="#projects_locations_discovery_configs_list"><CopyableCode code="projects_locations_discovery_configs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists discovery configurations.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_discovery_configs_create"><CopyableCode code="organizations_locations_discovery_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates a config for discovery to scan and profile storage.</td>
</tr>
<tr>
    <td><a href="#projects_locations_discovery_configs_create"><CopyableCode code="projects_locations_discovery_configs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a config for discovery to scan and profile storage.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_discovery_configs_patch"><CopyableCode code="organizations_locations_discovery_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a></td>
    <td></td>
    <td>Updates a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_discovery_configs_patch"><CopyableCode code="projects_locations_discovery_configs_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_discovery_configs_delete"><CopyableCode code="organizations_locations_discovery_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a></td>
    <td></td>
    <td>Deletes a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_discovery_configs_delete"><CopyableCode code="projects_locations_discovery_configs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-discovery_configs_id"><code>discovery_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a discovery configuration.</td>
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
<tr id="parameter-discovery_configs_id">
    <td><CopyableCode code="discovery_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: discoveryConfigsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_discovery_configs_get"
    values={[
        { label: 'organizations_locations_discovery_configs_get', value: 'organizations_locations_discovery_configs_get' },
        { label: 'projects_locations_discovery_configs_get', value: 'projects_locations_discovery_configs_get' },
        { label: 'organizations_locations_discovery_configs_list', value: 'organizations_locations_discovery_configs_list' },
        { label: 'projects_locations_discovery_configs_list', value: 'projects_locations_discovery_configs_list' }
    ]}
>
<TabItem value="organizations_locations_discovery_configs_get">

Gets a discovery configuration.

```sql
SELECT
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
FROM google.dlp.discovery_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND discovery_configs_id = '{{ discovery_configs_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_discovery_configs_get">

Gets a discovery configuration.

```sql
SELECT
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
FROM google.dlp.discovery_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND discovery_configs_id = '{{ discovery_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_discovery_configs_list">

Lists discovery configurations.

```sql
SELECT
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
FROM google.dlp.discovery_configs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_discovery_configs_list">

Lists discovery configurations.

```sql
SELECT
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
FROM google.dlp.discovery_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_discovery_configs_create"
    values={[
        { label: 'organizations_locations_discovery_configs_create', value: 'organizations_locations_discovery_configs_create' },
        { label: 'projects_locations_discovery_configs_create', value: 'projects_locations_discovery_configs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_discovery_configs_create">

Creates a config for discovery to scan and profile storage.

```sql
INSERT INTO google.dlp.discovery_configs (
data__configId,
data__discoveryConfig,
organizations_id,
locations_id
)
SELECT 
'{{ configId }}',
'{{ discoveryConfig }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_discovery_configs_create">

Creates a config for discovery to scan and profile storage.

```sql
INSERT INTO google.dlp.discovery_configs (
data__configId,
data__discoveryConfig,
locations_id,
projectsId
)
SELECT 
'{{ configId }}',
'{{ discoveryConfig }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: discovery_configs
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the discovery_configs resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the discovery_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the discovery_configs resource.
    - name: configId
      value: "{{ configId }}"
      description: |
        The config ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: \`[a-zA-Zd-_]+\`. The maximum length is 100 characters. Can be empty to allow the system to generate one.
    - name: discoveryConfig
      description: |
        Required. The DiscoveryConfig to create.
      value:
        actions:
          - exportData:
              profileTable:
                datasetId: "{{ datasetId }}"
                projectId: "{{ projectId }}"
                tableId: "{{ tableId }}"
              sampleFindingsTable:
                datasetId: "{{ datasetId }}"
                projectId: "{{ projectId }}"
                tableId: "{{ tableId }}"
            pubSubNotification:
              detailOfMessage: "{{ detailOfMessage }}"
              event: "{{ event }}"
              pubsubCondition:
                expressions:
                  conditions: "{{ conditions }}"
                  logicalOperator: "{{ logicalOperator }}"
              topic: "{{ topic }}"
            publishToChronicle: "{{ publishToChronicle }}"
            publishToDataplexCatalog:
              lowerDataRiskToLow: {{ lowerDataRiskToLow }}
            publishToScc: "{{ publishToScc }}"
            tagResources:
              lowerDataRiskToLow: {{ lowerDataRiskToLow }}
              profileGenerationsToTag:
                - "{{ profileGenerationsToTag }}"
              tagConditions:
                - sensitivityScore:
                    score: "{{ score }}"
                  tag:
                    namespacedValue: "{{ namespacedValue }}"
        createTime: "{{ createTime }}"
        displayName: "{{ displayName }}"
        errors:
          - details:
              code: {{ code }}
              details: "{{ details }}"
              message: "{{ message }}"
            extraInfo: "{{ extraInfo }}"
            timestamps: "{{ timestamps }}"
        inspectTemplates:
          - "{{ inspectTemplates }}"
        lastRunTime: "{{ lastRunTime }}"
        name: "{{ name }}"
        orgConfig:
          location:
            folderId: "{{ folderId }}"
            organizationId: "{{ organizationId }}"
          projectId: "{{ projectId }}"
        otherCloudStartingLocation:
          awsLocation:
            accountId: "{{ accountId }}"
            allAssetInventoryAssets: {{ allAssetInventoryAssets }}
        processingLocation:
          documentFallbackLocation:
            globalProcessing: "{{ globalProcessing }}"
            multiRegionProcessing: "{{ multiRegionProcessing }}"
          imageFallbackLocation:
            globalProcessing: "{{ globalProcessing }}"
            multiRegionProcessing: "{{ multiRegionProcessing }}"
        status: "{{ status }}"
        targets:
          - alloydbTarget:
              conditions:
                types:
                  - "{{ types }}"
              disabled: "{{ disabled }}"
              filter:
                collection:
                  includeRegexes: "{{ includeRegexes }}"
                databaseResourceReference:
                  cluster: "{{ cluster }}"
                  clusterLocation: "{{ clusterLocation }}"
                  database: "{{ database }}"
                  databaseResource: "{{ databaseResource }}"
                  projectId: "{{ projectId }}"
                others: "{{ others }}"
              generationCadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
                schemaModifiedCadence:
                  frequency: "{{ frequency }}"
                  types: "{{ types }}"
            bigQueryTarget:
              cadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
                schemaModifiedCadence:
                  frequency: "{{ frequency }}"
                  types: "{{ types }}"
                tableModifiedCadence:
                  frequency: "{{ frequency }}"
                  types: "{{ types }}"
              conditions:
                createdAfter: "{{ createdAfter }}"
                orConditions:
                  minAge: "{{ minAge }}"
                  minRowCount: {{ minRowCount }}
                typeCollection: "{{ typeCollection }}"
                types:
                  types: "{{ types }}"
              disabled: "{{ disabled }}"
              filter:
                otherTables: "{{ otherTables }}"
                tableReference:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
                tables:
                  includeRegexes: "{{ includeRegexes }}"
            cloudSqlTarget:
              conditions:
                databaseEngines:
                  - "{{ databaseEngines }}"
                types:
                  - "{{ types }}"
              disabled: "{{ disabled }}"
              filter:
                collection:
                  includeRegexes: "{{ includeRegexes }}"
                databaseResourceReference:
                  database: "{{ database }}"
                  databaseResource: "{{ databaseResource }}"
                  instance: "{{ instance }}"
                  projectId: "{{ projectId }}"
                others: "{{ others }}"
              generationCadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
                schemaModifiedCadence:
                  frequency: "{{ frequency }}"
                  types: "{{ types }}"
            cloudStorageTarget:
              conditions:
                cloudStorageConditions:
                  includedBucketAttributes: "{{ includedBucketAttributes }}"
                  includedObjectAttributes: "{{ includedObjectAttributes }}"
                createdAfter: "{{ createdAfter }}"
                minAge: "{{ minAge }}"
              disabled: "{{ disabled }}"
              filter:
                cloudStorageResourceReference:
                  bucketName: "{{ bucketName }}"
                  projectId: "{{ projectId }}"
                collection:
                  includeRegexes: "{{ includeRegexes }}"
                  includeTags: "{{ includeTags }}"
                others: "{{ others }}"
              generationCadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
            otherCloudTarget:
              conditions:
                amazonS3BucketConditions:
                  bucketTypes: "{{ bucketTypes }}"
                  objectStorageClasses: "{{ objectStorageClasses }}"
                minAge: "{{ minAge }}"
              dataSourceType:
                dataSource: "{{ dataSource }}"
              disabled: "{{ disabled }}"
              filter:
                collection:
                  includeRegexes: "{{ includeRegexes }}"
                others: "{{ others }}"
                singleResource:
                  amazonS3Bucket: "{{ amazonS3Bucket }}"
              generationCadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
            secretsTarget: "{{ secretsTarget }}"
            vertexDatasetTarget:
              conditions:
                createdAfter: "{{ createdAfter }}"
                minAge: "{{ minAge }}"
              disabled: "{{ disabled }}"
              filter:
                collection:
                  vertexDatasetRegexes: "{{ vertexDatasetRegexes }}"
                others: "{{ others }}"
                vertexDatasetResourceReference:
                  datasetResourceName: "{{ datasetResourceName }}"
              generationCadence:
                inspectTemplateModifiedCadence:
                  frequency: "{{ frequency }}"
                refreshFrequency: "{{ refreshFrequency }}"
        updateTime: "{{ updateTime }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_discovery_configs_patch"
    values={[
        { label: 'organizations_locations_discovery_configs_patch', value: 'organizations_locations_discovery_configs_patch' },
        { label: 'projects_locations_discovery_configs_patch', value: 'projects_locations_discovery_configs_patch' }
    ]}
>
<TabItem value="organizations_locations_discovery_configs_patch">

Updates a discovery configuration.

```sql
UPDATE google.dlp.discovery_configs
SET 
data__discoveryConfig = '{{ discoveryConfig }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND discovery_configs_id = '{{ discovery_configs_id }}' --required
RETURNING
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_discovery_configs_patch">

Updates a discovery configuration.

```sql
UPDATE google.dlp.discovery_configs
SET 
data__discoveryConfig = '{{ discoveryConfig }}',
data__updateMask = '{{ updateMask }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND discovery_configs_id = '{{ discovery_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
actions,
createTime,
displayName,
errors,
inspectTemplates,
lastRunTime,
orgConfig,
otherCloudStartingLocation,
processingLocation,
status,
targets,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_discovery_configs_delete"
    values={[
        { label: 'organizations_locations_discovery_configs_delete', value: 'organizations_locations_discovery_configs_delete' },
        { label: 'projects_locations_discovery_configs_delete', value: 'projects_locations_discovery_configs_delete' }
    ]}
>
<TabItem value="organizations_locations_discovery_configs_delete">

Deletes a discovery configuration.

```sql
DELETE FROM google.dlp.discovery_configs
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND discovery_configs_id = '{{ discovery_configs_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_discovery_configs_delete">

Deletes a discovery configuration.

```sql
DELETE FROM google.dlp.discovery_configs
WHERE locations_id = '{{ locations_id }}' --required
AND discovery_configs_id = '{{ discovery_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
