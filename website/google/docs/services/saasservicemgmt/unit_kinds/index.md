--- 
title: unit_kinds
hide_title: false
hide_table_of_contents: false
keywords:
  - unit_kinds
  - saasservicemgmt
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the unit_kinds resource in the google saasservicemgmt service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>unit_kinds</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="unit_kinds" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.saasservicemgmt.unit_kinds" /></td></tr>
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
    <td>Identifier. The resource name (full URI of the resource) following the standard naming scheme: "projects/&#123;project&#125;/locations/&#123;location&#125;/unitKinds/&#123;unitKind&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Annotations is an unstructured key-value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations</td>
</tr>
<tr>
    <td><CopyableCode code="appParams" /></td>
    <td><code>object</code></td>
    <td>Optional. AppParams contains the parameters for creating an AppHub Application. (id: AppParams)</td>
</tr>
<tr>
    <td><CopyableCode code="applicationTemplateComponent" /></td>
    <td><code>object</code></td>
    <td>Optional. Reference to component and revision in a composite ApplicationTemplate. (id: ComponentRef)</td>
</tr>
<tr>
    <td><CopyableCode code="boundaryType" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. BoundaryType describes the type of boundary the Unit Kind represents. (BOUNDARY_TYPE_UNSPECIFIED, BOUNDARY_TYPE_TENANT_PROJECT, BOUNDARY_TYPE_MANAGED_PROJECT)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultRelease" /></td>
    <td><code>string</code></td>
    <td>Optional. A reference to the Release object to use as default for creating new units of this UnitKind (optional). If not specified, a new unit must explicitly reference which release to use for its creation.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was marked for deletion (deletion is an asynchronous operation).</td>
</tr>
<tr>
    <td><CopyableCode code="dependencies" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. List of other unit kinds that this release will depend on. Dependencies will be automatically provisioned if not found. Maximum 10.</td>
</tr>
<tr>
    <td><CopyableCode code="durationLimits" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the default duration limits for UnitOperations created from this UnitKind. These settings provide a baseline for execution time constraints. The limits specified here can be overridden by more specific settings on an individual UnitOperation resource. See the DurationLimits message definition for details on the constraints like minimum, maximum, and system default values for unit_operation_timeout. If not set, UnitOperations will use the system default duration limits unless overridden on the UnitOperation. (id: DurationLimits)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. An opaque value that uniquely identifies a version or generation of a resource. It can be used to confirm that the client and server agree on the ordering of a resource being written.</td>
</tr>
<tr>
    <td><CopyableCode code="inputVariableMappings" /></td>
    <td><code>array</code></td>
    <td>Optional. List of inputVariables for this release that will either be retrieved from a dependency's outputVariables, or will be passed on to a dependency's inputVariables. Maximum 100.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels on the resource, which can be used for categorization. similar to Kubernetes resource labels.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVariableMappings" /></td>
    <td><code>array</code></td>
    <td>Optional. List of outputVariables for this unit kind will be passed to this unit's outputVariables. Maximum 100.</td>
</tr>
<tr>
    <td><CopyableCode code="saas" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. A reference to the Saas that defines the product (managed service) that the producer wants to manage with App Lifecycle Manager. Part of the App Lifecycle Manager common data model. Immutable once set.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the resource. UID is unique in the time and space for this resource within the scope of the service. It is typically generated by the server on successful creation of a resource and must not be changed. UID is used to uniquely identify resources with resource name reuses. This should be a UUID4.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was last updated. Any change to the resource made by users must refresh this value. Changes to a resource made by the service should refresh this value.</td>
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
    <td>Identifier. The resource name (full URI of the resource) following the standard naming scheme: "projects/&#123;project&#125;/locations/&#123;location&#125;/unitKinds/&#123;unitKind&#125;"</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Annotations is an unstructured key-value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations</td>
</tr>
<tr>
    <td><CopyableCode code="appParams" /></td>
    <td><code>object</code></td>
    <td>Optional. AppParams contains the parameters for creating an AppHub Application. (id: AppParams)</td>
</tr>
<tr>
    <td><CopyableCode code="applicationTemplateComponent" /></td>
    <td><code>object</code></td>
    <td>Optional. Reference to component and revision in a composite ApplicationTemplate. (id: ComponentRef)</td>
</tr>
<tr>
    <td><CopyableCode code="boundaryType" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. BoundaryType describes the type of boundary the Unit Kind represents. (BOUNDARY_TYPE_UNSPECIFIED, BOUNDARY_TYPE_TENANT_PROJECT, BOUNDARY_TYPE_MANAGED_PROJECT)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultRelease" /></td>
    <td><code>string</code></td>
    <td>Optional. A reference to the Release object to use as default for creating new units of this UnitKind (optional). If not specified, a new unit must explicitly reference which release to use for its creation.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was marked for deletion (deletion is an asynchronous operation).</td>
</tr>
<tr>
    <td><CopyableCode code="dependencies" /></td>
    <td><code>array</code></td>
    <td>Optional. Immutable. List of other unit kinds that this release will depend on. Dependencies will be automatically provisioned if not found. Maximum 10.</td>
</tr>
<tr>
    <td><CopyableCode code="durationLimits" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines the default duration limits for UnitOperations created from this UnitKind. These settings provide a baseline for execution time constraints. The limits specified here can be overridden by more specific settings on an individual UnitOperation resource. See the DurationLimits message definition for details on the constraints like minimum, maximum, and system default values for unit_operation_timeout. If not set, UnitOperations will use the system default duration limits unless overridden on the UnitOperation. (id: DurationLimits)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. An opaque value that uniquely identifies a version or generation of a resource. It can be used to confirm that the client and server agree on the ordering of a resource being written.</td>
</tr>
<tr>
    <td><CopyableCode code="inputVariableMappings" /></td>
    <td><code>array</code></td>
    <td>Optional. List of inputVariables for this release that will either be retrieved from a dependency's outputVariables, or will be passed on to a dependency's inputVariables. Maximum 100.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels on the resource, which can be used for categorization. similar to Kubernetes resource labels.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVariableMappings" /></td>
    <td><code>array</code></td>
    <td>Optional. List of outputVariables for this unit kind will be passed to this unit's outputVariables. Maximum 100.</td>
</tr>
<tr>
    <td><CopyableCode code="saas" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. A reference to the Saas that defines the product (managed service) that the producer wants to manage with App Lifecycle Manager. Part of the App Lifecycle Manager common data model. Immutable once set.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. The unique identifier of the resource. UID is unique in the time and space for this resource within the scope of the service. It is typically generated by the server on successful creation of a resource and must not be changed. UID is used to uniquely identify resources with resource name reuses. This should be a UUID4.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was last updated. Any change to the resource made by users must refresh this value. Changes to a resource made by the service should refresh this value.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-unit_kinds_id"><code>unit_kinds_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieve a single unit kind.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Retrieve a collection of unit kinds.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-unit_kind_id"><code>unit_kind_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a new unit kind.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-unit_kinds_id"><code>unit_kinds_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Update a single unit kind.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-unit_kinds_id"><code>unit_kinds_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Delete a single unit kind.</td>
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
<tr id="parameter-unit_kinds_id">
    <td><CopyableCode code="unit_kinds_id" /></td>
    <td><code>string</code></td>
    <td> (wire: unitKindsId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-unit_kind_id">
    <td><CopyableCode code="unit_kind_id" /></td>
    <td><code>string</code></td>
    <td> (wire: unitKindId)</td>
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

Retrieve a single unit kind.

```sql
SELECT
name,
annotations,
appParams,
applicationTemplateComponent,
boundaryType,
createTime,
defaultRelease,
deleteTime,
dependencies,
durationLimits,
etag,
inputVariableMappings,
labels,
outputVariableMappings,
saas,
uid,
updateTime
FROM google.saasservicemgmt.unit_kinds
WHERE locations_id = '{{ locations_id }}' -- required
AND unit_kinds_id = '{{ unit_kinds_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieve a collection of unit kinds.

```sql
SELECT
name,
annotations,
appParams,
applicationTemplateComponent,
boundaryType,
createTime,
defaultRelease,
deleteTime,
dependencies,
durationLimits,
etag,
inputVariableMappings,
labels,
outputVariableMappings,
saas,
uid,
updateTime
FROM google.saasservicemgmt.unit_kinds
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

Create a new unit kind.

```sql
INSERT INTO google.saasservicemgmt.unit_kinds (
data__annotations,
data__appParams,
data__applicationTemplateComponent,
data__defaultRelease,
data__dependencies,
data__durationLimits,
data__inputVariableMappings,
data__labels,
data__name,
data__outputVariableMappings,
data__saas,
locations_id,
projectsId,
request_id,
unit_kind_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ appParams }}',
'{{ applicationTemplateComponent }}',
'{{ defaultRelease }}',
'{{ dependencies }}',
'{{ durationLimits }}',
'{{ inputVariableMappings }}',
'{{ labels }}',
'{{ name }}',
'{{ outputVariableMappings }}',
'{{ saas }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ unit_kind_id }}',
'{{ validate_only }}'
RETURNING
name,
annotations,
appParams,
applicationTemplateComponent,
boundaryType,
createTime,
defaultRelease,
deleteTime,
dependencies,
durationLimits,
etag,
inputVariableMappings,
labels,
outputVariableMappings,
saas,
uid,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: unit_kinds
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the unit_kinds resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the unit_kinds resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Annotations is an unstructured key-value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations
    - name: appParams
      description: |
        Optional. AppParams contains the parameters for creating an AppHub Application.
      value:
        group: "{{ group }}"
        scope:
          type: "{{ type }}"
    - name: applicationTemplateComponent
      description: |
        Optional. Reference to component and revision in a composite ApplicationTemplate.
      value:
        component: "{{ component }}"
        compositeRef:
          applicationTemplate: "{{ applicationTemplate }}"
          revision: "{{ revision }}"
          syncOperation: "{{ syncOperation }}"
        revision: "{{ revision }}"
    - name: defaultRelease
      value: "{{ defaultRelease }}"
      description: |
        Optional. A reference to the Release object to use as default for creating new units of this UnitKind (optional). If not specified, a new unit must explicitly reference which release to use for its creation.
    - name: dependencies
      description: |
        Optional. Immutable. List of other unit kinds that this release will depend on. Dependencies will be automatically provisioned if not found. Maximum 10.
      value:
        - alias: "{{ alias }}"
          unitKind: "{{ unitKind }}"
    - name: durationLimits
      description: |
        Optional. Defines the default duration limits for UnitOperations created from this UnitKind. These settings provide a baseline for execution time constraints. The limits specified here can be overridden by more specific settings on an individual UnitOperation resource. See the DurationLimits message definition for details on the constraints like minimum, maximum, and system default values for unit_operation_timeout. If not set, UnitOperations will use the system default duration limits unless overridden on the UnitOperation.
      value:
        unitOperationTimeout: "{{ unitOperationTimeout }}"
    - name: inputVariableMappings
      description: |
        Optional. List of inputVariables for this release that will either be retrieved from a dependency's outputVariables, or will be passed on to a dependency's inputVariables. Maximum 100.
      value:
        - from:
            dependency: "{{ dependency }}"
            outputVariable: "{{ outputVariable }}"
          to:
            dependency: "{{ dependency }}"
            ignoreForLookup: {{ ignoreForLookup }}
            inputVariable: "{{ inputVariable }}"
          variable: "{{ variable }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels on the resource, which can be used for categorization. similar to Kubernetes resource labels.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name (full URI of the resource) following the standard naming scheme: "projects/{project}/locations/{location}/unitKinds/{unitKind}"
    - name: outputVariableMappings
      description: |
        Optional. List of outputVariables for this unit kind will be passed to this unit's outputVariables. Maximum 100.
      value:
        - from:
            dependency: "{{ dependency }}"
            outputVariable: "{{ outputVariable }}"
          to:
            dependency: "{{ dependency }}"
            ignoreForLookup: {{ ignoreForLookup }}
            inputVariable: "{{ inputVariable }}"
          variable: "{{ variable }}"
    - name: saas
      value: "{{ saas }}"
      description: |
        Required. Immutable. A reference to the Saas that defines the product (managed service) that the producer wants to manage with App Lifecycle Manager. Part of the App Lifecycle Manager common data model. Immutable once set.
    - name: request_id
      value: "{{ request_id }}"
    - name: unit_kind_id
      value: "{{ unit_kind_id }}"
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

Update a single unit kind.

```sql
UPDATE google.saasservicemgmt.unit_kinds
SET 
data__annotations = '{{ annotations }}',
data__appParams = '{{ appParams }}',
data__applicationTemplateComponent = '{{ applicationTemplateComponent }}',
data__defaultRelease = '{{ defaultRelease }}',
data__dependencies = '{{ dependencies }}',
data__durationLimits = '{{ durationLimits }}',
data__inputVariableMappings = '{{ inputVariableMappings }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__outputVariableMappings = '{{ outputVariableMappings }}',
data__saas = '{{ saas }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND unit_kinds_id = '{{ unit_kinds_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
annotations,
appParams,
applicationTemplateComponent,
boundaryType,
createTime,
defaultRelease,
deleteTime,
dependencies,
durationLimits,
etag,
inputVariableMappings,
labels,
outputVariableMappings,
saas,
uid,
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

Delete a single unit kind.

```sql
DELETE FROM google.saasservicemgmt.unit_kinds
WHERE locations_id = '{{ locations_id }}' --required
AND unit_kinds_id = '{{ unit_kinds_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
