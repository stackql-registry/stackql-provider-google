--- 
title: analysis_rules
hide_title: false
hide_table_of_contents: false
keywords:
  - analysis_rules
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the analysis_rules resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>analysis_rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="analysis_rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.analysis_rules" /></td></tr>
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
    <td>Identifier. The resource name of the analysis rule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/analysisRules/&#123;analysis_rule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td>If true, apply this rule to conversations. Otherwise, this rule is inactive and saved as a draft.</td>
</tr>
<tr>
    <td><CopyableCode code="analysisPercentage" /></td>
    <td><code>number (double)</code></td>
    <td>Percentage of conversations that we should apply this analysis setting automatically, between [0, 1]. For example, 0.1 means 10%. Conversations are sampled in a determenestic way. The original runtime_percentage & upload percentage will be replaced by defining filters on the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="annotatorSelector" /></td>
    <td><code>object</code></td>
    <td>Selector of annotators to run and the phrase matchers to use for conversations that matches the conversation_filter. If not specified, NO annotators will be run. (id: GoogleCloudContactcenterinsightsV1AnnotatorSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="conversationFilter" /></td>
    <td><code>string</code></td>
    <td>Filter for the conversations that should apply this analysis rule. An empty filter means this analysis rule applies to all conversations. Refer to https://cloud.google.com/contact-center/insights/docs/filtering for details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this analysis rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name of the analysis rule.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which this analysis rule was updated.</td>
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
    <td>Identifier. The resource name of the analysis rule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/analysisRules/&#123;analysis_rule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td>If true, apply this rule to conversations. Otherwise, this rule is inactive and saved as a draft.</td>
</tr>
<tr>
    <td><CopyableCode code="analysisPercentage" /></td>
    <td><code>number (double)</code></td>
    <td>Percentage of conversations that we should apply this analysis setting automatically, between [0, 1]. For example, 0.1 means 10%. Conversations are sampled in a determenestic way. The original runtime_percentage & upload percentage will be replaced by defining filters on the conversation.</td>
</tr>
<tr>
    <td><CopyableCode code="annotatorSelector" /></td>
    <td><code>object</code></td>
    <td>Selector of annotators to run and the phrase matchers to use for conversations that matches the conversation_filter. If not specified, NO annotators will be run. (id: GoogleCloudContactcenterinsightsV1AnnotatorSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="conversationFilter" /></td>
    <td><code>string</code></td>
    <td>Filter for the conversations that should apply this analysis rule. An empty filter means this analysis rule applies to all conversations. Refer to https://cloud.google.com/contact-center/insights/docs/filtering for details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this analysis rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name of the analysis rule.</td>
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
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which this analysis rule was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-analysis_rules_id"><code>analysis_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a analysis rule.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists analysis rules.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a analysis rule.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-analysis_rules_id"><code>analysis_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a analysis rule.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-analysis_rules_id"><code>analysis_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a analysis rule.</td>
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
<tr id="parameter-analysis_rules_id">
    <td><CopyableCode code="analysis_rules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: analysisRulesId)</td>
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

Get a analysis rule.

```sql
SELECT
name,
active,
analysisPercentage,
annotatorSelector,
conversationFilter,
createTime,
displayName,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.analysis_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND analysis_rules_id = '{{ analysis_rules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists analysis rules.

```sql
SELECT
name,
active,
analysisPercentage,
annotatorSelector,
conversationFilter,
createTime,
displayName,
satisfiesPzi,
satisfiesPzs,
updateTime
FROM google.contactcenterinsights.analysis_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a analysis rule.

```sql
INSERT INTO google.contactcenterinsights.analysis_rules (
data__active,
data__analysisPercentage,
data__annotatorSelector,
data__conversationFilter,
data__displayName,
data__name,
locations_id,
projectsId
)
SELECT 
{{ active }},
{{ analysisPercentage }},
'{{ annotatorSelector }}',
'{{ conversationFilter }}',
'{{ displayName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
active,
analysisPercentage,
annotatorSelector,
conversationFilter,
createTime,
displayName,
satisfiesPzi,
satisfiesPzs,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: analysis_rules
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the analysis_rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the analysis_rules resource.
    - name: active
      value: {{ active }}
      description: |
        If true, apply this rule to conversations. Otherwise, this rule is inactive and saved as a draft.
    - name: analysisPercentage
      value: {{ analysisPercentage }}
      description: |
        Percentage of conversations that we should apply this analysis setting automatically, between [0, 1]. For example, 0.1 means 10%. Conversations are sampled in a determenestic way. The original runtime_percentage & upload percentage will be replaced by defining filters on the conversation.
    - name: annotatorSelector
      description: |
        Selector of annotators to run and the phrase matchers to use for conversations that matches the conversation_filter. If not specified, NO annotators will be run.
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
    - name: conversationFilter
      value: "{{ conversationFilter }}"
      description: |
        Filter for the conversations that should apply this analysis rule. An empty filter means this analysis rule applies to all conversations. Refer to https://cloud.google.com/contact-center/insights/docs/filtering for details.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Display Name of the analysis rule.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the analysis rule. Format: projects/{project}/locations/{location}/analysisRules/{analysis_rule}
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

Updates a analysis rule.

```sql
UPDATE google.contactcenterinsights.analysis_rules
SET 
data__active = {{ active }},
data__analysisPercentage = {{ analysisPercentage }},
data__annotatorSelector = '{{ annotatorSelector }}',
data__conversationFilter = '{{ conversationFilter }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND analysis_rules_id = '{{ analysis_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
active,
analysisPercentage,
annotatorSelector,
conversationFilter,
createTime,
displayName,
satisfiesPzi,
satisfiesPzs,
updateTime;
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

Deletes a analysis rule.

```sql
DELETE FROM google.contactcenterinsights.analysis_rules
WHERE locations_id = '{{ locations_id }}' --required
AND analysis_rules_id = '{{ analysis_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
