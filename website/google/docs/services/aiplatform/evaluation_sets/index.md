--- 
title: evaluation_sets
hide_title: false
hide_table_of_contents: false
keywords:
  - evaluation_sets
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the evaluation_sets resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>evaluation_sets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="evaluation_sets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.evaluation_sets" /></td></tr>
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
    <td>Identifier. The resource name of the EvaluationSet. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/evaluationSets/&#123;evaluation_set&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentConfigs" /></td>
    <td><code>object</code></td>
    <td>Optional. Static configurations for each agent associated with the items in this set. Key: `agent_id` (matches the `author` field in `events`). Value: The static configuration of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this item was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the EvaluationSet.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer-managed encryption key spec for this EvaluationSet. If set, this EvaluationSet and its sub-resources will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="evaluationItems" /></td>
    <td><code>array</code></td>
    <td>Required. The EvaluationItems that are part of this dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your EvaluationSets. An EvaluationSet can have at most 64 labels. Label keys must be 1 to 63 characters (Unicode code points) long and must start with a lowercase letter. Label values can be empty and can be at most 63 characters long. Keys and values can each be at most 128 bytes when encoded in UTF-8, and can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Optional. Metadata for the EvaluationSet.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this item was last updated.</td>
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
    <td>Identifier. The resource name of the EvaluationSet. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/evaluationSets/&#123;evaluation_set&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentConfigs" /></td>
    <td><code>object</code></td>
    <td>Optional. Static configurations for each agent associated with the items in this set. Key: `agent_id` (matches the `author` field in `events`). Value: The static configuration of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this item was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the EvaluationSet.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Customer-managed encryption key spec for this EvaluationSet. If set, this EvaluationSet and its sub-resources will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="evaluationItems" /></td>
    <td><code>array</code></td>
    <td>Required. The EvaluationItems that are part of this dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels with user-defined metadata to organize your EvaluationSets. An EvaluationSet can have at most 64 labels. Label keys must be 1 to 63 characters (Unicode code points) long and must start with a lowercase letter. Label values can be empty and can be at most 63 characters long. Keys and values can each be at most 128 bytes when encoded in UTF-8, and can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Optional. Metadata for the EvaluationSet.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this item was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluation_sets_id"><code>evaluation_sets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an Evaluation Set.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Evaluation Sets.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an Evaluation Set.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluation_sets_id"><code>evaluation_sets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an Evaluation Set.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluation_sets_id"><code>evaluation_sets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an Evaluation Set.</td>
</tr>
<tr>
    <td><a href="#import"><CopyableCode code="import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports an Evaluation Set.</td>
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
<tr id="parameter-evaluation_sets_id">
    <td><CopyableCode code="evaluation_sets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: evaluationSetsId)</td>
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

Gets an Evaluation Set.

```sql
SELECT
name,
agentConfigs,
createTime,
displayName,
encryptionSpec,
evaluationItems,
labels,
metadata,
updateTime
FROM google.aiplatform.evaluation_sets
WHERE locations_id = '{{ locations_id }}' -- required
AND evaluation_sets_id = '{{ evaluation_sets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Evaluation Sets.

```sql
SELECT
name,
agentConfigs,
createTime,
displayName,
encryptionSpec,
evaluationItems,
labels,
metadata,
updateTime
FROM google.aiplatform.evaluation_sets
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

Creates an Evaluation Set.

```sql
INSERT INTO google.aiplatform.evaluation_sets (
data__agentConfigs,
data__displayName,
data__encryptionSpec,
data__evaluationItems,
data__labels,
data__metadata,
data__name,
locations_id,
projectsId
)
SELECT 
'{{ agentConfigs }}',
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ evaluationItems }}',
'{{ labels }}',
'{{ metadata }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
agentConfigs,
createTime,
displayName,
encryptionSpec,
evaluationItems,
labels,
metadata,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: evaluation_sets
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the evaluation_sets resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the evaluation_sets resource.
    - name: agentConfigs
      value: "{{ agentConfigs }}"
      description: |
        Optional. Static configurations for each agent associated with the items in this set. Key: \`agent_id\` (matches the \`author\` field in \`events\`). Value: The static configuration of the agent.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the EvaluationSet.
    - name: encryptionSpec
      description: |
        Optional. Customer-managed encryption key spec for this EvaluationSet. If set, this EvaluationSet and its sub-resources will be secured by this key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: evaluationItems
      value:
        - "{{ evaluationItems }}"
      description: |
        Required. The EvaluationItems that are part of this dataset.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels with user-defined metadata to organize your EvaluationSets. An EvaluationSet can have at most 64 labels. Label keys must be 1 to 63 characters (Unicode code points) long and must start with a lowercase letter. Label values can be empty and can be at most 63 characters long. Keys and values can each be at most 128 bytes when encoded in UTF-8, and can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed.
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Optional. Metadata for the EvaluationSet.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the EvaluationSet. Format: \`projects/{project}/locations/{location}/evaluationSets/{evaluation_set}\`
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

Updates an Evaluation Set.

```sql
UPDATE google.aiplatform.evaluation_sets
SET 
data__agentConfigs = '{{ agentConfigs }}',
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__evaluationItems = '{{ evaluationItems }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND evaluation_sets_id = '{{ evaluation_sets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
agentConfigs,
createTime,
displayName,
encryptionSpec,
evaluationItems,
labels,
metadata,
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

Deletes an Evaluation Set.

```sql
DELETE FROM google.aiplatform.evaluation_sets
WHERE locations_id = '{{ locations_id }}' --required
AND evaluation_sets_id = '{{ evaluation_sets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="import"
    values={[
        { label: 'import', value: 'import' }
    ]}
>
<TabItem value="import">

Imports an Evaluation Set.

```sql
EXEC google.aiplatform.evaluation_sets.import 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"agentEngineSource": "{{ agentEngineSource }}", 
"bigquerySource": "{{ bigquerySource }}", 
"cloudTraceSource": "{{ cloudTraceSource }}", 
"evaluationSet": "{{ evaluationSet }}", 
"gcsDestination": "{{ gcsDestination }}", 
"gcsSource": "{{ gcsSource }}", 
"inlineSource": "{{ inlineSource }}", 
"interactionsSource": "{{ interactionsSource }}"
}'
;
```
</TabItem>
</Tabs>
