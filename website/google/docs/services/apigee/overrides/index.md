--- 
title: overrides
hide_title: false
hide_table_of_contents: false
keywords:
  - overrides
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the overrides resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>overrides</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="overrides" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.overrides" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_trace_config_overrides_get"
    values={[
        { label: 'organizations_environments_trace_config_overrides_get', value: 'organizations_environments_trace_config_overrides_get' },
        { label: 'organizations_environments_trace_config_overrides_list', value: 'organizations_environments_trace_config_overrides_list' }
    ]}
>
<TabItem value="organizations_environments_trace_config_overrides_get">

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
    <td>ID of the trace configuration override specified as a system-generated UUID.</td>
</tr>
<tr>
    <td><CopyableCode code="apiProxy" /></td>
    <td><code>string</code></td>
    <td>ID of the API proxy that will have its trace configuration overridden.</td>
</tr>
<tr>
    <td><CopyableCode code="samplingConfig" /></td>
    <td><code>object</code></td>
    <td>Trace configuration to override. (id: GoogleCloudApigeeV1TraceSamplingConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_trace_config_overrides_list">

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
    <td>ID of the trace configuration override specified as a system-generated UUID.</td>
</tr>
<tr>
    <td><CopyableCode code="apiProxy" /></td>
    <td><code>string</code></td>
    <td>ID of the API proxy that will have its trace configuration overridden.</td>
</tr>
<tr>
    <td><CopyableCode code="samplingConfig" /></td>
    <td><code>object</code></td>
    <td>Trace configuration to override. (id: GoogleCloudApigeeV1TraceSamplingConfig)</td>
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
    <td><a href="#organizations_environments_trace_config_overrides_get"><CopyableCode code="organizations_environments_trace_config_overrides_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-overrides_id"><code>overrides_id</code></a></td>
    <td></td>
    <td>Gets a trace configuration override.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_trace_config_overrides_list"><CopyableCode code="organizations_environments_trace_config_overrides_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all of the distributed trace configuration overrides in an environment.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_trace_config_overrides_create"><CopyableCode code="organizations_environments_trace_config_overrides_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Creates a trace configuration override. The response contains a system-generated UUID, that can be used to view, update, or delete the configuration override. Use the List API to view the existing trace configuration overrides.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_trace_config_overrides_patch"><CopyableCode code="organizations_environments_trace_config_overrides_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-overrides_id"><code>overrides_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a distributed trace configuration override. Note that the repeated fields have replace semantics when included in the field mask and that they will be overwritten by the value of the fields in the request body.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_trace_config_overrides_delete"><CopyableCode code="organizations_environments_trace_config_overrides_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-overrides_id"><code>overrides_id</code></a></td>
    <td></td>
    <td>Deletes a distributed trace configuration override.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-overrides_id">
    <td><CopyableCode code="overrides_id" /></td>
    <td><code>string</code></td>
    <td> (wire: overridesId)</td>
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
    defaultValue="organizations_environments_trace_config_overrides_get"
    values={[
        { label: 'organizations_environments_trace_config_overrides_get', value: 'organizations_environments_trace_config_overrides_get' },
        { label: 'organizations_environments_trace_config_overrides_list', value: 'organizations_environments_trace_config_overrides_list' }
    ]}
>
<TabItem value="organizations_environments_trace_config_overrides_get">

Gets a trace configuration override.

```sql
SELECT
name,
apiProxy,
samplingConfig
FROM google.apigee.overrides
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND overrides_id = '{{ overrides_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_trace_config_overrides_list">

Lists all of the distributed trace configuration overrides in an environment.

```sql
SELECT
name,
apiProxy,
samplingConfig
FROM google.apigee.overrides
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_environments_trace_config_overrides_create"
    values={[
        { label: 'organizations_environments_trace_config_overrides_create', value: 'organizations_environments_trace_config_overrides_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_environments_trace_config_overrides_create">

Creates a trace configuration override. The response contains a system-generated UUID, that can be used to view, update, or delete the configuration override. Use the List API to view the existing trace configuration overrides.

```sql
INSERT INTO google.apigee.overrides (
data__apiProxy,
data__name,
data__samplingConfig,
organizations_id,
environments_id
)
SELECT 
'{{ apiProxy }}',
'{{ name }}',
'{{ samplingConfig }}',
'{{ organizations_id }}',
'{{ environments_id }}'
RETURNING
name,
apiProxy,
samplingConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: overrides
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the overrides resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the overrides resource.
    - name: apiProxy
      value: "{{ apiProxy }}"
      description: |
        ID of the API proxy that will have its trace configuration overridden.
    - name: name
      value: "{{ name }}"
      description: |
        ID of the trace configuration override specified as a system-generated UUID.
    - name: samplingConfig
      description: |
        Trace configuration to override.
      value:
        sampler: "{{ sampler }}"
        samplingRate: {{ samplingRate }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_environments_trace_config_overrides_patch"
    values={[
        { label: 'organizations_environments_trace_config_overrides_patch', value: 'organizations_environments_trace_config_overrides_patch' }
    ]}
>
<TabItem value="organizations_environments_trace_config_overrides_patch">

Updates a distributed trace configuration override. Note that the repeated fields have replace semantics when included in the field mask and that they will be overwritten by the value of the fields in the request body.

```sql
UPDATE google.apigee.overrides
SET 
data__apiProxy = '{{ apiProxy }}',
data__name = '{{ name }}',
data__samplingConfig = '{{ samplingConfig }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND overrides_id = '{{ overrides_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
apiProxy,
samplingConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_environments_trace_config_overrides_delete"
    values={[
        { label: 'organizations_environments_trace_config_overrides_delete', value: 'organizations_environments_trace_config_overrides_delete' }
    ]}
>
<TabItem value="organizations_environments_trace_config_overrides_delete">

Deletes a distributed trace configuration override.

```sql
DELETE FROM google.apigee.overrides
WHERE organizations_id = '{{ organizations_id }}' --required
AND environments_id = '{{ environments_id }}' --required
AND overrides_id = '{{ overrides_id }}' --required
;
```
</TabItem>
</Tabs>
