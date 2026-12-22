--- 
title: specs
hide_title: false
hide_table_of_contents: false
keywords:
  - specs
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the specs resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>specs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="specs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.specs" /></td></tr>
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
    <td>Identifier. The name of the spec. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;/specs/&#123;spec&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="additionalSpecContents" /></td>
    <td><code>array</code></td>
    <td>Output only. The additional spec contents for the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. The list of user defined attributes associated with the spec. The key is the attribute name. It will be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/&#123;attribute&#125;`. The value is the attribute values associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="contents" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. The contents of the uploaded spec. (id: GoogleCloudApihubV1SpecContents)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the spec was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployments" /></td>
    <td><code>array</code></td>
    <td>Optional. The deployments linked directly to this spec. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deployments/&#123;deployment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="details" /></td>
    <td><code>object</code></td>
    <td>Output only. Details parsed from the spec. (id: GoogleCloudApihubV1SpecDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the spec. This can contain the file name of the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>object</code></td>
    <td>Optional. The documentation of the spec. For OpenAPI spec, this will be populated from `externalDocs` in OpenAPI spec. (id: GoogleCloudApihubV1Documentation)</td>
</tr>
<tr>
    <td><CopyableCode code="lintResponse" /></td>
    <td><code>object</code></td>
    <td>Optional. The lint response for the spec. (id: GoogleCloudApihubV1LintResponse)</td>
</tr>
<tr>
    <td><CopyableCode code="parsingMode" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Enum specifying the parsing mode for OpenAPI Specification (OAS) parsing. (PARSING_MODE_UNSPECIFIED, RELAXED, STRICT)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources and metadata from the sources of the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceUri" /></td>
    <td><code>string</code></td>
    <td>Optional. The URI of the spec source in case file is uploaded from an external version control system.</td>
</tr>
<tr>
    <td><CopyableCode code="specType" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the spec was last updated.</td>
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
    <td>Identifier. The name of the spec. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;/specs/&#123;spec&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="additionalSpecContents" /></td>
    <td><code>array</code></td>
    <td>Output only. The additional spec contents for the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. The list of user defined attributes associated with the spec. The key is the attribute name. It will be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/&#123;attribute&#125;`. The value is the attribute values associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="contents" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. The contents of the uploaded spec. (id: GoogleCloudApihubV1SpecContents)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the spec was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deployments" /></td>
    <td><code>array</code></td>
    <td>Optional. The deployments linked directly to this spec. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deployments/&#123;deployment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="details" /></td>
    <td><code>object</code></td>
    <td>Output only. Details parsed from the spec. (id: GoogleCloudApihubV1SpecDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the spec. This can contain the file name of the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>object</code></td>
    <td>Optional. The documentation of the spec. For OpenAPI spec, this will be populated from `externalDocs` in OpenAPI spec. (id: GoogleCloudApihubV1Documentation)</td>
</tr>
<tr>
    <td><CopyableCode code="lintResponse" /></td>
    <td><code>object</code></td>
    <td>Optional. The lint response for the spec. (id: GoogleCloudApihubV1LintResponse)</td>
</tr>
<tr>
    <td><CopyableCode code="parsingMode" /></td>
    <td><code>string</code></td>
    <td>Optional. Input only. Enum specifying the parsing mode for OpenAPI Specification (OAS) parsing. (PARSING_MODE_UNSPECIFIED, RELAXED, STRICT)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources and metadata from the sources of the spec.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceUri" /></td>
    <td><code>string</code></td>
    <td>Optional. The URI of the spec source in case file is uploaded from an external version control system.</td>
</tr>
<tr>
    <td><CopyableCode code="specType" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the spec was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-specs_id"><code>specs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get details about the information parsed from a spec. Note that this method does not return the raw spec contents. Use GetSpecContents method to retrieve the same.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List specs corresponding to a particular API resource.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-spec_id"><code>spec_id</code></a></td>
    <td>Add a spec to an API version in the API hub. Multiple specs can be added to an API version. Note, while adding a spec, at least one of `contents` or `source_uri` must be provided. If `contents` is provided, then `spec_type` must also be provided. On adding a spec with contents to the version, the operations present in it will be added to the version.Note that the file contents in the spec should be of the same type as defined in the `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-spec-type` attribute associated with spec resource. Note that specs of various types can be uploaded, however parsing of details is supported for OpenAPI spec currently. In order to access the information parsed from the spec, use the GetSpec method. In order to access the raw contents for a particular spec, use the GetSpecContents method. In order to access the operations parsed from the spec, use the ListAPIOperations method.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-specs_id"><code>specs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update spec. The following fields in the spec can be updated: * display_name * source_uri * lint_response * attributes * contents * spec_type In case of an OAS spec, updating spec contents can lead to: 1. Creation, deletion and update of operations. 2. Creation, deletion and update of definitions. 3. Update of other info parsed out from the new spec. In case of contents or source_uri being present in update mask, spec_type must also be present. Also, spec_type can not be present in update mask if contents or source_uri is not present. The update_mask should be used to specify the fields being updated.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-versions_id"><code>versions_id</code></a>, <a href="#parameter-specs_id"><code>specs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete a spec. Deleting a spec will also delete the associated operations from the version and remove any links between the spec and deployments.</td>
</tr>
<tr>
    <td><a href="#lint"><CopyableCode code="lint" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-apisId"><code>apisId</code></a>, <a href="#parameter-versionsId"><code>versionsId</code></a>, <a href="#parameter-specsId"><code>specsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Lints the requested spec and updates the corresponding API Spec with the lint response. This lint response will be available in all subsequent Get and List Spec calls to Core service.</td>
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
<tr id="parameter-apisId">
    <td><CopyableCode code="apisId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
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
<tr id="parameter-specsId">
    <td><CopyableCode code="specsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-specs_id">
    <td><CopyableCode code="specs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: specsId)</td>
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
<tr id="parameter-spec_id">
    <td><CopyableCode code="spec_id" /></td>
    <td><code>string</code></td>
    <td> (wire: specId)</td>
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

Get details about the information parsed from a spec. Note that this method does not return the raw spec contents. Use GetSpecContents method to retrieve the same.

```sql
SELECT
name,
additionalSpecContents,
attributes,
contents,
createTime,
deployments,
details,
displayName,
documentation,
lintResponse,
parsingMode,
sourceMetadata,
sourceUri,
specType,
updateTime
FROM google.apihub.specs
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND specs_id = '{{ specs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List specs corresponding to a particular API resource.

```sql
SELECT
name,
additionalSpecContents,
attributes,
contents,
createTime,
deployments,
details,
displayName,
documentation,
lintResponse,
parsingMode,
sourceMetadata,
sourceUri,
specType,
updateTime
FROM google.apihub.specs
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND versions_id = '{{ versions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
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

Add a spec to an API version in the API hub. Multiple specs can be added to an API version. Note, while adding a spec, at least one of `contents` or `source_uri` must be provided. If `contents` is provided, then `spec_type` must also be provided. On adding a spec with contents to the version, the operations present in it will be added to the version.Note that the file contents in the spec should be of the same type as defined in the `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-spec-type` attribute associated with spec resource. Note that specs of various types can be uploaded, however parsing of details is supported for OpenAPI spec currently. In order to access the information parsed from the spec, use the GetSpec method. In order to access the raw contents for a particular spec, use the GetSpecContents method. In order to access the operations parsed from the spec, use the ListAPIOperations method.

```sql
INSERT INTO google.apihub.specs (
data__attributes,
data__contents,
data__deployments,
data__displayName,
data__documentation,
data__lintResponse,
data__name,
data__parsingMode,
data__sourceUri,
data__specType,
locations_id,
apis_id,
versions_id,
projectsId,
spec_id
)
SELECT 
'{{ attributes }}',
'{{ contents }}',
'{{ deployments }}',
'{{ displayName }}',
'{{ documentation }}',
'{{ lintResponse }}',
'{{ name }}',
'{{ parsingMode }}',
'{{ sourceUri }}',
'{{ specType }}',
'{{ locations_id }}',
'{{ apis_id }}',
'{{ versions_id }}',
'{{ projectsId }}',
'{{ spec_id }}'
RETURNING
name,
additionalSpecContents,
attributes,
contents,
createTime,
deployments,
details,
displayName,
documentation,
lintResponse,
parsingMode,
sourceMetadata,
sourceUri,
specType,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: specs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the specs resource.
    - name: apis_id
      value: "{{ apis_id }}"
      description: Required parameter for the specs resource.
    - name: versions_id
      value: "{{ versions_id }}"
      description: Required parameter for the specs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the specs resource.
    - name: attributes
      value: "{{ attributes }}"
      description: |
        Optional. The list of user defined attributes associated with the spec. The key is the attribute name. It will be of the format: \`projects/{project}/locations/{location}/attributes/{attribute}\`. The value is the attribute values associated with the resource.
    - name: contents
      description: |
        Optional. Input only. The contents of the uploaded spec.
      value:
        contents: "{{ contents }}"
        mimeType: "{{ mimeType }}"
    - name: deployments
      value:
        - "{{ deployments }}"
      description: |
        Optional. The deployments linked directly to this spec. Format is \`projects/{project}/locations/{location}/deployments/{deployment}\`
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the spec. This can contain the file name of the spec.
    - name: documentation
      description: |
        Optional. The documentation of the spec. For OpenAPI spec, this will be populated from \`externalDocs\` in OpenAPI spec.
      value:
        externalUri: "{{ externalUri }}"
    - name: lintResponse
      description: |
        Optional. The lint response for the spec.
      value:
        createTime: "{{ createTime }}"
        issues:
          - code: "{{ code }}"
            message: "{{ message }}"
            path: "{{ path }}"
            range:
              end:
                character: {{ character }}
                line: {{ line }}
              start:
                character: {{ character }}
                line: {{ line }}
            severity: "{{ severity }}"
        linter: "{{ linter }}"
        source: "{{ source }}"
        state: "{{ state }}"
        summary:
          - count: {{ count }}
            severity: "{{ severity }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the spec. Format: \`projects/{project}/locations/{location}/apis/{api}/versions/{version}/specs/{spec}\`
    - name: parsingMode
      value: "{{ parsingMode }}"
      description: |
        Optional. Input only. Enum specifying the parsing mode for OpenAPI Specification (OAS) parsing.
      valid_values: ['PARSING_MODE_UNSPECIFIED', 'RELAXED', 'STRICT']
    - name: sourceUri
      value: "{{ sourceUri }}"
      description: |
        Optional. The URI of the spec source in case file is uploaded from an external version control system.
    - name: specType
      description: |
        The attribute values associated with resource.
      value:
        attribute: "{{ attribute }}"
        enumValues:
          values:
            - description: "{{ description }}"
              displayName: "{{ displayName }}"
              id: "{{ id }}"
              immutable: {{ immutable }}
        jsonValues:
          values:
            - "{{ values }}"
        stringValues:
          values:
            - "{{ values }}"
        uriValues:
          values:
            - "{{ values }}"
    - name: spec_id
      value: "{{ spec_id }}"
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

Update spec. The following fields in the spec can be updated: * display_name * source_uri * lint_response * attributes * contents * spec_type In case of an OAS spec, updating spec contents can lead to: 1. Creation, deletion and update of operations. 2. Creation, deletion and update of definitions. 3. Update of other info parsed out from the new spec. In case of contents or source_uri being present in update mask, spec_type must also be present. Also, spec_type can not be present in update mask if contents or source_uri is not present. The update_mask should be used to specify the fields being updated.

```sql
UPDATE google.apihub.specs
SET 
data__attributes = '{{ attributes }}',
data__contents = '{{ contents }}',
data__deployments = '{{ deployments }}',
data__displayName = '{{ displayName }}',
data__documentation = '{{ documentation }}',
data__lintResponse = '{{ lintResponse }}',
data__name = '{{ name }}',
data__parsingMode = '{{ parsingMode }}',
data__sourceUri = '{{ sourceUri }}',
data__specType = '{{ specType }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND specs_id = '{{ specs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
additionalSpecContents,
attributes,
contents,
createTime,
deployments,
details,
displayName,
documentation,
lintResponse,
parsingMode,
sourceMetadata,
sourceUri,
specType,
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

Delete a spec. Deleting a spec will also delete the associated operations from the version and remove any links between the spec and deployments.

```sql
DELETE FROM google.apihub.specs
WHERE locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND versions_id = '{{ versions_id }}' --required
AND specs_id = '{{ specs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="lint"
    values={[
        { label: 'lint', value: 'lint' }
    ]}
>
<TabItem value="lint">

Lints the requested spec and updates the corresponding API Spec with the lint response. This lint response will be available in all subsequent Get and List Spec calls to Core service.

```sql
EXEC google.apihub.specs.lint 
@locationsId='{{ locationsId }}' --required, 
@apisId='{{ apisId }}' --required, 
@versionsId='{{ versionsId }}' --required, 
@specsId='{{ specsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
