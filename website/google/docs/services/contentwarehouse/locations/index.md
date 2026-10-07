--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - contentwarehouse
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contentwarehouse.locations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#initialize"><CopyableCode code="initialize" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Provisions resources for given tenant project. Returns a long running operation.</td>
</tr>
<tr>
    <td><a href="#run_pipeline"><CopyableCode code="run_pipeline" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Run a predefined pipeline.</td>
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
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="initialize"
    values={[
        { label: 'initialize', value: 'initialize' },
        { label: 'run_pipeline', value: 'run_pipeline' }
    ]}
>
<TabItem value="initialize">

Provisions resources for given tenant project. Returns a long running operation.

```sql
EXEC google.contentwarehouse.locations.initialize 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"accessControlMode": "{{ accessControlMode }}", 
"databaseType": "{{ databaseType }}", 
"documentCreatorDefaultRole": "{{ documentCreatorDefaultRole }}", 
"enableCalUserEmailLogging": {{ enableCalUserEmailLogging }}, 
"kmsKey": "{{ kmsKey }}"
}'
;
```
</TabItem>
<TabItem value="run_pipeline">

Run a predefined pipeline.

```sql
EXEC google.contentwarehouse.locations.run_pipeline 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"exportCdwPipeline": "{{ exportCdwPipeline }}", 
"gcsIngestPipeline": "{{ gcsIngestPipeline }}", 
"gcsIngestWithDocAiProcessorsPipeline": "{{ gcsIngestWithDocAiProcessorsPipeline }}", 
"processWithDocAiPipeline": "{{ processWithDocAiPipeline }}", 
"requestMetadata": "{{ requestMetadata }}"
}'
;
```
</TabItem>
</Tabs>
