--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the locations resource in the google aiplatform service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.locations" /></td></tr>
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
    <td>Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: `"us-east1"`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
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
    <td>Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The friendly name for this location, typically a nearby city name. For example, "Tokyo".</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Cross-service attributes for the location. For example &#123;"cloud.googleapis.com/region": "us-east1"&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="locationId" /></td>
    <td><code>string</code></td>
    <td>The canonical id for this location. For example: `"us-east1"`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Service-specific metadata. For example the available capacity at the given location.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets information about a location.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-extra_location_types"><code>extra_location_types</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/&#123;project&#125;`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.</td>
</tr>
<tr>
    <td><a href="#ask_contexts"><CopyableCode code="ask_contexts" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Agentic Retrieval Ask API for RAG.</td>
</tr>
<tr>
    <td><a href="#async_retrieve_contexts"><CopyableCode code="async_retrieve_contexts" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Asynchronous API to retrieves relevant contexts for a query.</td>
</tr>
<tr>
    <td><a href="#augment_prompt"><CopyableCode code="augment_prompt" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Given an input prompt, it returns augmented prompt from vertex rag store to guide LLM towards generating grounded responses.</td>
</tr>
<tr>
    <td><a href="#corroborate_content"><CopyableCode code="corroborate_content" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Given an input text, it returns a score that evaluates the factuality of the text. It also extracts and returns claims from the text and provides supporting facts.</td>
</tr>
<tr>
    <td><a href="#deploy"><CopyableCode code="deploy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deploys a model to a new endpoint.</td>
</tr>
<tr>
    <td><a href="#evaluate_dataset"><CopyableCode code="evaluate_dataset" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Evaluates a dataset based on a set of given metrics.</td>
</tr>
<tr>
    <td><a href="#evaluate_instances"><CopyableCode code="evaluate_instances" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Evaluates instances based on a given metric.</td>
</tr>
<tr>
    <td><a href="#generate_instance_rubrics"><CopyableCode code="generate_instance_rubrics" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates rubrics for a given prompt. A rubric represents a single testable criterion for evaluation. One input prompt could have multiple rubrics This RPC allows users to get suggested rubrics based on provided prompt, which can then be reviewed and used for subsequent evaluations.</td>
</tr>
<tr>
    <td><a href="#generate_loss_clusters"><CopyableCode code="generate_loss_clusters" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates loss clusters from evaluation results. This is a statelss API method that would not modify the EvaluationSet resource.</td>
</tr>
<tr>
    <td><a href="#generate_synthetic_data"><CopyableCode code="generate_synthetic_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates synthetic (artificial) data based on a description</td>
</tr>
<tr>
    <td><a href="#generate_user_scenarios"><CopyableCode code="generate_user_scenarios" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates user scenarios for agent evaluation.</td>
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
<tr id="parameter-extra_location_types">
    <td><CopyableCode code="extra_location_types" /></td>
    <td><code>string</code></td>
    <td> (wire: extraLocationTypes)</td>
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

Gets information about a location.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.aiplatform.locations
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists information about the supported locations for this service. This method lists locations based on the resource scope provided in the ListLocationsRequest.name field: * **Global locations**: If `name` is empty, the method lists the public locations available to all projects. * **Project-specific locations**: If `name` follows the format `projects/&#123;project&#125;`, the method lists locations visible to that specific project. This includes public, private, or other project-specific locations enabled for the project. For gRPC and client library implementations, the resource name is passed as the `name` field. For direct service calls, the resource name is incorporated into the request path based on the specific service implementation and version.

```sql
SELECT
name,
displayName,
labels,
locationId,
metadata
FROM google.aiplatform.locations
WHERE projectsId = '{{ projectsId }}' -- required
AND extra_location_types = '{{ extra_location_types }}'
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="ask_contexts"
    values={[
        { label: 'ask_contexts', value: 'ask_contexts' },
        { label: 'async_retrieve_contexts', value: 'async_retrieve_contexts' },
        { label: 'augment_prompt', value: 'augment_prompt' },
        { label: 'corroborate_content', value: 'corroborate_content' },
        { label: 'deploy', value: 'deploy' },
        { label: 'evaluate_dataset', value: 'evaluate_dataset' },
        { label: 'evaluate_instances', value: 'evaluate_instances' },
        { label: 'generate_instance_rubrics', value: 'generate_instance_rubrics' },
        { label: 'generate_loss_clusters', value: 'generate_loss_clusters' },
        { label: 'generate_synthetic_data', value: 'generate_synthetic_data' },
        { label: 'generate_user_scenarios', value: 'generate_user_scenarios' }
    ]}
>
<TabItem value="ask_contexts">

Agentic Retrieval Ask API for RAG.

```sql
EXEC google.aiplatform.locations.ask_contexts 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"query": "{{ query }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="async_retrieve_contexts">

Asynchronous API to retrieves relevant contexts for a query.

```sql
EXEC google.aiplatform.locations.async_retrieve_contexts 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"query": "{{ query }}", 
"tools": "{{ tools }}"
}'
;
```
</TabItem>
<TabItem value="augment_prompt">

Given an input prompt, it returns augmented prompt from vertex rag store to guide LLM towards generating grounded responses.

```sql
EXEC google.aiplatform.locations.augment_prompt 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"contents": "{{ contents }}", 
"model": "{{ model }}", 
"vertexRagStore": "{{ vertexRagStore }}"
}'
;
```
</TabItem>
<TabItem value="corroborate_content">

Given an input text, it returns a score that evaluates the factuality of the text. It also extracts and returns claims from the text and provides supporting facts.

```sql
EXEC google.aiplatform.locations.corroborate_content 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"content": "{{ content }}", 
"facts": "{{ facts }}", 
"parameters": "{{ parameters }}"
}'
;
```
</TabItem>
<TabItem value="deploy">

Deploys a model to a new endpoint.

```sql
EXEC google.aiplatform.locations.deploy 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"deployConfig": "{{ deployConfig }}", 
"endpointConfig": "{{ endpointConfig }}", 
"huggingFaceModelId": "{{ huggingFaceModelId }}", 
"modelConfig": "{{ modelConfig }}", 
"publisherModelName": "{{ publisherModelName }}"
}'
;
```
</TabItem>
<TabItem value="evaluate_dataset">

Evaluates a dataset based on a set of given metrics.

```sql
EXEC google.aiplatform.locations.evaluate_dataset 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"autoraterConfig": "{{ autoraterConfig }}", 
"dataset": "{{ dataset }}", 
"location": "{{ location }}", 
"metrics": "{{ metrics }}", 
"outputConfig": "{{ outputConfig }}"
}'
;
```
</TabItem>
<TabItem value="evaluate_instances">

Evaluates instances based on a given metric.

```sql
EXEC google.aiplatform.locations.evaluate_instances 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"allowCrossRegionModel": {{ allowCrossRegionModel }}, 
"autoraterConfig": "{{ autoraterConfig }}", 
"bleuInput": "{{ bleuInput }}", 
"coherenceInput": "{{ coherenceInput }}", 
"cometInput": "{{ cometInput }}", 
"exactMatchInput": "{{ exactMatchInput }}", 
"fluencyInput": "{{ fluencyInput }}", 
"fulfillmentInput": "{{ fulfillmentInput }}", 
"groundednessInput": "{{ groundednessInput }}", 
"instance": "{{ instance }}", 
"location": "{{ location }}", 
"metricSources": "{{ metricSources }}", 
"metrics": "{{ metrics }}", 
"metricxInput": "{{ metricxInput }}", 
"pairwiseMetricInput": "{{ pairwiseMetricInput }}", 
"pairwiseQuestionAnsweringQualityInput": "{{ pairwiseQuestionAnsweringQualityInput }}", 
"pairwiseSummarizationQualityInput": "{{ pairwiseSummarizationQualityInput }}", 
"pointwiseMetricInput": "{{ pointwiseMetricInput }}", 
"questionAnsweringCorrectnessInput": "{{ questionAnsweringCorrectnessInput }}", 
"questionAnsweringHelpfulnessInput": "{{ questionAnsweringHelpfulnessInput }}", 
"questionAnsweringQualityInput": "{{ questionAnsweringQualityInput }}", 
"questionAnsweringRelevanceInput": "{{ questionAnsweringRelevanceInput }}", 
"rougeInput": "{{ rougeInput }}", 
"rubricBasedInstructionFollowingInput": "{{ rubricBasedInstructionFollowingInput }}", 
"safetyInput": "{{ safetyInput }}", 
"summarizationHelpfulnessInput": "{{ summarizationHelpfulnessInput }}", 
"summarizationQualityInput": "{{ summarizationQualityInput }}", 
"summarizationVerbosityInput": "{{ summarizationVerbosityInput }}", 
"toolCallValidInput": "{{ toolCallValidInput }}", 
"toolNameMatchInput": "{{ toolNameMatchInput }}", 
"toolParameterKeyMatchInput": "{{ toolParameterKeyMatchInput }}", 
"toolParameterKvMatchInput": "{{ toolParameterKvMatchInput }}", 
"trajectoryAnyOrderMatchInput": "{{ trajectoryAnyOrderMatchInput }}", 
"trajectoryExactMatchInput": "{{ trajectoryExactMatchInput }}", 
"trajectoryInOrderMatchInput": "{{ trajectoryInOrderMatchInput }}", 
"trajectoryPrecisionInput": "{{ trajectoryPrecisionInput }}", 
"trajectoryRecallInput": "{{ trajectoryRecallInput }}", 
"trajectorySingleToolUseInput": "{{ trajectorySingleToolUseInput }}"
}'
;
```
</TabItem>
<TabItem value="generate_instance_rubrics">

Generates rubrics for a given prompt. A rubric represents a single testable criterion for evaluation. One input prompt could have multiple rubrics This RPC allows users to get suggested rubrics based on provided prompt, which can then be reviewed and used for subsequent evaluations.

```sql
EXEC google.aiplatform.locations.generate_instance_rubrics 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"agentConfig": "{{ agentConfig }}", 
"allowCrossRegionModel": {{ allowCrossRegionModel }}, 
"contents": "{{ contents }}", 
"location": "{{ location }}", 
"metricResourceName": "{{ metricResourceName }}", 
"predefinedRubricGenerationSpec": "{{ predefinedRubricGenerationSpec }}", 
"rubricGenerationSpec": "{{ rubricGenerationSpec }}"
}'
;
```
</TabItem>
<TabItem value="generate_loss_clusters">

Generates loss clusters from evaluation results. This is a statelss API method that would not modify the EvaluationSet resource.

```sql
EXEC google.aiplatform.locations.generate_loss_clusters 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"configs": "{{ configs }}", 
"evaluationSet": "{{ evaluationSet }}", 
"inlineResults": "{{ inlineResults }}"
}'
;
```
</TabItem>
<TabItem value="generate_synthetic_data">

Generates synthetic (artificial) data based on a description

```sql
EXEC google.aiplatform.locations.generate_synthetic_data 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"count": {{ count }}, 
"examples": "{{ examples }}", 
"outputFieldSpecs": "{{ outputFieldSpecs }}", 
"taskDescription": "{{ taskDescription }}"
}'
;
```
</TabItem>
<TabItem value="generate_user_scenarios">

Generates user scenarios for agent evaluation.

```sql
EXEC google.aiplatform.locations.generate_user_scenarios 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"agents": "{{ agents }}", 
"allowCrossRegionModel": {{ allowCrossRegionModel }}, 
"geminiAgentConfig": "{{ geminiAgentConfig }}", 
"rootAgentId": "{{ rootAgentId }}", 
"userScenarioGenerationConfig": "{{ userScenarioGenerationConfig }}"
}'
;
```
</TabItem>
</Tabs>
