--- 
title: exports
hide_title: false
hide_table_of_contents: false
keywords:
  - exports
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the exports resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>exports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="exports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.exports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_analytics_exports_get"
    values={[
        { label: 'organizations_environments_analytics_exports_get', value: 'organizations_environments_analytics_exports_get' },
        { label: 'organizations_environments_analytics_exports_list', value: 'organizations_environments_analytics_exports_list' }
    ]}
>
<TabItem value="organizations_environments_analytics_exports_get">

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
    <td>Display name of the export job.</td>
</tr>
<tr>
    <td><CopyableCode code="created" /></td>
    <td><code>string</code></td>
    <td>Output only. Time the export job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="datastoreName" /></td>
    <td><code>string</code></td>
    <td>Name of the datastore that is the destination of the export job [datastore]</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the export job.</td>
</tr>
<tr>
    <td><CopyableCode code="error" /></td>
    <td><code>string</code></td>
    <td>Output only. Error is set when export fails</td>
</tr>
<tr>
    <td><CopyableCode code="executionTime" /></td>
    <td><code>string</code></td>
    <td>Output only. Execution time for this export job. If the job is still in progress, it will be set to the amount of time that has elapsed since`created`, in seconds. Else, it will set to (`updated` - `created`), in seconds.</td>
</tr>
<tr>
    <td><CopyableCode code="self" /></td>
    <td><code>string</code></td>
    <td>Output only. Self link of the export job. A URI that can be used to retrieve the status of an export job. Example: `/organizations/myorg/environments/myenv/analytics/exports/9cfc0d85-0f30-46d6-ae6f-318d0cb961bd`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Status of the export job. Valid values include `enqueued`, `running`, `completed`, and `failed`.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string</code></td>
    <td>Output only. Time the export job was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_analytics_exports_list">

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
    <td><CopyableCode code="exports" /></td>
    <td><code>array</code></td>
    <td>Details of the export jobs.</td>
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
    <td><a href="#organizations_environments_analytics_exports_get"><CopyableCode code="organizations_environments_analytics_exports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-exports_id"><code>exports_id</code></a></td>
    <td></td>
    <td>Gets the details and status of an analytics export job. If the export job is still in progress, its `state` is set to "running". After the export job has completed successfully, its `state` is set to "completed". If the export job fails, its `state` is set to `failed`.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_analytics_exports_list"><CopyableCode code="organizations_environments_analytics_exports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Lists the details and status of all analytics export jobs belonging to the parent organization and environment.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_analytics_exports_create"><CopyableCode code="organizations_environments_analytics_exports_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Submit a data export job to be processed in the background. If the request is successful, the API returns a 201 status, a URI that can be used to retrieve the status of the export job, and the `state` value of "enqueued".</td>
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
<tr id="parameter-exports_id">
    <td><CopyableCode code="exports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: exportsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_analytics_exports_get"
    values={[
        { label: 'organizations_environments_analytics_exports_get', value: 'organizations_environments_analytics_exports_get' },
        { label: 'organizations_environments_analytics_exports_list', value: 'organizations_environments_analytics_exports_list' }
    ]}
>
<TabItem value="organizations_environments_analytics_exports_get">

Gets the details and status of an analytics export job. If the export job is still in progress, its `state` is set to "running". After the export job has completed successfully, its `state` is set to "completed". If the export job fails, its `state` is set to `failed`.

```sql
SELECT
name,
created,
datastoreName,
description,
error,
executionTime,
self,
state,
updated
FROM google.apigee.exports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND exports_id = '{{ exports_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_analytics_exports_list">

Lists the details and status of all analytics export jobs belonging to the parent organization and environment.

```sql
SELECT
exports
FROM google.apigee.exports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_environments_analytics_exports_create"
    values={[
        { label: 'organizations_environments_analytics_exports_create', value: 'organizations_environments_analytics_exports_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_environments_analytics_exports_create">

Submit a data export job to be processed in the background. If the request is successful, the API returns a 201 status, a URI that can be used to retrieve the status of the export job, and the `state` value of "enqueued".

```sql
INSERT INTO google.apigee.exports (
data__csvDelimiter,
data__datastoreName,
data__dateRange,
data__description,
data__name,
data__outputFormat,
organizations_id,
environments_id
)
SELECT 
'{{ csvDelimiter }}',
'{{ datastoreName }}',
'{{ dateRange }}',
'{{ description }}',
'{{ name }}',
'{{ outputFormat }}',
'{{ organizations_id }}',
'{{ environments_id }}'
RETURNING
name,
created,
datastoreName,
description,
error,
executionTime,
self,
state,
updated
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: exports
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the exports resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the exports resource.
    - name: csvDelimiter
      value: "{{ csvDelimiter }}"
      description: |
        Optional. Delimiter used in the CSV file, if \`outputFormat\` is set to \`csv\`. Defaults to the \`,\` (comma) character. Supported delimiter characters include comma (\`,\`), pipe (\`|\`), and tab (\`t\`).
    - name: datastoreName
      value: "{{ datastoreName }}"
      description: |
        Required. Name of the preconfigured datastore.
    - name: dateRange
      description: |
        Required. Date range of the data to export.
      value:
        end: "{{ end }}"
        start: "{{ start }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the export job.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Display name of the export job.
    - name: outputFormat
      value: "{{ outputFormat }}"
      description: |
        Optional. Output format of the export. Valid values include: \`csv\` or \`json\`. Defaults to \`json\`. Note: Configure the delimiter for CSV output using the \`csvDelimiter\` property.
`}</CodeBlock>

</TabItem>
</Tabs>
