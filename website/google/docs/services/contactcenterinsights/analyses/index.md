--- 
title: analyses
hide_title: false
hide_table_of_contents: false
keywords:
  - analyses
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the analyses resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>analyses</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="analyses" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.analyses" /></td></tr>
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
    <td>Immutable. The resource name of the analysis. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/analyses/&#123;analysis&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="analysisResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of the analysis, which is populated when the analysis finishes. (id: GoogleCloudContactcenterinsightsV1AnalysisResult)</td>
</tr>
<tr>
    <td><CopyableCode code="annotatorSelector" /></td>
    <td><code>object</code></td>
    <td>To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run. (id: GoogleCloudContactcenterinsightsV1AnnotatorSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the analysis was created, which occurs when the long-running operation completes.</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the analysis was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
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
    <td>Immutable. The resource name of the analysis. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/analyses/&#123;analysis&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="analysisResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of the analysis, which is populated when the analysis finishes. (id: GoogleCloudContactcenterinsightsV1AnalysisResult)</td>
</tr>
<tr>
    <td><CopyableCode code="annotatorSelector" /></td>
    <td><code>object</code></td>
    <td>To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run. (id: GoogleCloudContactcenterinsightsV1AnnotatorSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the analysis was created, which occurs when the long-running operation completes.</td>
</tr>
<tr>
    <td><CopyableCode code="requestTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the analysis was requested.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-analyses_id"><code>analyses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an analysis.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists analyses.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an analysis. The long running operation is done when the analysis has completed.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-analyses_id"><code>analyses_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an analysis.</td>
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
<tr id="parameter-analyses_id">
    <td><CopyableCode code="analyses_id" /></td>
    <td><code>string</code></td>
    <td> (wire: analysesId)</td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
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

Gets an analysis.

```sql
SELECT
name,
analysisResult,
annotatorSelector,
createTime,
requestTime,
satisfiesPzi,
satisfiesPzs
FROM google.contactcenterinsights.analyses
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND analyses_id = '{{ analyses_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists analyses.

```sql
SELECT
name,
analysisResult,
annotatorSelector,
createTime,
requestTime,
satisfiesPzi,
satisfiesPzs
FROM google.contactcenterinsights.analyses
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Creates an analysis. The long running operation is done when the analysis has completed.

```sql
INSERT INTO google.contactcenterinsights.analyses (
data__annotatorSelector,
data__name,
locations_id,
conversations_id,
projectsId
)
SELECT 
'{{ annotatorSelector }}',
'{{ name }}',
'{{ locations_id }}',
'{{ conversations_id }}',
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
- name: analyses
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the analyses resource.
    - name: conversations_id
      value: "{{ conversations_id }}"
      description: Required parameter for the analyses resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the analyses resource.
    - name: annotatorSelector
      description: |
        To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.
      value:
        issueModels:
          - "{{ issueModels }}"
        phraseMatchers:
          - "{{ phraseMatchers }}"
        qaConfig:
          scorecardList:
            qaScorecardRevisions:
              - "{{ qaScorecardRevisions }}"
        runAutoLabelingAnnotator: {{ runAutoLabelingAnnotator }}
        runEntityAnnotator: {{ runEntityAnnotator }}
        runIntentAnnotator: {{ runIntentAnnotator }}
        runInterruptionAnnotator: {{ runInterruptionAnnotator }}
        runIssueModelAnnotator: {{ runIssueModelAnnotator }}
        runPhraseMatcherAnnotator: {{ runPhraseMatcherAnnotator }}
        runQaAnnotator: {{ runQaAnnotator }}
        runSentimentAnnotator: {{ runSentimentAnnotator }}
        runSilenceAnnotator: {{ runSilenceAnnotator }}
        runSummarizationAnnotator: {{ runSummarizationAnnotator }}
        summarizationConfig:
          conversationProfile: "{{ conversationProfile }}"
          generator: "{{ generator }}"
          summarizationModel: "{{ summarizationModel }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}
`}</CodeBlock>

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

Deletes an analysis.

```sql
DELETE FROM google.contactcenterinsights.analyses
WHERE locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND analyses_id = '{{ analyses_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
