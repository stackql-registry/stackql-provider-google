--- 
title: trials_measurement
hide_title: false
hide_table_of_contents: false
keywords:
  - trials_measurement
  - ml
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the trials_measurement resource in the google ml service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>trials_measurement</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="trials_measurement" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ml.trials_measurement" /></td></tr>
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
    <td><a href="#projects_locations_studies_trials_add_measurement"><CopyableCode code="projects_locations_studies_trials_add_measurement" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-studies_id"><code>studies_id</code></a>, <a href="#parameter-trials_id"><code>trials_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Adds a measurement of the objective metrics to a trial. This measurement is assumed to have been taken before the trial is complete.</td>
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
<tr id="parameter-trials_id">
    <td><CopyableCode code="trials_id" /></td>
    <td><code>string</code></td>
    <td> (wire: trialsId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="projects_locations_studies_trials_add_measurement"
    values={[
        { label: 'projects_locations_studies_trials_add_measurement', value: 'projects_locations_studies_trials_add_measurement' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_studies_trials_add_measurement">

Adds a measurement of the objective metrics to a trial. This measurement is assumed to have been taken before the trial is complete.

```sql
INSERT INTO google.ml.trials_measurement (
data__measurement,
locations_id,
studies_id,
trials_id,
projectsId
)
SELECT 
'{{ measurement }}',
'{{ locations_id }}',
'{{ studies_id }}',
'{{ trials_id }}',
'{{ projectsId }}'
RETURNING
name,
clientId,
endTime,
finalMeasurement,
infeasibleReason,
measurements,
parameters,
startTime,
state,
trialInfeasible
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: trials_measurement
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the trials_measurement resource.
    - name: studies_id
      value: "{{ studies_id }}"
      description: Required parameter for the trials_measurement resource.
    - name: trials_id
      value: "{{ trials_id }}"
      description: Required parameter for the trials_measurement resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the trials_measurement resource.
    - name: measurement
      description: |
        Required. The measurement to be added to a trial.
      value:
        elapsedTime: "{{ elapsedTime }}"
        metrics:
          - metric: "{{ metric }}"
            value: {{ value }}
        stepCount: "{{ stepCount }}"
`}</CodeBlock>

</TabItem>
</Tabs>
