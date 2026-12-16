--- 
title: db_nodes
hide_title: false
hide_table_of_contents: false
keywords:
  - db_nodes
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the db_nodes resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>db_nodes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="db_nodes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.db_nodes" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'projects_locations_exadb_vm_clusters_db_nodes_list', value: 'projects_locations_exadb_vm_clusters_db_nodes_list' }
    ]}
>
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
    <td>Identifier. The name of the database node resource in the following format: projects/&#123;project&#125;/locations/&#123;location&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;/dbNodes/&#123;db_node&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Various properties of the database node. (id: DbNodeProperties)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_exadb_vm_clusters_db_nodes_list">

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
    <td>Identifier. The name of the database node resource in the following format: projects/&#123;project&#125;/locations/&#123;location&#125;/cloudVmClusters/&#123;cloud_vm_cluster&#125;/dbNodes/&#123;db_node&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Various properties of the database node. (id: DbNodeProperties)</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_vm_clusters_id"><code>cloud_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the database nodes of a VM Cluster.</td>
</tr>
<tr>
    <td><a href="#projects_locations_exadb_vm_clusters_db_nodes_list"><CopyableCode code="projects_locations_exadb_vm_clusters_db_nodes_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-exadb_vm_clusters_id"><code>exadb_vm_clusters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the database nodes of a VM Cluster.</td>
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
<tr id="parameter-cloud_vm_clusters_id">
    <td><CopyableCode code="cloud_vm_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudVmClustersId)</td>
</tr>
<tr id="parameter-exadb_vm_clusters_id">
    <td><CopyableCode code="exadb_vm_clusters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: exadbVmClustersId)</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' },
        { label: 'projects_locations_exadb_vm_clusters_db_nodes_list', value: 'projects_locations_exadb_vm_clusters_db_nodes_list' }
    ]}
>
<TabItem value="list">

Lists the database nodes of a VM Cluster.

```sql
SELECT
name,
properties
FROM google.oracledatabase.db_nodes
WHERE locations_id = '{{ locations_id }}' -- required
AND cloud_vm_clusters_id = '{{ cloud_vm_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_exadb_vm_clusters_db_nodes_list">

Lists the database nodes of a VM Cluster.

```sql
SELECT
name,
properties
FROM google.oracledatabase.db_nodes
WHERE locations_id = '{{ locations_id }}' -- required
AND exadb_vm_clusters_id = '{{ exadb_vm_clusters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
