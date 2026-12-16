--- 
title: config
hide_title: false
hide_table_of_contents: false
keywords:
  - config
  - datalineage
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the config resource in the google datalineage service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datalineage.config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_config_get"
    values={[
        { label: 'folders_locations_config_get', value: 'folders_locations_config_get' },
        { label: 'organizations_locations_config_get', value: 'organizations_locations_config_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="folders_locations_config_get">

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
    <td>Identifier. The resource name of the config. Format: `organizations/&#123;organization_id&#125;/locations/global/config` `folders/&#123;folder_id&#125;/locations/global/config` `projects/&#123;project_id&#125;/locations/global/config` `projects/&#123;project_number&#125;/locations/global/config`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a config from overwriting each other. It is required that systems make use of the `etag` in the read-modify-write cycle to perform config updates in order to avoid race conditions: An `etag` is returned in the response to `GetConfig`, and systems are expected to put that etag in the request to `UpdateConfig` to ensure that their change will be applied to the same version of the config. If an `etag` is not provided in the call to `UpdateConfig`, then the existing config, if any, will be overwritten.</td>
</tr>
<tr>
    <td><CopyableCode code="ingestion" /></td>
    <td><code>object</code></td>
    <td>Optional. Ingestion rule for Data Lineage ingestion. (id: GoogleCloudDatacatalogLineageConfigmanagementV1ConfigIngestion)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_config_get">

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
    <td>Identifier. The resource name of the config. Format: `organizations/&#123;organization_id&#125;/locations/global/config` `folders/&#123;folder_id&#125;/locations/global/config` `projects/&#123;project_id&#125;/locations/global/config` `projects/&#123;project_number&#125;/locations/global/config`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a config from overwriting each other. It is required that systems make use of the `etag` in the read-modify-write cycle to perform config updates in order to avoid race conditions: An `etag` is returned in the response to `GetConfig`, and systems are expected to put that etag in the request to `UpdateConfig` to ensure that their change will be applied to the same version of the config. If an `etag` is not provided in the call to `UpdateConfig`, then the existing config, if any, will be overwritten.</td>
</tr>
<tr>
    <td><CopyableCode code="ingestion" /></td>
    <td><code>object</code></td>
    <td>Optional. Ingestion rule for Data Lineage ingestion. (id: GoogleCloudDatacatalogLineageConfigmanagementV1ConfigIngestion)</td>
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
    <td>Identifier. The resource name of the config. Format: `organizations/&#123;organization_id&#125;/locations/global/config` `folders/&#123;folder_id&#125;/locations/global/config` `projects/&#123;project_id&#125;/locations/global/config` `projects/&#123;project_number&#125;/locations/global/config`</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. `etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a config from overwriting each other. It is required that systems make use of the `etag` in the read-modify-write cycle to perform config updates in order to avoid race conditions: An `etag` is returned in the response to `GetConfig`, and systems are expected to put that etag in the request to `UpdateConfig` to ensure that their change will be applied to the same version of the config. If an `etag` is not provided in the call to `UpdateConfig`, then the existing config, if any, will be overwritten.</td>
</tr>
<tr>
    <td><CopyableCode code="ingestion" /></td>
    <td><code>object</code></td>
    <td>Optional. Ingestion rule for Data Lineage ingestion. (id: GoogleCloudDatacatalogLineageConfigmanagementV1ConfigIngestion)</td>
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
    <td><a href="#folders_locations_config_get"><CopyableCode code="folders_locations_config_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Get the Config for a given resource.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_get"><CopyableCode code="organizations_locations_config_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Get the Config for a given resource.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get the Config for a given resource.</td>
</tr>
<tr>
    <td><a href="#folders_locations_config_patch"><CopyableCode code="folders_locations_config_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Update the Config for a given resource.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_config_patch"><CopyableCode code="organizations_locations_config_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Update the Config for a given resource.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Update the Config for a given resource.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_locations_config_get"
    values={[
        { label: 'folders_locations_config_get', value: 'folders_locations_config_get' },
        { label: 'organizations_locations_config_get', value: 'organizations_locations_config_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="folders_locations_config_get">

Get the Config for a given resource.

```sql
SELECT
name,
etag,
ingestion
FROM google.datalineage.config
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_config_get">

Get the Config for a given resource.

```sql
SELECT
name,
etag,
ingestion
FROM google.datalineage.config
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Get the Config for a given resource.

```sql
SELECT
name,
etag,
ingestion
FROM google.datalineage.config
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_locations_config_patch"
    values={[
        { label: 'folders_locations_config_patch', value: 'folders_locations_config_patch' },
        { label: 'organizations_locations_config_patch', value: 'organizations_locations_config_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="folders_locations_config_patch">

Update the Config for a given resource.

```sql
UPDATE google.datalineage.config
SET 
data__etag = '{{ etag }}',
data__ingestion = '{{ ingestion }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
RETURNING
name,
etag,
ingestion;
```
</TabItem>
<TabItem value="organizations_locations_config_patch">

Update the Config for a given resource.

```sql
UPDATE google.datalineage.config
SET 
data__etag = '{{ etag }}',
data__ingestion = '{{ ingestion }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
RETURNING
name,
etag,
ingestion;
```
</TabItem>
<TabItem value="patch">

Update the Config for a given resource.

```sql
UPDATE google.datalineage.config
SET 
data__etag = '{{ etag }}',
data__ingestion = '{{ ingestion }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
etag,
ingestion;
```
</TabItem>
</Tabs>
