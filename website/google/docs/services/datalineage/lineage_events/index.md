--- 
title: lineage_events
hide_title: false
hide_table_of_contents: false
keywords:
  - lineage_events
  - datalineage
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the lineage_events resource in the google datalineage service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>lineage_events</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="lineage_events" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.datalineage.lineage_events" /></td></tr>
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
    <td>Immutable. The resource name of the lineage event. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/processes/&#123;process&#125;/runs/&#123;run&#125;/lineageEvents/&#123;lineage_event&#125;`. Can be specified or auto-assigned. &#123;lineage_event&#125; must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.</td>
</tr>
<tr>
    <td><CopyableCode code="links" /></td>
    <td><code>array</code></td>
    <td>Optional. List of source-target pairs. Can't contain more than 100 tuples.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Required. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.</td>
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
    <td>Immutable. The resource name of the lineage event. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/processes/&#123;process&#125;/runs/&#123;run&#125;/lineageEvents/&#123;lineage_event&#125;`. Can be specified or auto-assigned. &#123;lineage_event&#125; must be not longer than 200 characters and only contain characters in a set: `a-zA-Z0-9_-:.`</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.</td>
</tr>
<tr>
    <td><CopyableCode code="links" /></td>
    <td><code>array</code></td>
    <td>Optional. List of source-target pairs. Can't contain more than 100 tuples.</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Required. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processes_id"><code>processes_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-lineage_events_id"><code>lineage_events_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a specified lineage event.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processes_id"><code>processes_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists lineage events in the given project and location. The list order is not defined.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processes_id"><code>processes_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new lineage event.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-processes_id"><code>processes_id</code></a>, <a href="#parameter-runs_id"><code>runs_id</code></a>, <a href="#parameter-lineage_events_id"><code>lineage_events_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a></td>
    <td>Deletes the lineage event with the specified name.</td>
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
<tr id="parameter-lineage_events_id">
    <td><CopyableCode code="lineage_events_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lineageEventsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-processes_id">
    <td><CopyableCode code="processes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: processesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-runs_id">
    <td><CopyableCode code="runs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: runsId)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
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

Gets details of a specified lineage event.

```sql
SELECT
name,
endTime,
links,
startTime
FROM google.datalineage.lineage_events
WHERE locations_id = '{{ locations_id }}' -- required
AND processes_id = '{{ processes_id }}' -- required
AND runs_id = '{{ runs_id }}' -- required
AND lineage_events_id = '{{ lineage_events_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists lineage events in the given project and location. The list order is not defined.

```sql
SELECT
name,
endTime,
links,
startTime
FROM google.datalineage.lineage_events
WHERE locations_id = '{{ locations_id }}' -- required
AND processes_id = '{{ processes_id }}' -- required
AND runs_id = '{{ runs_id }}' -- required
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

Creates a new lineage event.

```sql
INSERT INTO google.datalineage.lineage_events (
data__endTime,
data__links,
data__name,
data__startTime,
locations_id,
processes_id,
runs_id,
projectsId,
request_id
)
SELECT 
'{{ endTime }}',
'{{ links }}',
'{{ name }}',
'{{ startTime }}',
'{{ locations_id }}',
'{{ processes_id }}',
'{{ runs_id }}',
'{{ projectsId }}',
'{{ request_id }}'
RETURNING
name,
endTime,
links,
startTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: lineage_events
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the lineage_events resource.
    - name: processes_id
      value: "{{ processes_id }}"
      description: Required parameter for the lineage_events resource.
    - name: runs_id
      value: "{{ runs_id }}"
      description: Required parameter for the lineage_events resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the lineage_events resource.
    - name: endTime
      value: "{{ endTime }}"
      description: |
        Optional. The end of the transformation which resulted in this lineage event. For streaming scenarios, it should be the end of the period from which the lineage is being reported.
    - name: links
      description: |
        Optional. List of source-target pairs. Can't contain more than 100 tuples.
      value:
        - dependencyInfo:
            dependencyType: "{{ dependencyType }}"
          source:
            field:
              - "{{ field }}"
            fullyQualifiedName: "{{ fullyQualifiedName }}"
          target:
            field:
              - "{{ field }}"
            fullyQualifiedName: "{{ fullyQualifiedName }}"
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The resource name of the lineage event. Format: \`projects/{project}/locations/{location}/processes/{process}/runs/{run}/lineageEvents/{lineage_event}\`. Can be specified or auto-assigned. {lineage_event} must be not longer than 200 characters and only contain characters in a set: \`a-zA-Z0-9_-:.\`
    - name: startTime
      value: "{{ startTime }}"
      description: |
        Required. The beginning of the transformation which resulted in this lineage event. For streaming scenarios, it should be the beginning of the period from which the lineage is being reported.
    - name: request_id
      value: "{{ request_id }}"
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

Deletes the lineage event with the specified name.

```sql
DELETE FROM google.datalineage.lineage_events
WHERE locations_id = '{{ locations_id }}' --required
AND processes_id = '{{ processes_id }}' --required
AND runs_id = '{{ runs_id }}' --required
AND lineage_events_id = '{{ lineage_events_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = '{{ allow_missing }}'
;
```
</TabItem>
</Tabs>
