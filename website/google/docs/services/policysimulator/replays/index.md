--- 
title: replays
hide_title: false
hide_table_of_contents: false
keywords:
  - replays
  - policysimulator
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the replays resource in the google policysimulator service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>replays</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="replays" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.policysimulator.replays" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_replays_get"
    values={[
        { label: 'folders_locations_replays_get', value: 'folders_locations_replays_get' },
        { label: 'organizations_locations_replays_get', value: 'organizations_locations_replays_get' },
        { label: 'projects_locations_replays_get', value: 'projects_locations_replays_get' }
    ]}
>
<TabItem value="folders_locations_replays_get">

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
    <td>Output only. The resource name of the `Replay`, which has the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36`</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. The configuration used for the `Replay`. (id: GoogleCloudPolicysimulatorV1ReplayConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="resultsSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary statistics about the replayed log entries. (id: GoogleCloudPolicysimulatorV1ReplayResultsSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the `Replay`. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_replays_get">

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
    <td>Output only. The resource name of the `Replay`, which has the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36`</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. The configuration used for the `Replay`. (id: GoogleCloudPolicysimulatorV1ReplayConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="resultsSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary statistics about the replayed log entries. (id: GoogleCloudPolicysimulatorV1ReplayResultsSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the `Replay`. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_replays_get">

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
    <td>Output only. The resource name of the `Replay`, which has the following format: `&#123;projects|folders|organizations&#125;/&#123;resource-id&#125;/locations/global/replays/&#123;replay-id&#125;`, where `&#123;resource-id&#125;` is the ID of the project, folder, or organization that owns the Replay. Example: `projects/my-example-project/locations/global/replays/506a5f7f-38ce-4d7d-8e03-479ce1833c36`</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. The configuration used for the `Replay`. (id: GoogleCloudPolicysimulatorV1ReplayConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="resultsSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary statistics about the replayed log entries. (id: GoogleCloudPolicysimulatorV1ReplayResultsSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the `Replay`. (STATE_UNSPECIFIED, PENDING, RUNNING, SUCCEEDED, FAILED)</td>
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
    <td><a href="#folders_locations_replays_get"><CopyableCode code="folders_locations_replays_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td></td>
    <td>Gets the specified Replay. Each `Replay` is available for at least 7 days.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_replays_get"><CopyableCode code="organizations_locations_replays_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td></td>
    <td>Gets the specified Replay. Each `Replay` is available for at least 7 days.</td>
</tr>
<tr>
    <td><a href="#projects_locations_replays_get"><CopyableCode code="projects_locations_replays_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-replays_id"><code>replays_id</code></a></td>
    <td></td>
    <td>Gets the specified Replay. Each `Replay` is available for at least 7 days.</td>
</tr>
<tr>
    <td><a href="#folders_locations_replays_create"><CopyableCode code="folders_locations_replays_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates and starts a Replay using the given ReplayConfig.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_replays_create"><CopyableCode code="organizations_locations_replays_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates and starts a Replay using the given ReplayConfig.</td>
</tr>
<tr>
    <td><a href="#projects_locations_replays_create"><CopyableCode code="projects_locations_replays_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates and starts a Replay using the given ReplayConfig.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-replays_id">
    <td><CopyableCode code="replays_id" /></td>
    <td><code>string</code></td>
    <td> (wire: replaysId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_locations_replays_get"
    values={[
        { label: 'folders_locations_replays_get', value: 'folders_locations_replays_get' },
        { label: 'organizations_locations_replays_get', value: 'organizations_locations_replays_get' },
        { label: 'projects_locations_replays_get', value: 'projects_locations_replays_get' }
    ]}
>
<TabItem value="folders_locations_replays_get">

Gets the specified Replay. Each `Replay` is available for at least 7 days.

```sql
SELECT
name,
config,
resultsSummary,
state
FROM google.policysimulator.replays
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_replays_get">

Gets the specified Replay. Each `Replay` is available for at least 7 days.

```sql
SELECT
name,
config,
resultsSummary,
state
FROM google.policysimulator.replays
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_replays_get">

Gets the specified Replay. Each `Replay` is available for at least 7 days.

```sql
SELECT
name,
config,
resultsSummary,
state
FROM google.policysimulator.replays
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND replays_id = '{{ replays_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="folders_locations_replays_create"
    values={[
        { label: 'folders_locations_replays_create', value: 'folders_locations_replays_create' },
        { label: 'organizations_locations_replays_create', value: 'organizations_locations_replays_create' },
        { label: 'projects_locations_replays_create', value: 'projects_locations_replays_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="folders_locations_replays_create">

Creates and starts a Replay using the given ReplayConfig.

```sql
INSERT INTO google.policysimulator.replays (
data__config,
folders_id,
locations_id
)
SELECT 
'{{ config }}',
'{{ folders_id }}',
'{{ locations_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_locations_replays_create">

Creates and starts a Replay using the given ReplayConfig.

```sql
INSERT INTO google.policysimulator.replays (
data__config,
organizations_id,
locations_id
)
SELECT 
'{{ config }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_replays_create">

Creates and starts a Replay using the given ReplayConfig.

```sql
INSERT INTO google.policysimulator.replays (
data__config,
projects_id,
locations_id
)
SELECT 
'{{ config }}',
'{{ projects_id }}',
'{{ locations_id }}'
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
- name: replays
  props:
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the replays resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the replays resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the replays resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the replays resource.
    - name: config
      description: |
        Required. The configuration used for the \`Replay\`.
      value:
        logSource: "{{ logSource }}"
        policyOverlay: "{{ policyOverlay }}"
`}</CodeBlock>

</TabItem>
</Tabs>
