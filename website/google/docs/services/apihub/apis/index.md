--- 
title: apis
hide_title: false
hide_table_of_contents: false
keywords:
  - apis
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the apis resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>apis</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="apis" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.apis" /></td></tr>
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
    <td>Identifier. The name of the API resource in the API Hub. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="apiFunctionalRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api functional requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-functional-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api requirement doc associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiStyle" /></td>
    <td><code>object</code></td>
    <td>Optional. The style of the API. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-style` attribute. The number of values for this attribute will be based on the cardinality of the attribute. The same can be retrieved via GetAttribute API. All values should be from the list of allowed values defined for the attribute. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiTechnicalRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api technical requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-technical-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. The list of user defined attributes associated with the API resource. The key is the attribute name. It will be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/&#123;attribute&#125;`. The value is the attribute values associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="businessUnit" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the API resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>object</code></td>
    <td>Optional. The documentation for the API resource. (id: GoogleCloudApihubV1Documentation)</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string</code></td>
    <td>Optional. Fingerprint of the API resource. This must be unique for each API resource. It can neither be unset nor be updated to an existing fingerprint of another API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="maturityLevel" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>object</code></td>
    <td>Optional. Owner details for the API resource. (id: GoogleCloudApihubV1Owner)</td>
</tr>
<tr>
    <td><CopyableCode code="selectedVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The selected version for an API resource. This can be used when special handling is needed on client side for particular version of the API. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="serviceType" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources and metadata from the sources of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetUser" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="team" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the API resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versions" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of versions present in an API resource. Note: An API resource can be associated with more than 1 version. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;`</td>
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
    <td>Identifier. The name of the API resource in the API Hub. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="apiFunctionalRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api functional requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-functional-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api requirement doc associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiStyle" /></td>
    <td><code>object</code></td>
    <td>Optional. The style of the API. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-style` attribute. The number of values for this attribute will be based on the cardinality of the attribute. The same can be retrieved via GetAttribute API. All values should be from the list of allowed values defined for the attribute. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="apiTechnicalRequirements" /></td>
    <td><code>object</code></td>
    <td>Optional. The api technical requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/system-api-technical-requirements` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="attributes" /></td>
    <td><code>object</code></td>
    <td>Optional. The list of user defined attributes associated with the API resource. The key is the attribute name. It will be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/attributes/&#123;attribute&#125;`. The value is the attribute values associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="businessUnit" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the API resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="documentation" /></td>
    <td><code>object</code></td>
    <td>Optional. The documentation for the API resource. (id: GoogleCloudApihubV1Documentation)</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string</code></td>
    <td>Optional. Fingerprint of the API resource. This must be unique for each API resource. It can neither be unset nor be updated to an existing fingerprint of another API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="maturityLevel" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>object</code></td>
    <td>Optional. Owner details for the API resource. (id: GoogleCloudApihubV1Owner)</td>
</tr>
<tr>
    <td><CopyableCode code="selectedVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The selected version for an API resource. This can be used when special handling is needed on client side for particular version of the API. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="serviceType" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="sourceMetadata" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of sources and metadata from the sources of the API resource.</td>
</tr>
<tr>
    <td><CopyableCode code="targetUser" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="team" /></td>
    <td><code>object</code></td>
    <td>The attribute values associated with resource. (id: GoogleCloudApihubV1AttributeValues)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the API resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="versions" /></td>
    <td><code>array</code></td>
    <td>Output only. The list of versions present in an API resource. Note: An API resource can be associated with more than 1 version. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/apis/&#123;api&#125;/versions/&#123;version&#125;`</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get API resource details including the API versions contained in it.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List API resources in the API hub.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-api_id"><code>api_id</code></a></td>
    <td>Create an API resource in the API hub. Once an API resource is created, versions can be added to it.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update an API resource in the API hub. The following fields in the API can be updated: * display_name * description * owner * documentation * target_user * team * business_unit * maturity_level * api_style * attributes * fingerprint The update_mask should be used to specify the fields being updated. Updating the owner field requires complete owner message and updates both owner and email fields.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Delete an API resource in the API hub. API can only be deleted if all underlying versions are deleted.</td>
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
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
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
<tr id="parameter-api_id">
    <td><CopyableCode code="api_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apiId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Get API resource details including the API versions contained in it.

```sql
SELECT
name,
apiFunctionalRequirements,
apiRequirements,
apiStyle,
apiTechnicalRequirements,
attributes,
businessUnit,
createTime,
description,
displayName,
documentation,
fingerprint,
maturityLevel,
owner,
selectedVersion,
serviceType,
sourceMetadata,
targetUser,
team,
updateTime,
versions
FROM google.apihub.apis
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List API resources in the API hub.

```sql
SELECT
name,
apiFunctionalRequirements,
apiRequirements,
apiStyle,
apiTechnicalRequirements,
attributes,
businessUnit,
createTime,
description,
displayName,
documentation,
fingerprint,
maturityLevel,
owner,
selectedVersion,
serviceType,
sourceMetadata,
targetUser,
team,
updateTime,
versions
FROM google.apihub.apis
WHERE locations_id = '{{ locations_id }}' -- required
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

Create an API resource in the API hub. Once an API resource is created, versions can be added to it.

```sql
INSERT INTO google.apihub.apis (
data__apiFunctionalRequirements,
data__apiRequirements,
data__apiStyle,
data__apiTechnicalRequirements,
data__attributes,
data__businessUnit,
data__description,
data__displayName,
data__documentation,
data__fingerprint,
data__maturityLevel,
data__name,
data__owner,
data__selectedVersion,
data__serviceType,
data__targetUser,
data__team,
locations_id,
projectsId,
api_id
)
SELECT 
'{{ apiFunctionalRequirements }}',
'{{ apiRequirements }}',
'{{ apiStyle }}',
'{{ apiTechnicalRequirements }}',
'{{ attributes }}',
'{{ businessUnit }}',
'{{ description }}',
'{{ displayName }}',
'{{ documentation }}',
'{{ fingerprint }}',
'{{ maturityLevel }}',
'{{ name }}',
'{{ owner }}',
'{{ selectedVersion }}',
'{{ serviceType }}',
'{{ targetUser }}',
'{{ team }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ api_id }}'
RETURNING
name,
apiFunctionalRequirements,
apiRequirements,
apiStyle,
apiTechnicalRequirements,
attributes,
businessUnit,
createTime,
description,
displayName,
documentation,
fingerprint,
maturityLevel,
owner,
selectedVersion,
serviceType,
sourceMetadata,
targetUser,
team,
updateTime,
versions
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: apis
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the apis resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the apis resource.
    - name: apiFunctionalRequirements
      description: |
        Optional. The api functional requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: \`projects/{project}/locations/{location}/attributes/system-api-functional-requirements\` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory.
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
    - name: apiRequirements
      description: |
        Optional. The api requirement doc associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: \`projects/{project}/locations/{location}/attributes/system-api-requirements\` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory.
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
    - name: apiStyle
      description: |
        Optional. The style of the API. This maps to the following system defined attribute: \`projects/{project}/locations/{location}/attributes/system-api-style\` attribute. The number of values for this attribute will be based on the cardinality of the attribute. The same can be retrieved via GetAttribute API. All values should be from the list of allowed values defined for the attribute.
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
    - name: apiTechnicalRequirements
      description: |
        Optional. The api technical requirements associated with the API resource. Cardinality is 1 for this attribute. This maps to the following system defined attribute: \`projects/{project}/locations/{location}/attributes/system-api-technical-requirements\` attribute. The value of the attribute should be a proper URI, and in case of Cloud Storage URI, it should point to a Cloud Storage object, not a directory.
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
    - name: attributes
      value: "{{ attributes }}"
      description: |
        Optional. The list of user defined attributes associated with the API resource. The key is the attribute name. It will be of the format: \`projects/{project}/locations/{location}/attributes/{attribute}\`. The value is the attribute values associated with the resource.
    - name: businessUnit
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
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the API resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the API resource.
    - name: documentation
      description: |
        Optional. The documentation for the API resource.
      value:
        externalUri: "{{ externalUri }}"
    - name: fingerprint
      value: "{{ fingerprint }}"
      description: |
        Optional. Fingerprint of the API resource. This must be unique for each API resource. It can neither be unset nor be updated to an existing fingerprint of another API resource.
    - name: maturityLevel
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
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the API resource in the API Hub. Format: \`projects/{project}/locations/{location}/apis/{api}\`
    - name: owner
      description: |
        Optional. Owner details for the API resource.
      value:
        displayName: "{{ displayName }}"
        email: "{{ email }}"
    - name: selectedVersion
      value: "{{ selectedVersion }}"
      description: |
        Optional. The selected version for an API resource. This can be used when special handling is needed on client side for particular version of the API. Format is \`projects/{project}/locations/{location}/apis/{api}/versions/{version}\`
    - name: serviceType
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
    - name: targetUser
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
    - name: team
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
    - name: api_id
      value: "{{ api_id }}"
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

Update an API resource in the API hub. The following fields in the API can be updated: * display_name * description * owner * documentation * target_user * team * business_unit * maturity_level * api_style * attributes * fingerprint The update_mask should be used to specify the fields being updated. Updating the owner field requires complete owner message and updates both owner and email fields.

```sql
UPDATE google.apihub.apis
SET 
data__apiFunctionalRequirements = '{{ apiFunctionalRequirements }}',
data__apiRequirements = '{{ apiRequirements }}',
data__apiStyle = '{{ apiStyle }}',
data__apiTechnicalRequirements = '{{ apiTechnicalRequirements }}',
data__attributes = '{{ attributes }}',
data__businessUnit = '{{ businessUnit }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__documentation = '{{ documentation }}',
data__fingerprint = '{{ fingerprint }}',
data__maturityLevel = '{{ maturityLevel }}',
data__name = '{{ name }}',
data__owner = '{{ owner }}',
data__selectedVersion = '{{ selectedVersion }}',
data__serviceType = '{{ serviceType }}',
data__targetUser = '{{ targetUser }}',
data__team = '{{ team }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
apiFunctionalRequirements,
apiRequirements,
apiStyle,
apiTechnicalRequirements,
attributes,
businessUnit,
createTime,
description,
displayName,
documentation,
fingerprint,
maturityLevel,
owner,
selectedVersion,
serviceType,
sourceMetadata,
targetUser,
team,
updateTime,
versions;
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

Delete an API resource in the API hub. API can only be deleted if all underlying versions are deleted.

```sql
DELETE FROM google.apihub.apis
WHERE locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
