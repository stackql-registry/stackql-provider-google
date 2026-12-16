--- 
title: actions
hide_title: false
hide_table_of_contents: false
keywords:
  - actions
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the actions resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>actions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="actions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.actions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_zones_assets_actions_list"
    values={[
        { label: 'projects_locations_lakes_zones_assets_actions_list', value: 'projects_locations_lakes_zones_assets_actions_list' },
        { label: 'projects_locations_lakes_zones_actions_list', value: 'projects_locations_lakes_zones_actions_list' },
        { label: 'projects_locations_lakes_actions_list', value: 'projects_locations_lakes_actions_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_actions_list">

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
    <td>Output only. The relative resource name of the action, of the form: projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/assets/&#123;asset&#125;/actions/&#123;action&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="asset" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the asset, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/assets/&#123;asset_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>The category of issue associated with the action. (CATEGORY_UNSPECIFIED, RESOURCE_MANAGEMENT, SECURITY_POLICY, DATA_DISCOVERY)</td>
</tr>
<tr>
    <td><CopyableCode code="dataLocations" /></td>
    <td><code>array</code></td>
    <td>The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).</td>
</tr>
<tr>
    <td><CopyableCode code="detectTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time that the issue was detected.</td>
</tr>
<tr>
    <td><CopyableCode code="failedSecurityPolicyApply" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to applying security policy. (id: GoogleCloudDataplexV1ActionFailedSecurityPolicyApply)</td>
</tr>
<tr>
    <td><CopyableCode code="incompatibleDataSchema" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to incompatible schemas detected within data. (id: GoogleCloudDataplexV1ActionIncompatibleDataSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataFormat" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data formats. (id: GoogleCloudDataplexV1ActionInvalidDataFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataOrganization" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid data arrangement. (id: GoogleCloudDataplexV1ActionInvalidDataOrganization)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataPartition" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data partition structure. (id: GoogleCloudDataplexV1ActionInvalidDataPartition)</td>
</tr>
<tr>
    <td><CopyableCode code="issue" /></td>
    <td><code>string</code></td>
    <td>Detailed description of the issue requiring action.</td>
</tr>
<tr>
    <td><CopyableCode code="lake" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the lake, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="missingData" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of data within managed resources. (id: GoogleCloudDataplexV1ActionMissingData)</td>
</tr>
<tr>
    <td><CopyableCode code="missingResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of a managed resource. (id: GoogleCloudDataplexV1ActionMissingResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unauthorizedResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to lack of permissions to access data resources. (id: GoogleCloudDataplexV1ActionUnauthorizedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the zone, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_zones_actions_list">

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
    <td>Output only. The relative resource name of the action, of the form: projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/assets/&#123;asset&#125;/actions/&#123;action&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="asset" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the asset, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/assets/&#123;asset_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>The category of issue associated with the action. (CATEGORY_UNSPECIFIED, RESOURCE_MANAGEMENT, SECURITY_POLICY, DATA_DISCOVERY)</td>
</tr>
<tr>
    <td><CopyableCode code="dataLocations" /></td>
    <td><code>array</code></td>
    <td>The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).</td>
</tr>
<tr>
    <td><CopyableCode code="detectTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time that the issue was detected.</td>
</tr>
<tr>
    <td><CopyableCode code="failedSecurityPolicyApply" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to applying security policy. (id: GoogleCloudDataplexV1ActionFailedSecurityPolicyApply)</td>
</tr>
<tr>
    <td><CopyableCode code="incompatibleDataSchema" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to incompatible schemas detected within data. (id: GoogleCloudDataplexV1ActionIncompatibleDataSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataFormat" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data formats. (id: GoogleCloudDataplexV1ActionInvalidDataFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataOrganization" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid data arrangement. (id: GoogleCloudDataplexV1ActionInvalidDataOrganization)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataPartition" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data partition structure. (id: GoogleCloudDataplexV1ActionInvalidDataPartition)</td>
</tr>
<tr>
    <td><CopyableCode code="issue" /></td>
    <td><code>string</code></td>
    <td>Detailed description of the issue requiring action.</td>
</tr>
<tr>
    <td><CopyableCode code="lake" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the lake, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="missingData" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of data within managed resources. (id: GoogleCloudDataplexV1ActionMissingData)</td>
</tr>
<tr>
    <td><CopyableCode code="missingResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of a managed resource. (id: GoogleCloudDataplexV1ActionMissingResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unauthorizedResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to lack of permissions to access data resources. (id: GoogleCloudDataplexV1ActionUnauthorizedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the zone, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_actions_list">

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
    <td>Output only. The relative resource name of the action, of the form: projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/actions/&#123;action&#125; projects/&#123;project&#125;/locations/&#123;location&#125;/lakes/&#123;lake&#125;/zones/&#123;zone&#125;/assets/&#123;asset&#125;/actions/&#123;action&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="asset" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the asset, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/assets/&#123;asset_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>The category of issue associated with the action. (CATEGORY_UNSPECIFIED, RESOURCE_MANAGEMENT, SECURITY_POLICY, DATA_DISCOVERY)</td>
</tr>
<tr>
    <td><CopyableCode code="dataLocations" /></td>
    <td><code>array</code></td>
    <td>The list of data locations associated with this action. Cloud Storage locations are represented as URI paths(E.g. gs://bucket/table1/year=2020/month=Jan/). BigQuery locations refer to resource names(E.g. bigquery.googleapis.com/projects/project-id/datasets/dataset-id).</td>
</tr>
<tr>
    <td><CopyableCode code="detectTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time that the issue was detected.</td>
</tr>
<tr>
    <td><CopyableCode code="failedSecurityPolicyApply" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to applying security policy. (id: GoogleCloudDataplexV1ActionFailedSecurityPolicyApply)</td>
</tr>
<tr>
    <td><CopyableCode code="incompatibleDataSchema" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to incompatible schemas detected within data. (id: GoogleCloudDataplexV1ActionIncompatibleDataSchema)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataFormat" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data formats. (id: GoogleCloudDataplexV1ActionInvalidDataFormat)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataOrganization" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid data arrangement. (id: GoogleCloudDataplexV1ActionInvalidDataOrganization)</td>
</tr>
<tr>
    <td><CopyableCode code="invalidDataPartition" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to invalid or unsupported data partition structure. (id: GoogleCloudDataplexV1ActionInvalidDataPartition)</td>
</tr>
<tr>
    <td><CopyableCode code="issue" /></td>
    <td><code>string</code></td>
    <td>Detailed description of the issue requiring action.</td>
</tr>
<tr>
    <td><CopyableCode code="lake" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the lake, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="missingData" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of data within managed resources. (id: GoogleCloudDataplexV1ActionMissingData)</td>
</tr>
<tr>
    <td><CopyableCode code="missingResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to absence of a managed resource. (id: GoogleCloudDataplexV1ActionMissingResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unauthorizedResource" /></td>
    <td><code>object</code></td>
    <td>Details for issues related to lack of permissions to access data resources. (id: GoogleCloudDataplexV1ActionUnauthorizedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td>Output only. The relative resource name of the zone, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;.</td>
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
    <td><a href="#projects_locations_lakes_zones_assets_actions_list"><CopyableCode code="projects_locations_lakes_zones_assets_actions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists action resources in an asset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_actions_list"><CopyableCode code="projects_locations_lakes_zones_actions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists action resources in a zone.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_actions_list"><CopyableCode code="projects_locations_lakes_actions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists action resources in a lake.</td>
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
<tr id="parameter-assets_id">
    <td><CopyableCode code="assets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assetsId)</td>
</tr>
<tr id="parameter-lakes_id">
    <td><CopyableCode code="lakes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lakesId)</td>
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
<tr id="parameter-zones_id">
    <td><CopyableCode code="zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: zonesId)</td>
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
    defaultValue="projects_locations_lakes_zones_assets_actions_list"
    values={[
        { label: 'projects_locations_lakes_zones_assets_actions_list', value: 'projects_locations_lakes_zones_assets_actions_list' },
        { label: 'projects_locations_lakes_zones_actions_list', value: 'projects_locations_lakes_zones_actions_list' },
        { label: 'projects_locations_lakes_actions_list', value: 'projects_locations_lakes_actions_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_actions_list">

Lists action resources in an asset.

```sql
SELECT
name,
asset,
category,
dataLocations,
detectTime,
failedSecurityPolicyApply,
incompatibleDataSchema,
invalidDataFormat,
invalidDataOrganization,
invalidDataPartition,
issue,
lake,
missingData,
missingResource,
unauthorizedResource,
zone
FROM google.dataplex.actions
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND assets_id = '{{ assets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_lakes_zones_actions_list">

Lists action resources in a zone.

```sql
SELECT
name,
asset,
category,
dataLocations,
detectTime,
failedSecurityPolicyApply,
incompatibleDataSchema,
invalidDataFormat,
invalidDataOrganization,
invalidDataPartition,
issue,
lake,
missingData,
missingResource,
unauthorizedResource,
zone
FROM google.dataplex.actions
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_lakes_actions_list">

Lists action resources in a lake.

```sql
SELECT
name,
asset,
category,
dataLocations,
detectTime,
failedSecurityPolicyApply,
incompatibleDataSchema,
invalidDataFormat,
invalidDataOrganization,
invalidDataPartition,
issue,
lake,
missingData,
missingResource,
unauthorizedResource,
zone
FROM google.dataplex.actions
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
