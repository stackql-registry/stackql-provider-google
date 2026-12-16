--- 
title: node_pool_upgrade_info
hide_title: false
hide_table_of_contents: false
keywords:
  - node_pool_upgrade_info
  - container
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the node_pool_upgrade_info resource in the google container service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>node_pool_upgrade_info</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="node_pool_upgrade_info" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.container.node_pool_upgrade_info" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info"
    values={[
        { label: 'projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info', value: 'projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info' },
        { label: 'projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info', value: 'projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info' }
    ]}
>
<TabItem value="projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info">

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
    <td><CopyableCode code="autoUpgradeStatus" /></td>
    <td><code>array</code></td>
    <td>The auto upgrade status.</td>
</tr>
<tr>
    <td><CopyableCode code="customImageInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Upgrade info for the node pool specific to the usage of custom images. (id: CustomImageInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="endOfExtendedSupportTimestamp" /></td>
    <td><code>string</code></td>
    <td>The node pool's current minor version's end of extended support timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="endOfStandardSupportTimestamp" /></td>
    <td><code>string</code></td>
    <td>The node pool's current minor version's end of standard support timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="minorTargetVersion" /></td>
    <td><code>string</code></td>
    <td>minor_target_version indicates the target version for minor upgrade.</td>
</tr>
<tr>
    <td><CopyableCode code="patchTargetVersion" /></td>
    <td><code>string</code></td>
    <td>patch_target_version indicates the target version for patch upgrade.</td>
</tr>
<tr>
    <td><CopyableCode code="pausedReason" /></td>
    <td><code>array</code></td>
    <td>The auto upgrade paused reason.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeDetails" /></td>
    <td><code>array</code></td>
    <td>The list of past auto upgrades.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info">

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
    <td><CopyableCode code="autoUpgradeStatus" /></td>
    <td><code>array</code></td>
    <td>The auto upgrade status.</td>
</tr>
<tr>
    <td><CopyableCode code="customImageInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Upgrade info for the node pool specific to the usage of custom images. (id: CustomImageInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="endOfExtendedSupportTimestamp" /></td>
    <td><code>string</code></td>
    <td>The node pool's current minor version's end of extended support timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="endOfStandardSupportTimestamp" /></td>
    <td><code>string</code></td>
    <td>The node pool's current minor version's end of standard support timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="minorTargetVersion" /></td>
    <td><code>string</code></td>
    <td>minor_target_version indicates the target version for minor upgrade.</td>
</tr>
<tr>
    <td><CopyableCode code="patchTargetVersion" /></td>
    <td><code>string</code></td>
    <td>patch_target_version indicates the target version for patch upgrade.</td>
</tr>
<tr>
    <td><CopyableCode code="pausedReason" /></td>
    <td><code>array</code></td>
    <td>The auto upgrade paused reason.</td>
</tr>
<tr>
    <td><CopyableCode code="upgradeDetails" /></td>
    <td><code>array</code></td>
    <td>The list of past auto upgrades.</td>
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
    <td><a href="#projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info"><CopyableCode code="projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-node_pools_id"><code>node_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-version"><code>version</code></a></td>
    <td>Fetch upgrade information of a specific node pool.</td>
</tr>
<tr>
    <td><a href="#projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info"><CopyableCode code="projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-clusters_id"><code>clusters_id</code></a>, <a href="#parameter-node_pools_id"><code>node_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-version"><code>version</code></a></td>
    <td>Fetch upgrade information of a specific node pool.</td>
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
<tr id="parameter-clusters_id">
    <td><CopyableCode code="clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clustersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-node_pools_id">
    <td><CopyableCode code="node_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: nodePoolsId)</td>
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
<tr id="parameter-version">
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info"
    values={[
        { label: 'projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info', value: 'projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info' },
        { label: 'projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info', value: 'projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info' }
    ]}
>
<TabItem value="projects_locations_clusters_node_pools_fetch_node_pool_upgrade_info">

Fetch upgrade information of a specific node pool.

```sql
SELECT
autoUpgradeStatus,
customImageInfo,
endOfExtendedSupportTimestamp,
endOfStandardSupportTimestamp,
minorTargetVersion,
patchTargetVersion,
pausedReason,
upgradeDetails
FROM google.container.node_pool_upgrade_info
WHERE locations_id = '{{ locations_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND node_pools_id = '{{ node_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND version = '{{ version }}'
;
```
</TabItem>
<TabItem value="projects_zones_clusters_node_pools_fetch_node_pool_upgrade_info">

Fetch upgrade information of a specific node pool.

```sql
SELECT
autoUpgradeStatus,
customImageInfo,
endOfExtendedSupportTimestamp,
endOfStandardSupportTimestamp,
minorTargetVersion,
patchTargetVersion,
pausedReason,
upgradeDetails
FROM google.container.node_pool_upgrade_info
WHERE zones_id = '{{ zones_id }}' -- required
AND clusters_id = '{{ clusters_id }}' -- required
AND node_pools_id = '{{ node_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND version = '{{ version }}'
;
```
</TabItem>
</Tabs>
