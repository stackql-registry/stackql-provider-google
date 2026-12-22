--- 
title: aspect_types
hide_title: false
hide_table_of_contents: false
keywords:
  - aspect_types
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the aspect_types resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>aspect_types</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="aspect_types" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.aspect_types" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_aspect_types_get"
    values={[
        { label: 'projects_locations_aspect_types_get', value: 'projects_locations_aspect_types_get' },
        { label: 'projects_locations_aspect_types_list', value: 'projects_locations_aspect_types_list' }
    ]}
>
<TabItem value="projects_locations_aspect_types_get">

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
    <td>Output only. The relative resource name of the AspectType, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/aspectTypes/&#123;aspect_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>Immutable. Defines the Authorization for this type. (id: GoogleCloudDataplexV1AspectTypeAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the AspectType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataClassification" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stores data classification of the aspect. (DATA_CLASSIFICATION_UNSPECIFIED, METADATA_AND_DATA)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the AspectType.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The service computes this checksum. The client may send it on update and delete requests to ensure it has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the AspectType.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataTemplate" /></td>
    <td><code>object</code></td>
    <td>Required. MetadataTemplate of the aspect. (id: GoogleCloudDataplexV1AspectTypeMetadataTemplate)</td>
</tr>
<tr>
    <td><CopyableCode code="transferStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Denotes the transfer status of the Aspect Type. It is unspecified for Aspect Types created from Dataplex API. (TRANSFER_STATUS_UNSPECIFIED, TRANSFER_STATUS_MIGRATED, TRANSFER_STATUS_TRANSFERRED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the AspectType. If you delete and recreate the AspectType with the same name, then this ID will be different.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the AspectType was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_aspect_types_list">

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
    <td>Output only. The relative resource name of the AspectType, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/aspectTypes/&#123;aspect_type_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="authorization" /></td>
    <td><code>object</code></td>
    <td>Immutable. Defines the Authorization for this type. (id: GoogleCloudDataplexV1AspectTypeAuthorization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the AspectType was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataClassification" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. Stores data classification of the aspect. (DATA_CLASSIFICATION_UNSPECIFIED, METADATA_AND_DATA)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the AspectType.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The service computes this checksum. The client may send it on update and delete requests to ensure it has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the AspectType.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataTemplate" /></td>
    <td><code>object</code></td>
    <td>Required. MetadataTemplate of the aspect. (id: GoogleCloudDataplexV1AspectTypeMetadataTemplate)</td>
</tr>
<tr>
    <td><CopyableCode code="transferStatus" /></td>
    <td><code>string</code></td>
    <td>Output only. Denotes the transfer status of the Aspect Type. It is unspecified for Aspect Types created from Dataplex API. (TRANSFER_STATUS_UNSPECIFIED, TRANSFER_STATUS_MIGRATED, TRANSFER_STATUS_TRANSFERRED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the AspectType. If you delete and recreate the AspectType with the same name, then this ID will be different.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the AspectType was last updated.</td>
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
    <td><a href="#projects_locations_aspect_types_get"><CopyableCode code="projects_locations_aspect_types_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-aspect_types_id"><code>aspect_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets an AspectType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_aspect_types_list"><CopyableCode code="projects_locations_aspect_types_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AspectType resources in a project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_aspect_types_create"><CopyableCode code="projects_locations_aspect_types_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-aspect_type_id"><code>aspect_type_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates an AspectType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_aspect_types_patch"><CopyableCode code="projects_locations_aspect_types_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-aspect_types_id"><code>aspect_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an AspectType.</td>
</tr>
<tr>
    <td><a href="#projects_locations_aspect_types_delete"><CopyableCode code="projects_locations_aspect_types_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-aspect_types_id"><code>aspect_types_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes an AspectType.</td>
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
<tr id="parameter-aspect_types_id">
    <td><CopyableCode code="aspect_types_id" /></td>
    <td><code>string</code></td>
    <td> (wire: aspectTypesId)</td>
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
<tr id="parameter-aspect_type_id">
    <td><CopyableCode code="aspect_type_id" /></td>
    <td><code>string</code></td>
    <td> (wire: aspectTypeId)</td>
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
    defaultValue="projects_locations_aspect_types_get"
    values={[
        { label: 'projects_locations_aspect_types_get', value: 'projects_locations_aspect_types_get' },
        { label: 'projects_locations_aspect_types_list', value: 'projects_locations_aspect_types_list' }
    ]}
>
<TabItem value="projects_locations_aspect_types_get">

Gets an AspectType.

```sql
SELECT
name,
authorization,
createTime,
dataClassification,
description,
displayName,
etag,
labels,
metadataTemplate,
transferStatus,
uid,
updateTime
FROM google.dataplex.aspect_types
WHERE locations_id = '{{ locations_id }}' -- required
AND aspect_types_id = '{{ aspect_types_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_aspect_types_list">

Lists AspectType resources in a project and location.

```sql
SELECT
name,
authorization,
createTime,
dataClassification,
description,
displayName,
etag,
labels,
metadataTemplate,
transferStatus,
uid,
updateTime
FROM google.dataplex.aspect_types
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
    defaultValue="projects_locations_aspect_types_create"
    values={[
        { label: 'projects_locations_aspect_types_create', value: 'projects_locations_aspect_types_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_aspect_types_create">

Creates an AspectType.

```sql
INSERT INTO google.dataplex.aspect_types (
data__authorization,
data__dataClassification,
data__description,
data__displayName,
data__etag,
data__labels,
data__metadataTemplate,
locations_id,
projectsId,
aspect_type_id,
validate_only
)
SELECT 
'{{ authorization }}',
'{{ dataClassification }}',
'{{ description }}',
'{{ displayName }}',
'{{ etag }}',
'{{ labels }}',
'{{ metadataTemplate }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ aspect_type_id }}',
'{{ validate_only }}'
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
- name: aspect_types
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the aspect_types resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the aspect_types resource.
    - name: authorization
      description: |
        Immutable. Defines the Authorization for this type.
      value:
        alternateUsePermission: "{{ alternateUsePermission }}"
    - name: dataClassification
      value: "{{ dataClassification }}"
      description: |
        Optional. Immutable. Stores data classification of the aspect.
      valid_values: ['DATA_CLASSIFICATION_UNSPECIFIED', 'METADATA_AND_DATA']
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the AspectType.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: etag
      value: "{{ etag }}"
      description: |
        The service computes this checksum. The client may send it on update and delete requests to ensure it has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the AspectType.
    - name: metadataTemplate
      description: |
        Required. MetadataTemplate of the aspect.
      value:
        annotations:
          deprecated: "{{ deprecated }}"
          description: "{{ description }}"
          displayName: "{{ displayName }}"
          displayOrder: {{ displayOrder }}
          stringType: "{{ stringType }}"
          stringValues:
            - "{{ stringValues }}"
        arrayItems:
          annotations:
            deprecated: "{{ deprecated }}"
            description: "{{ description }}"
            displayName: "{{ displayName }}"
            displayOrder: {{ displayOrder }}
            stringType: "{{ stringType }}"
            stringValues:
              - "{{ stringValues }}"
          arrayItems:
            annotations:
              deprecated: "{{ deprecated }}"
              description: "{{ description }}"
              displayName: "{{ displayName }}"
              displayOrder: {{ displayOrder }}
              stringType: "{{ stringType }}"
              stringValues:
                - "{{ stringValues }}"
            arrayItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            constraints:
              required: {{ required }}
            enumValues:
              - deprecated: "{{ deprecated }}"
                index: {{ index }}
                name: "{{ name }}"
            index: {{ index }}
            mapItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            name: "{{ name }}"
            recordFields:
              - annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
            type: "{{ type }}"
            typeId: "{{ typeId }}"
            typeRef: "{{ typeRef }}"
          constraints:
            required: {{ required }}
          enumValues:
            - deprecated: "{{ deprecated }}"
              index: {{ index }}
              name: "{{ name }}"
          index: {{ index }}
          mapItems:
            annotations:
              deprecated: "{{ deprecated }}"
              description: "{{ description }}"
              displayName: "{{ displayName }}"
              displayOrder: {{ displayOrder }}
              stringType: "{{ stringType }}"
              stringValues:
                - "{{ stringValues }}"
            arrayItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            constraints:
              required: {{ required }}
            enumValues:
              - deprecated: "{{ deprecated }}"
                index: {{ index }}
                name: "{{ name }}"
            index: {{ index }}
            mapItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            name: "{{ name }}"
            recordFields:
              - annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
            type: "{{ type }}"
            typeId: "{{ typeId }}"
            typeRef: "{{ typeRef }}"
          name: "{{ name }}"
          recordFields:
            - annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues:
                  - "{{ stringValues }}"
              arrayItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues: "{{ enumValues }}"
              index: {{ index }}
              mapItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields: "{{ recordFields }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
          type: "{{ type }}"
          typeId: "{{ typeId }}"
          typeRef: "{{ typeRef }}"
        constraints:
          required: {{ required }}
        enumValues:
          - deprecated: "{{ deprecated }}"
            index: {{ index }}
            name: "{{ name }}"
        index: {{ index }}
        mapItems:
          annotations:
            deprecated: "{{ deprecated }}"
            description: "{{ description }}"
            displayName: "{{ displayName }}"
            displayOrder: {{ displayOrder }}
            stringType: "{{ stringType }}"
            stringValues:
              - "{{ stringValues }}"
          arrayItems:
            annotations:
              deprecated: "{{ deprecated }}"
              description: "{{ description }}"
              displayName: "{{ displayName }}"
              displayOrder: {{ displayOrder }}
              stringType: "{{ stringType }}"
              stringValues:
                - "{{ stringValues }}"
            arrayItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            constraints:
              required: {{ required }}
            enumValues:
              - deprecated: "{{ deprecated }}"
                index: {{ index }}
                name: "{{ name }}"
            index: {{ index }}
            mapItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            name: "{{ name }}"
            recordFields:
              - annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
            type: "{{ type }}"
            typeId: "{{ typeId }}"
            typeRef: "{{ typeRef }}"
          constraints:
            required: {{ required }}
          enumValues:
            - deprecated: "{{ deprecated }}"
              index: {{ index }}
              name: "{{ name }}"
          index: {{ index }}
          mapItems:
            annotations:
              deprecated: "{{ deprecated }}"
              description: "{{ description }}"
              displayName: "{{ displayName }}"
              displayOrder: {{ displayOrder }}
              stringType: "{{ stringType }}"
              stringValues:
                - "{{ stringValues }}"
            arrayItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            constraints:
              required: {{ required }}
            enumValues:
              - deprecated: "{{ deprecated }}"
                index: {{ index }}
                name: "{{ name }}"
            index: {{ index }}
            mapItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues: "{{ stringValues }}"
              arrayItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations: "{{ annotations }}"
                arrayItems: "{{ arrayItems }}"
                constraints: "{{ constraints }}"
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems: "{{ mapItems }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            name: "{{ name }}"
            recordFields:
              - annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues: "{{ enumValues }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields: "{{ recordFields }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
            type: "{{ type }}"
            typeId: "{{ typeId }}"
            typeRef: "{{ typeRef }}"
          name: "{{ name }}"
          recordFields:
            - annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues:
                  - "{{ stringValues }}"
              arrayItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues: "{{ enumValues }}"
              index: {{ index }}
              mapItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields: "{{ recordFields }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
          type: "{{ type }}"
          typeId: "{{ typeId }}"
          typeRef: "{{ typeRef }}"
        name: "{{ name }}"
        recordFields:
          - annotations:
              deprecated: "{{ deprecated }}"
              description: "{{ description }}"
              displayName: "{{ displayName }}"
              displayOrder: {{ displayOrder }}
              stringType: "{{ stringType }}"
              stringValues:
                - "{{ stringValues }}"
            arrayItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues:
                  - "{{ stringValues }}"
              arrayItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            constraints:
              required: {{ required }}
            enumValues: "{{ enumValues }}"
            index: {{ index }}
            mapItems:
              annotations:
                deprecated: "{{ deprecated }}"
                description: "{{ description }}"
                displayName: "{{ displayName }}"
                displayOrder: {{ displayOrder }}
                stringType: "{{ stringType }}"
                stringValues:
                  - "{{ stringValues }}"
              arrayItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              constraints:
                required: {{ required }}
              enumValues:
                - deprecated: "{{ deprecated }}"
                  index: {{ index }}
                  name: "{{ name }}"
              index: {{ index }}
              mapItems:
                annotations:
                  deprecated: "{{ deprecated }}"
                  description: "{{ description }}"
                  displayName: "{{ displayName }}"
                  displayOrder: {{ displayOrder }}
                  stringType: "{{ stringType }}"
                  stringValues: "{{ stringValues }}"
                arrayItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                constraints:
                  required: {{ required }}
                enumValues:
                  - deprecated: "{{ deprecated }}"
                    index: {{ index }}
                    name: "{{ name }}"
                index: {{ index }}
                mapItems:
                  annotations: "{{ annotations }}"
                  arrayItems: "{{ arrayItems }}"
                  constraints: "{{ constraints }}"
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems: "{{ mapItems }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
                name: "{{ name }}"
                recordFields:
                  - annotations:
                      deprecated: "{{ deprecated }}"
                      description: "{{ description }}"
                      displayName: "{{ displayName }}"
                      displayOrder: {{ displayOrder }}
                      stringType: "{{ stringType }}"
                      stringValues: "{{ stringValues }}"
                    arrayItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    constraints:
                      required: {{ required }}
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems:
                      annotations: "{{ annotations }}"
                      arrayItems: "{{ arrayItems }}"
                      constraints: "{{ constraints }}"
                      enumValues: "{{ enumValues }}"
                      index: {{ index }}
                      mapItems: "{{ mapItems }}"
                      name: "{{ name }}"
                      recordFields: "{{ recordFields }}"
                      type: "{{ type }}"
                      typeId: "{{ typeId }}"
                      typeRef: "{{ typeRef }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                type: "{{ type }}"
                typeId: "{{ typeId }}"
                typeRef: "{{ typeRef }}"
              name: "{{ name }}"
              recordFields:
                - annotations:
                    deprecated: "{{ deprecated }}"
                    description: "{{ description }}"
                    displayName: "{{ displayName }}"
                    displayOrder: {{ displayOrder }}
                    stringType: "{{ stringType }}"
                    stringValues: "{{ stringValues }}"
                  arrayItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  constraints:
                    required: {{ required }}
                  enumValues: "{{ enumValues }}"
                  index: {{ index }}
                  mapItems:
                    annotations: "{{ annotations }}"
                    arrayItems: "{{ arrayItems }}"
                    constraints: "{{ constraints }}"
                    enumValues: "{{ enumValues }}"
                    index: {{ index }}
                    mapItems: "{{ mapItems }}"
                    name: "{{ name }}"
                    recordFields: "{{ recordFields }}"
                    type: "{{ type }}"
                    typeId: "{{ typeId }}"
                    typeRef: "{{ typeRef }}"
                  name: "{{ name }}"
                  recordFields: "{{ recordFields }}"
                  type: "{{ type }}"
                  typeId: "{{ typeId }}"
                  typeRef: "{{ typeRef }}"
              type: "{{ type }}"
              typeId: "{{ typeId }}"
              typeRef: "{{ typeRef }}"
            name: "{{ name }}"
            recordFields: "{{ recordFields }}"
            type: "{{ type }}"
            typeId: "{{ typeId }}"
            typeRef: "{{ typeRef }}"
        type: "{{ type }}"
        typeId: "{{ typeId }}"
        typeRef: "{{ typeRef }}"
    - name: aspect_type_id
      value: "{{ aspect_type_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_aspect_types_patch"
    values={[
        { label: 'projects_locations_aspect_types_patch', value: 'projects_locations_aspect_types_patch' }
    ]}
>
<TabItem value="projects_locations_aspect_types_patch">

Updates an AspectType.

```sql
UPDATE google.dataplex.aspect_types
SET 
data__authorization = '{{ authorization }}',
data__dataClassification = '{{ dataClassification }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__metadataTemplate = '{{ metadataTemplate }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND aspect_types_id = '{{ aspect_types_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="projects_locations_aspect_types_delete"
    values={[
        { label: 'projects_locations_aspect_types_delete', value: 'projects_locations_aspect_types_delete' }
    ]}
>
<TabItem value="projects_locations_aspect_types_delete">

Deletes an AspectType.

```sql
DELETE FROM google.dataplex.aspect_types
WHERE locations_id = '{{ locations_id }}' --required
AND aspect_types_id = '{{ aspect_types_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
