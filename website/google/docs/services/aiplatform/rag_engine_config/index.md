--- 
title: rag_engine_config
hide_title: false
hide_table_of_contents: false
keywords:
  - rag_engine_config
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the rag_engine_config resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>rag_engine_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="rag_engine_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.rag_engine_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_rag_engine_config"
    values={[
        { label: 'get_rag_engine_config', value: 'get_rag_engine_config' }
    ]}
>
<TabItem value="get_rag_engine_config">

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
    <td>Identifier. The name of the RagEngineConfig. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/ragEngineConfig`</td>
</tr>
<tr>
    <td><CopyableCode code="ragManagedDbConfig" /></td>
    <td><code>object</code></td>
    <td>The config of the RagManagedDb used by RagEngine. (id: GoogleCloudAiplatformV1RagManagedDbConfig)</td>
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
    <td><a href="#get_rag_engine_config"><CopyableCode code="get_rag_engine_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a RagEngineConfig.</td>
</tr>
<tr>
    <td><a href="#update_rag_engine_config"><CopyableCode code="update_rag_engine_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a RagEngineConfig.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_rag_engine_config"
    values={[
        { label: 'get_rag_engine_config', value: 'get_rag_engine_config' }
    ]}
>
<TabItem value="get_rag_engine_config">

Gets a RagEngineConfig.

```sql
SELECT
name,
ragManagedDbConfig
FROM google.aiplatform.rag_engine_config
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update_rag_engine_config"
    values={[
        { label: 'update_rag_engine_config', value: 'update_rag_engine_config' }
    ]}
>
<TabItem value="update_rag_engine_config">

Updates a RagEngineConfig.

```sql
UPDATE google.aiplatform.rag_engine_config
SET 
data__name = '{{ name }}',
data__ragManagedDbConfig = '{{ ragManagedDbConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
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
