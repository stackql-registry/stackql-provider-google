--- 
title: restore_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - restore_templates
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the restore_templates resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>restore_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="restore_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.restore_templates" /></td></tr>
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
    <td>Identifier. The resource name of the RestoreTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="backupSelectionConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Backup selection configuration. (id: BackupSelectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the restore template was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description of the restore template.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Etag for concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="executionSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of the last execution. (id: ExecutionSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="postRestoreConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Post-restore configuration. (id: PostRestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="preRestoreConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Pre-restore configuration. (id: PreRestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The specific type of the workload being restored. The format is "&#123;service_name&#125;/&#123;resource_kind&#125;", for example, "compute.googleapis.com/Instance".</td>
</tr>
<tr>
    <td><CopyableCode code="restoreProperties" /></td>
    <td><code>object</code></td>
    <td>Required. Defines target environments where the resource will be restored. The target resource name in `restore_properties` supports the `&#123;EXECUTION_ID&#125;` token to dynamically generate unique resource names for each execution. During restore execution, every occurrence of `&#123;EXECUTION_ID&#125;` in the target resource name is replaced with the 8-character `RestoreTemplateExecution` ID (for example, `"restored-resource-&#123;EXECUTION_ID&#125;"` or `"restored-&#123;EXECUTION_ID&#125;-resource"` resolves to `"restored-resource-5d437b06"` or `"restored-5d437b06-resource"`).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the restore template. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the restore template was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Verification configuration. (id: VerificationConfig)</td>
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
    <td>Identifier. The resource name of the RestoreTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="backupSelectionConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Backup selection configuration. (id: BackupSelectionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the restore template was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided description of the restore template.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Etag for concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="executionSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Summary of the last execution. (id: ExecutionSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="postRestoreConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Post-restore configuration. (id: PostRestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="preRestoreConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Pre-restore configuration. (id: PreRestoreConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The specific type of the workload being restored. The format is "&#123;service_name&#125;/&#123;resource_kind&#125;", for example, "compute.googleapis.com/Instance".</td>
</tr>
<tr>
    <td><CopyableCode code="restoreProperties" /></td>
    <td><code>object</code></td>
    <td>Required. Defines target environments where the resource will be restored. The target resource name in `restore_properties` supports the `&#123;EXECUTION_ID&#125;` token to dynamically generate unique resource names for each execution. During restore execution, every occurrence of `&#123;EXECUTION_ID&#125;` in the target resource name is replaced with the 8-character `RestoreTemplateExecution` ID (for example, `"restored-resource-&#123;EXECUTION_ID&#125;"` or `"restored-&#123;EXECUTION_ID&#125;-resource"` resolves to `"restored-resource-5d437b06"` or `"restored-5d437b06-resource"`).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the restore template. (STATE_UNSPECIFIED, CREATING, ACTIVE, UPDATING, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the restore template was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="verificationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Verification configuration. (id: VerificationConfig)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_templates_id"><code>restore_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a RestoreTemplate.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RestoreTemplates in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-restore_template_id"><code>restore_template_id</code></a></td>
    <td>Creates a new RestoreTemplate in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_templates_id"><code>restore_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the settings of a RestoreTemplate.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_templates_id"><code>restore_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a RestoreTemplate.</td>
</tr>
<tr>
    <td><a href="#run"><CopyableCode code="run" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-restoreTemplatesId"><code>restoreTemplatesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs a RestoreTemplate.</td>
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
<tr id="parameter-restoreTemplatesId">
    <td><CopyableCode code="restoreTemplatesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-restore_templates_id">
    <td><CopyableCode code="restore_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreTemplatesId)</td>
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
<tr id="parameter-restore_template_id">
    <td><CopyableCode code="restore_template_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreTemplateId)</td>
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

Gets details of a RestoreTemplate.

```sql
SELECT
name,
backupSelectionConfig,
createTime,
description,
etag,
executionSummary,
labels,
postRestoreConfig,
preRestoreConfig,
resourceType,
restoreProperties,
state,
updateTime,
verificationConfig
FROM google.backupdr.restore_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_templates_id = '{{ restore_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RestoreTemplates in a given project and location.

```sql
SELECT
name,
backupSelectionConfig,
createTime,
description,
etag,
executionSummary,
labels,
postRestoreConfig,
preRestoreConfig,
resourceType,
restoreProperties,
state,
updateTime,
verificationConfig
FROM google.backupdr.restore_templates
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

Creates a new RestoreTemplate in a given project and location.

```sql
INSERT INTO google.backupdr.restore_templates (
data__backupSelectionConfig,
data__description,
data__etag,
data__labels,
data__name,
data__postRestoreConfig,
data__preRestoreConfig,
data__resourceType,
data__restoreProperties,
data__verificationConfig,
locations_id,
projectsId,
request_id,
restore_template_id
)
SELECT 
'{{ backupSelectionConfig }}',
'{{ description }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ postRestoreConfig }}',
'{{ preRestoreConfig }}',
'{{ resourceType }}',
'{{ restoreProperties }}',
'{{ verificationConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ restore_template_id }}'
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
- name: restore_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the restore_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the restore_templates resource.
    - name: backupSelectionConfig
      description: |
        Required. Backup selection configuration.
      value:
        dataSource: "{{ dataSource }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. User-provided description of the restore template.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Etag for concurrency control.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the RestoreTemplate.
    - name: postRestoreConfig
      description: |
        Optional. Post-restore configuration.
      value:
        cloudRunJob: "{{ cloudRunJob }}"
        timeout: "{{ timeout }}"
    - name: preRestoreConfig
      description: |
        Optional. Pre-restore configuration.
      value:
        cloudRunJob: "{{ cloudRunJob }}"
        timeout: "{{ timeout }}"
    - name: resourceType
      value: "{{ resourceType }}"
      description: |
        Required. Immutable. The specific type of the workload being restored. The format is "{service_name}/{resource_kind}", for example, "compute.googleapis.com/Instance".
    - name: restoreProperties
      value: "{{ restoreProperties }}"
      description: |
        Required. Defines target environments where the resource will be restored. The target resource name in \`restore_properties\` supports the \`{EXECUTION_ID}\` token to dynamically generate unique resource names for each execution. During restore execution, every occurrence of \`{EXECUTION_ID}\` in the target resource name is replaced with the 8-character \`RestoreTemplateExecution\` ID (for example, \`"restored-resource-{EXECUTION_ID}"\` or \`"restored-{EXECUTION_ID}-resource"\` resolves to \`"restored-resource-5d437b06"\` or \`"restored-5d437b06-resource"\`).
    - name: verificationConfig
      description: |
        Optional. Verification configuration.
      value:
        cloudRunJob: "{{ cloudRunJob }}"
        timeout: "{{ timeout }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: restore_template_id
      value: "{{ restore_template_id }}"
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

Updates the settings of a RestoreTemplate.

```sql
UPDATE google.backupdr.restore_templates
SET 
data__backupSelectionConfig = '{{ backupSelectionConfig }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__postRestoreConfig = '{{ postRestoreConfig }}',
data__preRestoreConfig = '{{ preRestoreConfig }}',
data__resourceType = '{{ resourceType }}',
data__restoreProperties = '{{ restoreProperties }}',
data__verificationConfig = '{{ verificationConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND restore_templates_id = '{{ restore_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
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

Deletes a RestoreTemplate.

```sql
DELETE FROM google.backupdr.restore_templates
WHERE locations_id = '{{ locations_id }}' --required
AND restore_templates_id = '{{ restore_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="run"
    values={[
        { label: 'run', value: 'run' }
    ]}
>
<TabItem value="run">

Runs a RestoreTemplate.

```sql
EXEC google.backupdr.restore_templates.run 
@locationsId='{{ locationsId }}' --required, 
@restoreTemplatesId='{{ restoreTemplatesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"backup": "{{ backup }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
