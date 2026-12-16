--- 
title: server_config
hide_title: false
hide_table_of_contents: false
keywords:
  - server_config
  - container
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the server_config resource in the google container service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>server_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="server_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.container.server_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_get_server_config"
    values={[
        { label: 'projects_locations_get_server_config', value: 'projects_locations_get_server_config' }
    ]}
>
<TabItem value="projects_locations_get_server_config">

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
    <td><CopyableCode code="channels" /></td>
    <td><code>array</code></td>
    <td>List of release channel configurations.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultClusterVersion" /></td>
    <td><code>string</code></td>
    <td>Version of Kubernetes the service deploys by default.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultImageType" /></td>
    <td><code>string</code></td>
    <td>Default image type.</td>
</tr>
<tr>
    <td><CopyableCode code="validImageTypes" /></td>
    <td><code>array</code></td>
    <td>List of valid image types.</td>
</tr>
<tr>
    <td><CopyableCode code="validMasterVersions" /></td>
    <td><code>array</code></td>
    <td>List of valid master versions, in descending order.</td>
</tr>
<tr>
    <td><CopyableCode code="validNodeVersions" /></td>
    <td><code>array</code></td>
    <td>List of valid node upgrade target versions, in descending order.</td>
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
    <td><a href="#projects_locations_get_server_config"><CopyableCode code="projects_locations_get_server_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-zone"><code>zone</code></a></td>
    <td>Returns configuration info about the Google Kubernetes Engine service.</td>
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
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_get_server_config"
    values={[
        { label: 'projects_locations_get_server_config', value: 'projects_locations_get_server_config' }
    ]}
>
<TabItem value="projects_locations_get_server_config">

Returns configuration info about the Google Kubernetes Engine service.

```sql
SELECT
channels,
defaultClusterVersion,
defaultImageType,
validImageTypes,
validMasterVersions,
validNodeVersions
FROM google.container.server_config
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND project_id = '{{ project_id }}'
AND zone = '{{ zone }}'
;
```
</TabItem>
</Tabs>
