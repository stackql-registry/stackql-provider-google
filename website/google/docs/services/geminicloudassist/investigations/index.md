--- 
title: investigations
hide_title: false
hide_table_of_contents: false
keywords:
  - investigations
  - geminicloudassist
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>investigations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="investigations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.geminicloudassist.investigations" /></td></tr>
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
    <td>Identifier. Name of the investigation, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/investigations/&#123;investigation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Additional annotations on the investigation. (id: InvestigationAnnotations)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the investigation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>Output only. The error if the investigation run failed. This field will only be set if `execution_state` is `INVESTIGATION_EXECUTION_STATE_FAILED`. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="executionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The execution state of the investigation. (INVESTIGATION_EXECUTION_STATE_UNSPECIFIED, INVESTIGATION_EXECUTION_STATE_RUNNING, INVESTIGATION_EXECUTION_STATE_MODIFIED, INVESTIGATION_EXECUTION_STATE_FAILED, INVESTIGATION_EXECUTION_STATE_CANCELLED, INVESTIGATION_EXECUTION_STATE_COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="observations" /></td>
    <td><code>object</code></td>
    <td>Optional. Observations about the project state that comprise the contents of the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="observerStatuses" /></td>
    <td><code>object</code></td>
    <td>Optional. Statuses of observers which have been invoked in order to run the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Run operation most recently performed on the investigation, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/operations/&#123;operation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="revision" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the investigation's current revision, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/investigations/&#123;investigation_id&#125;/revisions/&#123;revision_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="revisionIndex" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Index of the current revision of the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="revisionPredecessor" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the revision that was this revision's predecessor.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display title for the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the investigation was last updated.</td>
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
    <td>Identifier. Name of the investigation, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/investigations/&#123;investigation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Additional annotations on the investigation. (id: InvestigationAnnotations)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the investigation was created.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>object</code></td>
    <td>Output only. The error if the investigation run failed. This field will only be set if `execution_state` is `INVESTIGATION_EXECUTION_STATE_FAILED`. (id: Status)</td>
</tr>
<tr>
    <td><CopyableCode code="executionState" /></td>
    <td><code>string</code></td>
    <td>Output only. The execution state of the investigation. (INVESTIGATION_EXECUTION_STATE_UNSPECIFIED, INVESTIGATION_EXECUTION_STATE_RUNNING, INVESTIGATION_EXECUTION_STATE_MODIFIED, INVESTIGATION_EXECUTION_STATE_FAILED, INVESTIGATION_EXECUTION_STATE_CANCELLED, INVESTIGATION_EXECUTION_STATE_COMPLETED)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="observations" /></td>
    <td><code>object</code></td>
    <td>Optional. Observations about the project state that comprise the contents of the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="observerStatuses" /></td>
    <td><code>object</code></td>
    <td>Optional. Statuses of observers which have been invoked in order to run the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Run operation most recently performed on the investigation, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/operations/&#123;operation_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="revision" /></td>
    <td><code>string</code></td>
    <td>Output only. Resource name of the investigation's current revision, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/investigations/&#123;investigation_id&#125;/revisions/&#123;revision_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="revisionIndex" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Index of the current revision of the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="revisionPredecessor" /></td>
    <td><code>string</code></td>
    <td>Optional. The name of the revision that was this revision's predecessor.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display title for the investigation.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the investigation was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-investigations_id"><code>investigations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Investigation.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Investigations in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-investigation_id"><code>investigation_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deprecated: Investigations should only be created by the agent. Creates a new Investigation in a given project.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-investigations_id"><code>investigations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Deprecated: Investigations should only be modified by the agent. Updates the parameters of a single Investigation.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-investigations_id"><code>investigations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Investigation.</td>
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
<tr id="parameter-investigations_id">
    <td><CopyableCode code="investigations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: investigationsId)</td>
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
<tr id="parameter-investigation_id">
    <td><CopyableCode code="investigation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: investigationId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Gets details of a single Investigation.

```sql
SELECT
name,
annotations,
createTime,
error,
executionState,
labels,
observations,
observerStatuses,
operation,
revision,
revisionIndex,
revisionPredecessor,
title,
updateTime
FROM google.geminicloudassist.investigations
WHERE locations_id = '{{ locations_id }}' -- required
AND investigations_id = '{{ investigations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Investigations in a given project and location.

```sql
SELECT
name,
annotations,
createTime,
error,
executionState,
labels,
observations,
observerStatuses,
operation,
revision,
revisionIndex,
revisionPredecessor,
title,
updateTime
FROM google.geminicloudassist.investigations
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

Deprecated: Investigations should only be created by the agent. Creates a new Investigation in a given project.

```sql
INSERT INTO google.geminicloudassist.investigations (
data__annotations,
data__labels,
data__name,
data__observations,
data__observerStatuses,
data__revisionPredecessor,
data__title,
locations_id,
projectsId,
investigation_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ labels }}',
'{{ name }}',
'{{ observations }}',
'{{ observerStatuses }}',
'{{ revisionPredecessor }}',
'{{ title }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ investigation_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
annotations,
createTime,
error,
executionState,
labels,
observations,
observerStatuses,
operation,
revision,
revisionIndex,
revisionPredecessor,
title,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: investigations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the investigations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the investigations resource.
    - name: annotations
      description: |
        Optional. Additional annotations on the investigation.
      value:
        extrasMap: "{{ extrasMap }}"
        pagePath: "{{ pagePath }}"
        revisionLastRunInterval:
          endTime: "{{ endTime }}"
          startTime: "{{ startTime }}"
        supportCase: "{{ supportCase }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the investigation.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the investigation, of the form: projects/{project_number}/locations/{location_id}/investigations/{investigation_id}
    - name: observations
      value: "{{ observations }}"
      description: |
        Optional. Observations about the project state that comprise the contents of the investigation.
    - name: observerStatuses
      value: "{{ observerStatuses }}"
      description: |
        Optional. Statuses of observers which have been invoked in order to run the investigation.
    - name: revisionPredecessor
      value: "{{ revisionPredecessor }}"
      description: |
        Optional. The name of the revision that was this revision's predecessor.
    - name: title
      value: "{{ title }}"
      description: |
        Optional. Human-readable display title for the investigation.
    - name: investigation_id
      value: "{{ investigation_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Deprecated: Investigations should only be modified by the agent. Updates the parameters of a single Investigation.

```sql
UPDATE google.geminicloudassist.investigations
SET 
data__annotations = '{{ annotations }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__observations = '{{ observations }}',
data__observerStatuses = '{{ observerStatuses }}',
data__revisionPredecessor = '{{ revisionPredecessor }}',
data__title = '{{ title }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND investigations_id = '{{ investigations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
annotations,
createTime,
error,
executionState,
labels,
observations,
observerStatuses,
operation,
revision,
revisionIndex,
revisionPredecessor,
title,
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

Deletes a single Investigation.

```sql
DELETE FROM google.geminicloudassist.investigations
WHERE locations_id = '{{ locations_id }}' --required
AND investigations_id = '{{ investigations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
