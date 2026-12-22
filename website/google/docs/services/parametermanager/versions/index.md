--- 
title: versions
hide_title: false
hide_table_of_contents: false
keywords:
  - versions
  - parametermanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the versions resource in the google parametermanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.parametermanager.versions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_templates_versions_get', value: 'projects_locations_templates_versions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_templates_versions_list', value: 'projects_locations_templates_versions_list' }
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
    <td>Identifier. The resource name of the ParameterVersion in the format `projects/*/locations/*/parameters/*/versions/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="checksumSource" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The source of the checksum. (CHECKSUM_SOURCE_UNSPECIFIED, SERVER_GENERATED, USER_SPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disabled boolean to determine if a ParameterVersion acts as a metadata only resource (payload is never returned if disabled is true). If true any calls will always default to BASIC view even if the user explicitly passes FULL view as part of the request. A render call on a disabled resource fails with an error. Default value is False.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The resource name of the KMS key version used to encrypt the ParameterVersion payload. This field is populated only if the Parameter resource has customer managed encryption key (CMEK) configured.</td>
</tr>
<tr>
    <td><CopyableCode code="payload" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Payload content of a ParameterVersion resource. This is only returned when the request provides the View value of FULL (default for GET request). (id: ParameterVersionPayload)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_templates_versions_get">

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
    <td>Identifier. The resource name of the TemplateVersion in the format `projects/*/locations/*/templates/*/versions/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disabled boolean to determine if a TemplateVersion acts as a metadata only resource (payload is never returned if disabled is true).</td>
</tr>
<tr>
    <td><CopyableCode code="payload" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Payload content of a TemplateVersion resource. (id: TemplateVersionPayload)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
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
    <td>Identifier. The resource name of the ParameterVersion in the format `projects/*/locations/*/parameters/*/versions/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="checksumSource" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The source of the checksum. (CHECKSUM_SOURCE_UNSPECIFIED, SERVER_GENERATED, USER_SPECIFIED)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disabled boolean to determine if a ParameterVersion acts as a metadata only resource (payload is never returned if disabled is true). If true any calls will always default to BASIC view even if the user explicitly passes FULL view as part of the request. A render call on a disabled resource fails with an error. Default value is False.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. The resource name of the KMS key version used to encrypt the ParameterVersion payload. This field is populated only if the Parameter resource has customer managed encryption key (CMEK) configured.</td>
</tr>
<tr>
    <td><CopyableCode code="payload" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Payload content of a ParameterVersion resource. This is only returned when the request provides the View value of FULL (default for GET request). (id: ParameterVersionPayload)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_templates_versions_list">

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
    <td>Identifier. The resource name of the TemplateVersion in the format `projects/*/locations/*/templates/*/versions/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Disabled boolean to determine if a TemplateVersion acts as a metadata only resource (payload is never returned if disabled is true).</td>
</tr>
<tr>
    <td><CopyableCode code="payload" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Payload content of a TemplateVersion resource. (id: TemplateVersionPayload)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time stamp</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-parameters_id"><code>parameters_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single ParameterVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_get"><CopyableCode code="projects_locations_templates_versions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-templates_id"><code>templates_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single TemplateVersion.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-parameters_id"><code>parameters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ParameterVersions in a given project, location, and parameter.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_list"><CopyableCode code="projects_locations_templates_versions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-templates_id"><code>templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists TemplateVersions in a given project, location, and template.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-parameters_id"><code>parameters_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-parameter_version_id"><code>parameter_version_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new ParameterVersion in a given project, location, and parameter.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_create"><CopyableCode code="projects_locations_templates_versions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-templates_id"><code>templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-template_version_id"><code>template_version_id</code></a></td>
    <td>Creates a new TemplateVersion in a given project, location, and template.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-parameters_id"><code>parameters_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single ParameterVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_patch"><CopyableCode code="projects_locations_templates_versions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-templates_id"><code>templates_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a single TemplateVersion.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-parameters_id"><code>parameters_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ParameterVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_delete"><CopyableCode code="projects_locations_templates_versions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-templates_id"><code>templates_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single TemplateVersion.</td>
</tr>
<tr>
    <td><a href="#projects_locations_templates_versions_render"><CopyableCode code="projects_locations_templates_versions_render" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-templatesId"><code>templatesId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-parameterVersion"><code>parameterVersion</code></a></td>
    <td>Gets rendered version of a TemplateVersion.</td>
</tr>
<tr>
    <td><a href="#render"><CopyableCode code="render" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-parametersId"><code>parametersId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets rendered version of a ParameterVersion.</td>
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
<tr id="parameter-parametersId">
    <td><CopyableCode code="parametersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-parameters_id">
    <td><CopyableCode code="parameters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: parametersId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-templatesId">
    <td><CopyableCode code="templatesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-templates_id">
    <td><CopyableCode code="templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: templatesId)</td>
</tr>
<tr id="parameter-versionsId">
    <td><CopyableCode code="versionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-versions_id">
    <td><CopyableCode code="versions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: versionsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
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
<tr id="parameter-parameterVersion">
    <td><CopyableCode code="parameterVersion" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-parameter_version_id">
    <td><CopyableCode code="parameter_version_id" /></td>
    <td><code>string</code></td>
    <td> (wire: parameterVersionId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-template_version_id">
    <td><CopyableCode code="template_version_id" /></td>
    <td><code>string</code></td>
    <td> (wire: templateVersionId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'projects_locations_templates_versions_get', value: 'projects_locations_templates_versions_get' },
        { label: 'list', value: 'list' },
        { label: 'projects_locations_templates_versions_list', value: 'projects_locations_templates_versions_list' }
    ]}
>
<TabItem value="get">

Gets details of a single ParameterVersion.

```sql
SELECT
name,
checksumSource,
createTime,
disabled,
kmsKeyVersion,
payload,
updateTime
FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND parameters_id = '{{ parameters_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_templates_versions_get">

Gets details of a single TemplateVersion.

```sql
SELECT
name,
createTime,
disabled,
payload,
updateTime
FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND templates_id = '{{ templates_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists ParameterVersions in a given project, location, and parameter.

```sql
SELECT
name,
checksumSource,
createTime,
disabled,
kmsKeyVersion,
payload,
updateTime
FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND parameters_id = '{{ parameters_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_templates_versions_list">

Lists TemplateVersions in a given project, location, and template.

```sql
SELECT
name,
createTime,
disabled,
payload,
updateTime
FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' -- required
AND templates_id = '{{ templates_id }}' -- required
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
        { label: 'projects_locations_templates_versions_create', value: 'projects_locations_templates_versions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new ParameterVersion in a given project, location, and parameter.

```sql
INSERT INTO google.parametermanager.versions (
data__disabled,
data__name,
data__payload,
locations_id,
parameters_id,
projectsId,
parameter_version_id,
request_id
)
SELECT 
{{ disabled }},
'{{ name }}',
'{{ payload }}',
'{{ locations_id }}',
'{{ parameters_id }}',
'{{ projectsId }}',
'{{ parameter_version_id }}',
'{{ request_id }}'
RETURNING
name,
checksumSource,
createTime,
disabled,
kmsKeyVersion,
payload,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_templates_versions_create">

Creates a new TemplateVersion in a given project, location, and template.

```sql
INSERT INTO google.parametermanager.versions (
data__disabled,
data__name,
data__payload,
locations_id,
templates_id,
projectsId,
request_id,
template_version_id
)
SELECT 
{{ disabled }},
'{{ name }}',
'{{ payload }}',
'{{ locations_id }}',
'{{ templates_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ template_version_id }}'
RETURNING
name,
createTime,
disabled,
payload,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: versions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the versions resource.
    - name: parameters_id
      value: "{{ parameters_id }}"
      description: Required parameter for the versions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the versions resource.
    - name: templates_id
      value: "{{ templates_id }}"
      description: Required parameter for the versions resource.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Disabled boolean to determine if a TemplateVersion acts as a metadata only resource (payload is never returned if disabled is true).
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the TemplateVersion in the format \`projects/*/locations/*/templates/*/versions/*\`.
    - name: payload
      description: |
        Required. Immutable. Payload content of a TemplateVersion resource.
      value:
        data: "{{ data }}"
    - name: parameter_version_id
      value: "{{ parameter_version_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: template_version_id
      value: "{{ template_version_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'projects_locations_templates_versions_patch', value: 'projects_locations_templates_versions_patch' }
    ]}
>
<TabItem value="patch">

Updates a single ParameterVersion.

```sql
UPDATE google.parametermanager.versions
SET 
data__disabled = {{ disabled }},
data__name = '{{ name }}',
data__payload = '{{ payload }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND parameters_id = '{{ parameters_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
checksumSource,
createTime,
disabled,
kmsKeyVersion,
payload,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_templates_versions_patch">

Updates a single TemplateVersion.

```sql
UPDATE google.parametermanager.versions
SET 
data__disabled = {{ disabled }},
data__name = '{{ name }}',
data__payload = '{{ payload }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND templates_id = '{{ templates_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
disabled,
payload,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'projects_locations_templates_versions_delete', value: 'projects_locations_templates_versions_delete' }
    ]}
>
<TabItem value="delete">

Deletes a single ParameterVersion.

```sql
DELETE FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' --required
AND parameters_id = '{{ parameters_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="projects_locations_templates_versions_delete">

Deletes a single TemplateVersion.

```sql
DELETE FROM google.parametermanager.versions
WHERE locations_id = '{{ locations_id }}' --required
AND templates_id = '{{ templates_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_templates_versions_render"
    values={[
        { label: 'projects_locations_templates_versions_render', value: 'projects_locations_templates_versions_render' },
        { label: 'render', value: 'render' }
    ]}
>
<TabItem value="projects_locations_templates_versions_render">

Gets rendered version of a TemplateVersion.

```sql
EXEC google.parametermanager.versions.projects_locations_templates_versions_render 
@locationsId='{{ locationsId }}' --required, 
@templatesId='{{ templatesId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@parameterVersion='{{ parameterVersion }}'
;
```
</TabItem>
<TabItem value="render">

Gets rendered version of a ParameterVersion.

```sql
EXEC google.parametermanager.versions.render 
@locationsId='{{ locationsId }}' --required, 
@parametersId='{{ parametersId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
