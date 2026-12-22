--- 
title: evaluations
hide_title: false
hide_table_of_contents: false
keywords:
  - evaluations
  - documentai
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the evaluations resource in the google documentai service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>evaluations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="evaluations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.documentai.evaluations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_processors_processor_versions_evaluations_get"
    values={[
        { label: 'projects_locations_processors_processor_versions_evaluations_get', value: 'projects_locations_processors_processor_versions_evaluations_get' },
        { label: 'projects_locations_processors_processor_versions_evaluations_list', value: 'projects_locations_processors_processor_versions_evaluations_list' }
    ]}
>
<TabItem value="projects_locations_processors_processor_versions_evaluations_get">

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
    <td>The resource name of the evaluation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/processors/&#123;processor&#125;/processorVersions/&#123;processor_version&#125;/evaluations/&#123;evaluation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allEntitiesMetrics" /></td>
    <td><code>object</code></td>
    <td>Metrics for all the entities in aggregate. (id: GoogleCloudDocumentaiV1EvaluationMultiConfidenceMetrics)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time that the evaluation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="documentCounters" /></td>
    <td><code>object</code></td>
    <td>Counters for the documents used in the evaluation. (id: GoogleCloudDocumentaiV1EvaluationCounters)</td>
</tr>
<tr>
    <td><CopyableCode code="entityMetrics" /></td>
    <td><code>object</code></td>
    <td>Metrics across confidence levels, for different entities.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>The KMS key name used for encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersionName" /></td>
    <td><code>string</code></td>
    <td>The KMS key version with which data is encrypted.</td>
</tr>
<tr>
    <td><CopyableCode code="revisions" /></td>
    <td><code>array</code></td>
    <td>Contains all revisions of the evaluation, excluding the latest one.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_processors_processor_versions_evaluations_list">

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
    <td>The resource name of the evaluation. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/processors/&#123;processor&#125;/processorVersions/&#123;processor_version&#125;/evaluations/&#123;evaluation&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allEntitiesMetrics" /></td>
    <td><code>object</code></td>
    <td>Metrics for all the entities in aggregate. (id: GoogleCloudDocumentaiV1EvaluationMultiConfidenceMetrics)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time that the evaluation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="documentCounters" /></td>
    <td><code>object</code></td>
    <td>Counters for the documents used in the evaluation. (id: GoogleCloudDocumentaiV1EvaluationCounters)</td>
</tr>
<tr>
    <td><CopyableCode code="entityMetrics" /></td>
    <td><code>object</code></td>
    <td>Metrics across confidence levels, for different entities.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>The KMS key name used for encryption.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersionName" /></td>
    <td><code>string</code></td>
    <td>The KMS key version with which data is encrypted.</td>
</tr>
<tr>
    <td><CopyableCode code="revisions" /></td>
    <td><code>array</code></td>
    <td>Contains all revisions of the evaluation, excluding the latest one.</td>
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
    <td><a href="#projects_locations_processors_processor_versions_evaluations_get"><CopyableCode code="projects_locations_processors_processor_versions_evaluations_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processors_id"><code>processors_id</code></a>, <a href="#parameter-processor_versions_id"><code>processor_versions_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves a specific evaluation.</td>
</tr>
<tr>
    <td><a href="#projects_locations_processors_processor_versions_evaluations_list"><CopyableCode code="projects_locations_processors_processor_versions_evaluations_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processors_id"><code>processors_id</code></a>, <a href="#parameter-processor_versions_id"><code>processor_versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Retrieves a set of evaluations for a given processor version.</td>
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
<tr id="parameter-evaluations_id">
    <td><CopyableCode code="evaluations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: evaluationsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-processor_versions_id">
    <td><CopyableCode code="processor_versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: processorVersionsId)</td>
</tr>
<tr id="parameter-processors_id">
    <td><CopyableCode code="processors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: processorsId)</td>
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
    defaultValue="projects_locations_processors_processor_versions_evaluations_get"
    values={[
        { label: 'projects_locations_processors_processor_versions_evaluations_get', value: 'projects_locations_processors_processor_versions_evaluations_get' },
        { label: 'projects_locations_processors_processor_versions_evaluations_list', value: 'projects_locations_processors_processor_versions_evaluations_list' }
    ]}
>
<TabItem value="projects_locations_processors_processor_versions_evaluations_get">

Retrieves a specific evaluation.

```sql
SELECT
name,
allEntitiesMetrics,
createTime,
documentCounters,
entityMetrics,
kmsKeyName,
kmsKeyVersionName,
revisions
FROM google.documentai.evaluations
WHERE locations_id = '{{ locations_id }}' -- required
AND processors_id = '{{ processors_id }}' -- required
AND processor_versions_id = '{{ processor_versions_id }}' -- required
AND evaluations_id = '{{ evaluations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_processors_processor_versions_evaluations_list">

Retrieves a set of evaluations for a given processor version.

```sql
SELECT
name,
allEntitiesMetrics,
createTime,
documentCounters,
entityMetrics,
kmsKeyName,
kmsKeyVersionName,
revisions
FROM google.documentai.evaluations
WHERE locations_id = '{{ locations_id }}' -- required
AND processors_id = '{{ processors_id }}' -- required
AND processor_versions_id = '{{ processor_versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
