--- 
title: studies
hide_title: false
hide_table_of_contents: false
keywords:
  - studies
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the studies resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>studies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="studies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.studies" /></td></tr>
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
    <td>Output only. The name of a study. The study's globally unique identifier. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/studies/&#123;study&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the study was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Describes the Study, default value is empty string.</td>
</tr>
<tr>
    <td><CopyableCode code="inactiveReason" /></td>
    <td><code>string</code></td>
    <td>Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a Study. (STATE_UNSPECIFIED, ACTIVE, INACTIVE, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="studySpec" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration of the Study. (id: GoogleCloudAiplatformV1StudySpec)</td>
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
    <td>Output only. The name of a study. The study's globally unique identifier. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/studies/&#123;study&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the study was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Describes the Study, default value is empty string.</td>
</tr>
<tr>
    <td><CopyableCode code="inactiveReason" /></td>
    <td><code>string</code></td>
    <td>Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The detailed state of a Study. (STATE_UNSPECIFIED, ACTIVE, INACTIVE, COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="studySpec" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration of the Study. (id: GoogleCloudAiplatformV1StudySpec)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-studies_id"><code>studies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Study by name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the studies in a region for an associated project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Study. A resource name will be generated after creation of the Study.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-studies_id"><code>studies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Study.</td>
</tr>
<tr>
    <td><a href="#lookup"><CopyableCode code="lookup" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Looks a study up using the user-defined display_name field instead of the fully qualified resource name.</td>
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
<tr id="parameter-studies_id">
    <td><CopyableCode code="studies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: studiesId)</td>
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

Gets a Study by name.

```sql
SELECT
name,
createTime,
displayName,
inactiveReason,
state,
studySpec
FROM google.aiplatform.studies
WHERE locations_id = '{{ locations_id }}' -- required
AND studies_id = '{{ studies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the studies in a region for an associated project.

```sql
SELECT
name,
createTime,
displayName,
inactiveReason,
state,
studySpec
FROM google.aiplatform.studies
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

Creates a Study. A resource name will be generated after creation of the Study.

```sql
INSERT INTO google.aiplatform.studies (
data__displayName,
data__studySpec,
locations_id,
projectsId
)
SELECT 
'{{ displayName }}',
'{{ studySpec }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
displayName,
inactiveReason,
state,
studySpec
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: studies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the studies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the studies resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Describes the Study, default value is empty string.
    - name: studySpec
      description: |
        Required. Configuration of the Study.
      value:
        algorithm: "{{ algorithm }}"
        convexAutomatedStoppingSpec:
          learningRateParameterName: "{{ learningRateParameterName }}"
          maxStepCount: "{{ maxStepCount }}"
          minMeasurementCount: "{{ minMeasurementCount }}"
          minStepCount: "{{ minStepCount }}"
          updateAllStoppedTrials: {{ updateAllStoppedTrials }}
          useElapsedDuration: {{ useElapsedDuration }}
        decayCurveStoppingSpec:
          useElapsedDuration: {{ useElapsedDuration }}
        measurementSelectionType: "{{ measurementSelectionType }}"
        medianAutomatedStoppingSpec:
          useElapsedDuration: {{ useElapsedDuration }}
        metrics:
          - goal: "{{ goal }}"
            metricId: "{{ metricId }}"
            safetyConfig:
              desiredMinSafeTrialsFraction: {{ desiredMinSafeTrialsFraction }}
              safetyThreshold: {{ safetyThreshold }}
        observationNoise: "{{ observationNoise }}"
        parameters:
          - categoricalValueSpec:
              defaultValue: "{{ defaultValue }}"
              values:
                - "{{ values }}"
            conditionalParameterSpecs: "{{ conditionalParameterSpecs }}"
            discreteValueSpec:
              defaultValue: {{ defaultValue }}
              values:
                - {{ values }}
            doubleValueSpec:
              defaultValue: {{ defaultValue }}
              maxValue: {{ maxValue }}
              minValue: {{ minValue }}
            integerValueSpec:
              defaultValue: "{{ defaultValue }}"
              maxValue: "{{ maxValue }}"
              minValue: "{{ minValue }}"
            parameterId: "{{ parameterId }}"
            scaleType: "{{ scaleType }}"
        studyStoppingConfig:
          maxDurationNoProgress: "{{ maxDurationNoProgress }}"
          maxNumTrials: {{ maxNumTrials }}
          maxNumTrialsNoProgress: {{ maxNumTrialsNoProgress }}
          maximumRuntimeConstraint:
            endTime: "{{ endTime }}"
            maxDuration: "{{ maxDuration }}"
          minNumTrials: {{ minNumTrials }}
          minimumRuntimeConstraint:
            endTime: "{{ endTime }}"
            maxDuration: "{{ maxDuration }}"
          shouldStopAsap: {{ shouldStopAsap }}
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

Deletes a Study.

```sql
DELETE FROM google.aiplatform.studies
WHERE locations_id = '{{ locations_id }}' --required
AND studies_id = '{{ studies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="lookup"
    values={[
        { label: 'lookup', value: 'lookup' }
    ]}
>
<TabItem value="lookup">

Looks a study up using the user-defined display_name field instead of the fully qualified resource name.

```sql
EXEC google.aiplatform.studies.lookup 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"displayName": "{{ displayName }}"
}'
;
```
</TabItem>
</Tabs>
