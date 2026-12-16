--- 
title: models
hide_title: false
hide_table_of_contents: false
keywords:
  - models
  - translate
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the models resource in the google translate service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>models</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="models" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.translate.models" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_models_get"
    values={[
        { label: 'projects_locations_models_get', value: 'projects_locations_models_get' },
        { label: 'projects_locations_models_list', value: 'projects_locations_models_list' }
    ]}
>
<TabItem value="projects_locations_models_get">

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
    <td>The resource name of the model, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/models/&#123;model_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the model resource was created, which is also when the training started.</td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td>Required. The dataset from which the model is trained, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLanguageCode" /></td>
    <td><code>string</code></td>
    <td>Output only. The BCP-47 language code of the source language.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLanguageCode" /></td>
    <td><code>string</code></td>
    <td>Output only. The BCP-47 language code of the target language.</td>
</tr>
<tr>
    <td><CopyableCode code="testExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to test the model.</td>
</tr>
<tr>
    <td><CopyableCode code="trainExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to train the model.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this model was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validateExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to validate the model.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_models_list">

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
    <td>The resource name of the model, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/models/&#123;model_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the model resource was created, which is also when the training started.</td>
</tr>
<tr>
    <td><CopyableCode code="dataset" /></td>
    <td><code>string</code></td>
    <td>Required. The dataset from which the model is trained, in form of `projects/&#123;project-number-or-id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceLanguageCode" /></td>
    <td><code>string</code></td>
    <td>Output only. The BCP-47 language code of the source language.</td>
</tr>
<tr>
    <td><CopyableCode code="targetLanguageCode" /></td>
    <td><code>string</code></td>
    <td>Output only. The BCP-47 language code of the target language.</td>
</tr>
<tr>
    <td><CopyableCode code="testExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to test the model.</td>
</tr>
<tr>
    <td><CopyableCode code="trainExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to train the model.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this model was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="validateExampleCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of examples (sentence pairs) used to validate the model.</td>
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
    <td><a href="#projects_locations_models_get"><CopyableCode code="projects_locations_models_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a model.</td>
</tr>
<tr>
    <td><a href="#projects_locations_models_list"><CopyableCode code="projects_locations_models_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists models.</td>
</tr>
<tr>
    <td><a href="#projects_locations_models_create"><CopyableCode code="projects_locations_models_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Model.</td>
</tr>
<tr>
    <td><a href="#projects_locations_models_delete"><CopyableCode code="projects_locations_models_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-models_id"><code>models_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a model.</td>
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
    defaultValue="projects_locations_models_get"
    values={[
        { label: 'projects_locations_models_get', value: 'projects_locations_models_get' },
        { label: 'projects_locations_models_list', value: 'projects_locations_models_list' }
    ]}
>
<TabItem value="projects_locations_models_get">

Gets a model.

```sql
SELECT
name,
createTime,
dataset,
displayName,
sourceLanguageCode,
targetLanguageCode,
testExampleCount,
trainExampleCount,
updateTime,
validateExampleCount
FROM google.translate.models
WHERE locations_id = '{{ locations_id }}' -- required
AND models_id = '{{ models_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_models_list">

Lists models.

```sql
SELECT
name,
createTime,
dataset,
displayName,
sourceLanguageCode,
targetLanguageCode,
testExampleCount,
trainExampleCount,
updateTime,
validateExampleCount
FROM google.translate.models
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="projects_locations_models_create"
    values={[
        { label: 'projects_locations_models_create', value: 'projects_locations_models_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_models_create">

Creates a Model.

```sql
INSERT INTO google.translate.models (
data__dataset,
data__displayName,
data__name,
locations_id,
projectsId
)
SELECT 
'{{ dataset }}',
'{{ displayName }}',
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
- name: models
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the models resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the models resource.
    - name: dataset
      value: "{{ dataset }}"
      description: |
        Required. The dataset from which the model is trained, in form of \`projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}\`
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the model, in form of \`projects/{project-number-or-id}/locations/{location_id}/models/{model_id}\`
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_models_delete"
    values={[
        { label: 'projects_locations_models_delete', value: 'projects_locations_models_delete' }
    ]}
>
<TabItem value="projects_locations_models_delete">

Deletes a model.

```sql
DELETE FROM google.translate.models
WHERE locations_id = '{{ locations_id }}' --required
AND models_id = '{{ models_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
