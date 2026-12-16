--- 
title: online_evaluators
hide_title: false
hide_table_of_contents: false
keywords:
  - online_evaluators
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the online_evaluators resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>online_evaluators</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="online_evaluators" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.online_evaluators" /></td></tr>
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
    <td>Identifier. The resource name of the OnlineEvaluator. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/onlineEvaluators/&#123;id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="agentResource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the agent that the OnlineEvaluator evaluates periodically. This value is used to filter the traces with a matching cloud.resource_id and link the evaluation results with relevant dashboards/UIs. This field is immutable. Once set, it cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudObservability" /></td>
    <td><code>object</code></td>
    <td>Data source for the OnlineEvaluator, based on Google Cloud Observability stack (Cloud Trace & Cloud Logging). (id: GoogleCloudAiplatformV1OnlineEvaluatorCloudObservability)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration for the OnlineEvaluator. (id: GoogleCloudAiplatformV1OnlineEvaluatorConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the OnlineEvaluator was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for the OnlineEvaluator. The name doesn't have to be unique. The name can consist of any UTF-8 characters. The maximum length is `63` characters. If the display name exceeds max characters, an `INVALID_ARGUMENT` error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="metricSources" /></td>
    <td><code>array</code></td>
    <td>Required. A list of metric sources to be used for evaluating samples. At least one MetricSource must be provided. Right now, only predefined metrics and registered metrics are supported. Every registered metric must have `display_name` (or `title`) and `score_range` defined. Otherwise, the evaluations will fail. The maximum number of `metric_sources` is 25.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the OnlineEvaluator. (STATE_UNSPECIFIED, ACTIVE, SUSPENDED, FAILED, WARNING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Contains additional information about the state of the OnlineEvaluator. This is used to provide more details in the event of a failure.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the OnlineEvaluator was last updated.</td>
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
    <td>Identifier. The resource name of the OnlineEvaluator. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/onlineEvaluators/&#123;id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="agentResource" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The name of the agent that the OnlineEvaluator evaluates periodically. This value is used to filter the traces with a matching cloud.resource_id and link the evaluation results with relevant dashboards/UIs. This field is immutable. Once set, it cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudObservability" /></td>
    <td><code>object</code></td>
    <td>Data source for the OnlineEvaluator, based on Google Cloud Observability stack (Cloud Trace & Cloud Logging). (id: GoogleCloudAiplatformV1OnlineEvaluatorCloudObservability)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration for the OnlineEvaluator. (id: GoogleCloudAiplatformV1OnlineEvaluatorConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the OnlineEvaluator was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable name for the OnlineEvaluator. The name doesn't have to be unique. The name can consist of any UTF-8 characters. The maximum length is `63` characters. If the display name exceeds max characters, an `INVALID_ARGUMENT` error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="metricSources" /></td>
    <td><code>array</code></td>
    <td>Required. A list of metric sources to be used for evaluating samples. At least one MetricSource must be provided. Right now, only predefined metrics and registered metrics are supported. Every registered metric must have `display_name` (or `title`) and `score_range` defined. Otherwise, the evaluations will fail. The maximum number of `metric_sources` is 25.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the OnlineEvaluator. (STATE_UNSPECIFIED, ACTIVE, SUSPENDED, FAILED, WARNING)</td>
</tr>
<tr>
    <td><CopyableCode code="stateDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Contains additional information about the state of the OnlineEvaluator. This is used to provide more details in the event of a failure.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the OnlineEvaluator was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-online_evaluators_id"><code>online_evaluators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of an OnlineEvaluator.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the OnlineEvaluators for the given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an OnlineEvaluator in the given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-online_evaluators_id"><code>online_evaluators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the fields of an OnlineEvaluator.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-online_evaluators_id"><code>online_evaluators_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an OnlineEvaluator.</td>
</tr>
<tr>
    <td><a href="#activate"><CopyableCode code="activate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-onlineEvaluatorsId"><code>onlineEvaluatorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Activates an OnlineEvaluator.</td>
</tr>
<tr>
    <td><a href="#suspend"><CopyableCode code="suspend" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-onlineEvaluatorsId"><code>onlineEvaluatorsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Suspends an OnlineEvaluator. When an OnlineEvaluator is suspended, it won't run any evaluations until it is activated again.</td>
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
<tr id="parameter-onlineEvaluatorsId">
    <td><CopyableCode code="onlineEvaluatorsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-online_evaluators_id">
    <td><CopyableCode code="online_evaluators_id" /></td>
    <td><code>string</code></td>
    <td> (wire: onlineEvaluatorsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets details of an OnlineEvaluator.

```sql
SELECT
name,
agentResource,
cloudObservability,
config,
createTime,
displayName,
metricSources,
state,
stateDetails,
updateTime
FROM google.aiplatform.online_evaluators
WHERE locations_id = '{{ locations_id }}' -- required
AND online_evaluators_id = '{{ online_evaluators_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the OnlineEvaluators for the given project and location.

```sql
SELECT
name,
agentResource,
cloudObservability,
config,
createTime,
displayName,
metricSources,
state,
stateDetails,
updateTime
FROM google.aiplatform.online_evaluators
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates an OnlineEvaluator in the given project and location.

```sql
INSERT INTO google.aiplatform.online_evaluators (
data__agentResource,
data__cloudObservability,
data__config,
data__displayName,
data__metricSources,
data__name,
locations_id,
projectsId
)
SELECT 
'{{ agentResource }}',
'{{ cloudObservability }}',
'{{ config }}',
'{{ displayName }}',
'{{ metricSources }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: online_evaluators
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the online_evaluators resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the online_evaluators resource.
    - name: agentResource
      value: "{{ agentResource }}"
      description: |
        Required. Immutable. The name of the agent that the OnlineEvaluator evaluates periodically. This value is used to filter the traces with a matching cloud.resource_id and link the evaluation results with relevant dashboards/UIs. This field is immutable. Once set, it cannot be changed.
    - name: cloudObservability
      description: |
        Data source for the OnlineEvaluator, based on Google Cloud Observability stack (Cloud Trace & Cloud Logging).
      value:
        logView: "{{ logView }}"
        openTelemetry:
          semconvVersion: "{{ semconvVersion }}"
        sessionScope:
          filter:
            - duration:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              modelCallErrors:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              modelCalls:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              serviceVersion:
                values:
                  - "{{ values }}"
              toolCallErrors:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              toolCalls:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              totalTokenUsage:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              userTurns:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
          inactivityTrigger:
            threshold: "{{ threshold }}"
        traceScope:
          filter:
            - duration:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
              serviceVersion:
                values:
                  - "{{ values }}"
              totalTokenUsage:
                comparisonOperator: "{{ comparisonOperator }}"
                value: {{ value }}
        traceView: "{{ traceView }}"
    - name: config
      description: |
        Required. Configuration for the OnlineEvaluator.
      value:
        maxEvaluatedSamplesPerRun: "{{ maxEvaluatedSamplesPerRun }}"
        randomSampling:
          percentage: {{ percentage }}
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable name for the OnlineEvaluator. The name doesn't have to be unique. The name can consist of any UTF-8 characters. The maximum length is \`63\` characters. If the display name exceeds max characters, an \`INVALID_ARGUMENT\` error is returned.
    - name: metricSources
      description: |
        Required. A list of metric sources to be used for evaluating samples. At least one MetricSource must be provided. Right now, only predefined metrics and registered metrics are supported. Every registered metric must have \`display_name\` (or \`title\`) and \`score_range\` defined. Otherwise, the evaluations will fail. The maximum number of \`metric_sources\` is 25.
      value:
        - metric:
            aggregationMetrics:
              - "{{ aggregationMetrics }}"
            bleuSpec:
              useEffectiveOrder: {{ useEffectiveOrder }}
            computationBasedMetricSpec:
              parameters: "{{ parameters }}"
              type: "{{ type }}"
            customCodeExecutionSpec:
              evaluationFunction: "{{ evaluationFunction }}"
            exactMatchSpec: "{{ exactMatchSpec }}"
            llmBasedMetricSpec:
              additionalConfig: "{{ additionalConfig }}"
              judgeAutoraterConfig:
                autoraterModel: "{{ autoraterModel }}"
                flipEnabled: {{ flipEnabled }}
                generationConfig:
                  audioTimestamp: {{ audioTimestamp }}
                  audioTranscriptionConfig: "{{ audioTranscriptionConfig }}"
                  candidateCount: {{ candidateCount }}
                  enableAffectiveDialog: {{ enableAffectiveDialog }}
                  frequencyPenalty: {{ frequencyPenalty }}
                  imageConfig: "{{ imageConfig }}"
                  logprobs: {{ logprobs }}
                  maxOutputTokens: {{ maxOutputTokens }}
                  mediaResolution: "{{ mediaResolution }}"
                  presencePenalty: {{ presencePenalty }}
                  responseFormat: "{{ responseFormat }}"
                  responseJsonSchema: "{{ responseJsonSchema }}"
                  responseLogprobs: {{ responseLogprobs }}
                  responseMimeType: "{{ responseMimeType }}"
                  responseModalities: "{{ responseModalities }}"
                  responseSchema: "{{ responseSchema }}"
                  routingConfig: "{{ routingConfig }}"
                  seed: {{ seed }}
                  speechConfig: "{{ speechConfig }}"
                  stopSequences: "{{ stopSequences }}"
                  temperature: {{ temperature }}
                  thinkingConfig: "{{ thinkingConfig }}"
                  topK: {{ topK }}
                  topP: {{ topP }}
                  translationConfig: "{{ translationConfig }}"
                samplingCount: {{ samplingCount }}
              metricPromptTemplate: "{{ metricPromptTemplate }}"
              predefinedRubricGenerationSpec:
                metricSpecName: "{{ metricSpecName }}"
                metricSpecParameters: "{{ metricSpecParameters }}"
              resultParserConfig:
                customCodeParserConfig:
                  parsingFunction: "{{ parsingFunction }}"
              rubricGenerationSpec:
                modelConfig:
                  autoraterModel: "{{ autoraterModel }}"
                  flipEnabled: {{ flipEnabled }}
                  generationConfig: "{{ generationConfig }}"
                  samplingCount: {{ samplingCount }}
                promptTemplate: "{{ promptTemplate }}"
                rubricContentType: "{{ rubricContentType }}"
                rubricTypeOntology:
                  - "{{ rubricTypeOntology }}"
              rubricGroupKey: "{{ rubricGroupKey }}"
              systemInstruction: "{{ systemInstruction }}"
            metadata:
              otherMetadata: "{{ otherMetadata }}"
              scoreRange:
                description: "{{ description }}"
                max: {{ max }}
                min: {{ min }}
                step: {{ step }}
              title: "{{ title }}"
            pairwiseMetricSpec:
              baselineResponseFieldName: "{{ baselineResponseFieldName }}"
              candidateResponseFieldName: "{{ candidateResponseFieldName }}"
              customOutputFormatConfig:
                returnRawOutput: {{ returnRawOutput }}
              metricPromptTemplate: "{{ metricPromptTemplate }}"
              systemInstruction: "{{ systemInstruction }}"
            pointwiseMetricSpec:
              customOutputFormatConfig:
                returnRawOutput: {{ returnRawOutput }}
              metricPromptTemplate: "{{ metricPromptTemplate }}"
              systemInstruction: "{{ systemInstruction }}"
            predefinedMetricSpec:
              metricSpecName: "{{ metricSpecName }}"
              metricSpecParameters: "{{ metricSpecParameters }}"
            rougeSpec:
              rougeType: "{{ rougeType }}"
              splitSummaries: {{ splitSummaries }}
              useStemmer: {{ useStemmer }}
          metricResourceName: "{{ metricResourceName }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the OnlineEvaluator. Format: projects/{project}/locations/{location}/onlineEvaluators/{id}.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the fields of an OnlineEvaluator.

```sql
UPDATE google.aiplatform.online_evaluators
SET 
data__agentResource = '{{ agentResource }}',
data__cloudObservability = '{{ cloudObservability }}',
data__config = '{{ config }}',
data__displayName = '{{ displayName }}',
data__metricSources = '{{ metricSources }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND online_evaluators_id = '{{ online_evaluators_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes an OnlineEvaluator.

```sql
DELETE FROM google.aiplatform.online_evaluators
WHERE locations_id = '{{ locations_id }}' --required
AND online_evaluators_id = '{{ online_evaluators_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="activate"
    values={[
        { label: 'activate', value: 'activate' },
        { label: 'suspend', value: 'suspend' }
    ]}
>
<TabItem value="activate">

Activates an OnlineEvaluator.

```sql
EXEC google.aiplatform.online_evaluators.activate 
@locationsId='{{ locationsId }}' --required, 
@onlineEvaluatorsId='{{ onlineEvaluatorsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="suspend">

Suspends an OnlineEvaluator. When an OnlineEvaluator is suspended, it won't run any evaluations until it is activated again.

```sql
EXEC google.aiplatform.online_evaluators.suspend 
@locationsId='{{ locationsId }}' --required, 
@onlineEvaluatorsId='{{ onlineEvaluatorsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
