--- 
title: evaluations
hide_title: false
hide_table_of_contents: false
keywords:
  - evaluations
  - workloadmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the evaluations resource in the google workloadmanager service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.workloadmanager.evaluations" /></td></tr>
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
    <td>Name of resource that has the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/evaluations/&#123;evaluation_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDestination" /></td>
    <td><code>object</code></td>
    <td>Optional. The BigQuery destination for detailed evaluation results. If this field is specified, the results of each evaluation execution are exported to BigQuery. (id: BigQueryDestination)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customRulesBucket" /></td>
    <td><code>string</code></td>
    <td>The Cloud Storage bucket name for custom rules.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="evaluationType" /></td>
    <td><code>string</code></td>
    <td>Evaluation type. (EVALUATION_TYPE_UNSPECIFIED, SAP, SQL_SERVER, OTHER)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Customer-managed encryption key name, in the format projects/*/locations/*/keyRings/*/cryptoKeys/*. The key will be used for CMEK encryption of the evaluation resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Resource filter for an evaluation defining the scope of resources to be evaluated. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output only] The current lifecycle state of the evaluation resource. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="ruleNames" /></td>
    <td><code>array</code></td>
    <td>The names of the rules used for this evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="schedule" /></td>
    <td><code>string</code></td>
    <td>Crontab format schedule for scheduled evaluation, currently only supports the following fixed schedules: * `0 */1 * * *` # Hourly * `0 */6 * * *` # Every 6 hours * `0 */12 * * *` # Every 12 hours * `0 0 */1 * *` # Daily * `0 0 */7 * *` # Weekly * `0 0 */14 * *` # Every 14 days * `0 0 1 */1 *` # Monthly</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp.</td>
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
    <td>Name of resource that has the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/evaluations/&#123;evaluation_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="bigQueryDestination" /></td>
    <td><code>object</code></td>
    <td>Optional. The BigQuery destination for detailed evaluation results. If this field is specified, the results of each evaluation execution are exported to BigQuery. (id: BigQueryDestination)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customRulesBucket" /></td>
    <td><code>string</code></td>
    <td>The Cloud Storage bucket name for custom rules.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the Evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="evaluationType" /></td>
    <td><code>string</code></td>
    <td>Evaluation type. (EVALUATION_TYPE_UNSPECIFIED, SAP, SQL_SERVER, OTHER)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Customer-managed encryption key name, in the format projects/*/locations/*/keyRings/*/cryptoKeys/*. The key will be used for CMEK encryption of the evaluation resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceFilter" /></td>
    <td><code>object</code></td>
    <td>Resource filter for an evaluation defining the scope of resources to be evaluated. (id: ResourceFilter)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output only] The current lifecycle state of the evaluation resource. (id: ResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="ruleNames" /></td>
    <td><code>array</code></td>
    <td>The names of the rules used for this evaluation.</td>
</tr>
<tr>
    <td><CopyableCode code="schedule" /></td>
    <td><code>string</code></td>
    <td>Crontab format schedule for scheduled evaluation, currently only supports the following fixed schedules: * `0 */1 * * *` # Hourly * `0 */6 * * *` # Every 6 hours * `0 */12 * * *` # Every 12 hours * `0 0 */1 * *` # Daily * `0 0 */7 * *` # Weekly * `0 0 */14 * *` # Every 14 days * `0 0 1 */1 *` # Monthly</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Evaluation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Evaluations in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-evaluation_id"><code>evaluation_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Evaluation in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Evaluation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-evaluations_id"><code>evaluations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Evaluation.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-evaluation_id">
    <td><CopyableCode code="evaluation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: evaluationId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a single Evaluation.

```sql
SELECT
name,
bigQueryDestination,
createTime,
customRulesBucket,
description,
evaluationType,
kmsKey,
labels,
resourceFilter,
resourceStatus,
ruleNames,
schedule,
updateTime
FROM google.workloadmanager.evaluations
WHERE locations_id = '{{ locations_id }}' -- required
AND evaluations_id = '{{ evaluations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Evaluations in a given project and location.

```sql
SELECT
name,
bigQueryDestination,
createTime,
customRulesBucket,
description,
evaluationType,
kmsKey,
labels,
resourceFilter,
resourceStatus,
ruleNames,
schedule,
updateTime
FROM google.workloadmanager.evaluations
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

Creates a new Evaluation in a given project and location.

```sql
INSERT INTO google.workloadmanager.evaluations (
data__bigQueryDestination,
data__customRulesBucket,
data__description,
data__evaluationType,
data__kmsKey,
data__labels,
data__name,
data__resourceFilter,
data__ruleNames,
data__schedule,
locations_id,
projectsId,
evaluation_id,
request_id
)
SELECT 
'{{ bigQueryDestination }}',
'{{ customRulesBucket }}',
'{{ description }}',
'{{ evaluationType }}',
'{{ kmsKey }}',
'{{ labels }}',
'{{ name }}',
'{{ resourceFilter }}',
'{{ ruleNames }}',
'{{ schedule }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ evaluation_id }}',
'{{ request_id }}'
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
- name: evaluations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the evaluations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the evaluations resource.
    - name: bigQueryDestination
      description: |
        Optional. The BigQuery destination for detailed evaluation results. If this field is specified, the results of each evaluation execution are exported to BigQuery.
      value:
        createNewResultsTable: {{ createNewResultsTable }}
        destinationDataset: "{{ destinationDataset }}"
    - name: customRulesBucket
      value: "{{ customRulesBucket }}"
      description: |
        The Cloud Storage bucket name for custom rules.
    - name: description
      value: "{{ description }}"
      description: |
        Description of the Evaluation.
    - name: evaluationType
      value: "{{ evaluationType }}"
      description: |
        Evaluation type.
      valid_values: ['EVALUATION_TYPE_UNSPECIFIED', 'SAP', 'SQL_SERVER', 'OTHER']
    - name: kmsKey
      value: "{{ kmsKey }}"
      description: |
        Optional. Immutable. Customer-managed encryption key name, in the format projects/*/locations/*/keyRings/*/cryptoKeys/*. The key will be used for CMEK encryption of the evaluation resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels as key value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Name of resource that has the form \`projects/{project_id}/locations/{location_id}/evaluations/{evaluation_id}\`.
    - name: resourceFilter
      description: |
        Resource filter for an evaluation defining the scope of resources to be evaluated.
      value:
        gceInstanceFilter:
          serviceAccounts:
            - "{{ serviceAccounts }}"
        inclusionLabels: "{{ inclusionLabels }}"
        resourceIdPatterns:
          - "{{ resourceIdPatterns }}"
        scopes:
          - "{{ scopes }}"
    - name: ruleNames
      value:
        - "{{ ruleNames }}"
      description: |
        The names of the rules used for this evaluation.
    - name: schedule
      value: "{{ schedule }}"
      description: |
        Crontab format schedule for scheduled evaluation, currently only supports the following fixed schedules: * \`0 */1 * * *\` # Hourly * \`0 */6 * * *\` # Every 6 hours * \`0 */12 * * *\` # Every 12 hours * \`0 0 */1 * *\` # Daily * \`0 0 */7 * *\` # Weekly * \`0 0 */14 * *\` # Every 14 days * \`0 0 1 */1 *\` # Monthly
    - name: evaluation_id
      value: "{{ evaluation_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single Evaluation.

```sql
UPDATE google.workloadmanager.evaluations
SET 
data__bigQueryDestination = '{{ bigQueryDestination }}',
data__customRulesBucket = '{{ customRulesBucket }}',
data__description = '{{ description }}',
data__evaluationType = '{{ evaluationType }}',
data__kmsKey = '{{ kmsKey }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__resourceFilter = '{{ resourceFilter }}',
data__ruleNames = '{{ ruleNames }}',
data__schedule = '{{ schedule }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND evaluations_id = '{{ evaluations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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

Deletes a single Evaluation.

```sql
DELETE FROM google.workloadmanager.evaluations
WHERE locations_id = '{{ locations_id }}' --required
AND evaluations_id = '{{ evaluations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
