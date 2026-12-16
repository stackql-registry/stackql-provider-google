--- 
title: slices
hide_title: false
hide_table_of_contents: false
keywords:
  - slices
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the slices resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>slices</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="slices" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.slices" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Output only. The resource name of the ModelEvaluationSlice.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelEvaluationSlice was created.</td>
</tr>
<tr>
    <td><CopyableCode code="metrics" /></td>
    <td><code>any</code></td>
    <td>Output only. Sliced evaluation metrics of the Model. The schema of the metrics is stored in metrics_schema_uri</td>
</tr>
<tr>
    <td><CopyableCode code="metricsSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Points to a YAML file stored on Google Cloud Storage describing the metrics of this ModelEvaluationSlice. The schema is defined as an OpenAPI 3.0.2 [Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.2.md#schemaObject).</td>
</tr>
<tr>
    <td><CopyableCode code="modelExplanation" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated explanation metrics for the Model's prediction output over the data this ModelEvaluation uses. This field is populated only if the Model is evaluated with explanations, and only for tabular Models. (id: GoogleCloudAiplatformV1ModelExplanation)</td>
</tr>
<tr>
    <td><CopyableCode code="slice" /></td>
    <td><code>object</code></td>
    <td>Output only. The slice of the test data that is used to evaluate the Model. (id: GoogleCloudAiplatformV1ModelEvaluationSliceSlice)</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Output only. The resource name of the ModelEvaluationSlice.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this ModelEvaluationSlice was created.</td>
</tr>
<tr>
    <td><CopyableCode code="metrics" /></td>
    <td><code>any</code></td>
    <td>Output only. Sliced evaluation metrics of the Model. The schema of the metrics is stored in metrics_schema_uri</td>
</tr>
<tr>
    <td><CopyableCode code="metricsSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Points to a YAML file stored on Google Cloud Storage describing the metrics of this ModelEvaluationSlice. The schema is defined as an OpenAPI 3.0.2 [Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.2.md#schemaObject).</td>
</tr>
<tr>
    <td><CopyableCode code="modelExplanation" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated explanation metrics for the Model's prediction output over the data this ModelEvaluation uses. This field is populated only if the Model is evaluated with explanations, and only for tabular Models. (id: GoogleCloudAiplatformV1ModelExplanation)</td>
</tr>
<tr>
    <td><CopyableCode code="slice" /></td>
    <td><code>object</code></td>
    <td>Output only. The slice of the test data that is used to evaluate the Model. (id: GoogleCloudAiplatformV1ModelEvaluationSliceSlice)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-slices_id"><code>slices_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a ModelEvaluationSlice.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists ModelEvaluationSlices in a ModelEvaluation.</td>
</tr>
<tr>
    <td><a href="#batch_import"><CopyableCode code="batch_import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-modelsId"><code>modelsId</code></a>, <a href="#parameter-evaluationsId"><code>evaluationsId</code></a>, <a href="#parameter-slicesId"><code>slicesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports a list of externally generated EvaluatedAnnotations.</td>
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
<tr id="parameter-evaluationsId">
    <td><CopyableCode code="evaluationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-evaluations_id">
    <td><CopyableCode code="evaluations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: evaluationsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-modelsId">
    <td><CopyableCode code="modelsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-models_id">
    <td><CopyableCode code="models_id" /></td>
    <td><code>string</code></td>
    <td> (wire: modelsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-slicesId">
    <td><CopyableCode code="slicesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-slices_id">
    <td><CopyableCode code="slices_id" /></td>
    <td><code>string</code></td>
    <td> (wire: slicesId)</td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a ModelEvaluationSlice.

```sql
SELECT
name,
createTime,
metrics,
metricsSchemaUri,
modelExplanation,
slice
FROM google.aiplatform.slices
WHERE locations_id = '{{ locations_id }}' -- required
AND models_id = '{{ models_id }}' -- required
AND evaluations_id = '{{ evaluations_id }}' -- required
AND slices_id = '{{ slices_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ModelEvaluationSlices in a ModelEvaluation.

```sql
SELECT
name,
createTime,
metrics,
metricsSchemaUri,
modelExplanation,
slice
FROM google.aiplatform.slices
WHERE locations_id = '{{ locations_id }}' -- required
AND models_id = '{{ models_id }}' -- required
AND evaluations_id = '{{ evaluations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="batch_import"
    values={[
        { label: 'batch_import', value: 'batch_import' }
    ]}
>
<TabItem value="batch_import">

Imports a list of externally generated EvaluatedAnnotations.

```sql
EXEC google.aiplatform.slices.batch_import 
@locationsId='{{ locationsId }}' --required, 
@modelsId='{{ modelsId }}' --required, 
@evaluationsId='{{ evaluationsId }}' --required, 
@slicesId='{{ slicesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"evaluatedAnnotations": "{{ evaluatedAnnotations }}"
}'
;
```
</TabItem>
</Tabs>
