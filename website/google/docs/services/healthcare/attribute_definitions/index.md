--- 
title: attribute_definitions
hide_title: false
hide_table_of_contents: false
keywords:
  - attribute_definitions
  - healthcare
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the attribute_definitions resource in the google healthcare service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>attribute_definitions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="attribute_definitions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.healthcare.attribute_definitions" /></td></tr>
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
    <td>Identifier. Resource name of the Attribute definition, of the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;/consentStores/&#123;consent_store_id&#125;/attributeDefinitions/&#123;attribute_definition_id&#125;`. Cannot be changed after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedValues" /></td>
    <td><code>array</code></td>
    <td>Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Required. The category of the attribute. The value of this field cannot be changed after creation. (CATEGORY_UNSPECIFIED, RESOURCE, REQUEST)</td>
</tr>
<tr>
    <td><CopyableCode code="consentDefaultValues" /></td>
    <td><code>array</code></td>
    <td>Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.</td>
</tr>
<tr>
    <td><CopyableCode code="dataMappingDefaultValue" /></td>
    <td><code>string</code></td>
    <td>Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the attribute.</td>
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
    <td>Identifier. Resource name of the Attribute definition, of the form `projects/&#123;project_id&#125;/locations/&#123;location_id&#125;/datasets/&#123;dataset_id&#125;/consentStores/&#123;consent_store_id&#125;/attributeDefinitions/&#123;attribute_definition_id&#125;`. Cannot be changed after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedValues" /></td>
    <td><code>array</code></td>
    <td>Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Required. The category of the attribute. The value of this field cannot be changed after creation. (CATEGORY_UNSPECIFIED, RESOURCE, REQUEST)</td>
</tr>
<tr>
    <td><CopyableCode code="consentDefaultValues" /></td>
    <td><code>array</code></td>
    <td>Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.</td>
</tr>
<tr>
    <td><CopyableCode code="dataMappingDefaultValue" /></td>
    <td><code>string</code></td>
    <td>Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category `RESOURCE`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of the attribute.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-attribute_definitions_id"><code>attribute_definitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the specified Attribute definition.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the Attribute definitions in the specified consent store.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-attribute_definition_id"><code>attribute_definition_id</code></a></td>
    <td>Creates a new Attribute definition in the parent consent store.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-attribute_definitions_id"><code>attribute_definitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified Attribute definition.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-consent_stores_id"><code>consent_stores_id</code></a>, <a href="#parameter-attribute_definitions_id"><code>attribute_definitions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the specified Attribute definition. Fails if the Attribute definition is referenced by any User data mapping, or the latest revision of any Consent.</td>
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
<tr id="parameter-attribute_definitions_id">
    <td><CopyableCode code="attribute_definitions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: attributeDefinitionsId)</td>
</tr>
<tr id="parameter-consent_stores_id">
    <td><CopyableCode code="consent_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: consentStoresId)</td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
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
<tr id="parameter-attribute_definition_id">
    <td><CopyableCode code="attribute_definition_id" /></td>
    <td><code>string</code></td>
    <td> (wire: attributeDefinitionId)</td>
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

Gets the specified Attribute definition.

```sql
SELECT
name,
allowedValues,
category,
consentDefaultValues,
dataMappingDefaultValue,
description
FROM google.healthcare.attribute_definitions
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND consent_stores_id = '{{ consent_stores_id }}' -- required
AND attribute_definitions_id = '{{ attribute_definitions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the Attribute definitions in the specified consent store.

```sql
SELECT
name,
allowedValues,
category,
consentDefaultValues,
dataMappingDefaultValue,
description
FROM google.healthcare.attribute_definitions
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND consent_stores_id = '{{ consent_stores_id }}' -- required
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

Creates a new Attribute definition in the parent consent store.

```sql
INSERT INTO google.healthcare.attribute_definitions (
data__allowedValues,
data__category,
data__consentDefaultValues,
data__dataMappingDefaultValue,
data__description,
data__name,
locations_id,
datasets_id,
consent_stores_id,
projectsId,
attribute_definition_id
)
SELECT 
'{{ allowedValues }}',
'{{ category }}',
'{{ consentDefaultValues }}',
'{{ dataMappingDefaultValue }}',
'{{ description }}',
'{{ name }}',
'{{ locations_id }}',
'{{ datasets_id }}',
'{{ consent_stores_id }}',
'{{ projectsId }}',
'{{ attribute_definition_id }}'
RETURNING
name,
allowedValues,
category,
consentDefaultValues,
dataMappingDefaultValue,
description
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: attribute_definitions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the attribute_definitions resource.
    - name: datasets_id
      value: "{{ datasets_id }}"
      description: Required parameter for the attribute_definitions resource.
    - name: consent_stores_id
      value: "{{ consent_stores_id }}"
      description: Required parameter for the attribute_definitions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the attribute_definitions resource.
    - name: allowedValues
      value:
        - "{{ allowedValues }}"
      description: |
        Required. Possible values for the attribute. The number of allowed values must not exceed 500. An empty list is invalid. The list can only be expanded after creation.
    - name: category
      value: "{{ category }}"
      description: |
        Required. The category of the attribute. The value of this field cannot be changed after creation.
      valid_values: ['CATEGORY_UNSPECIFIED', 'RESOURCE', 'REQUEST']
    - name: consentDefaultValues
      value:
        - "{{ consentDefaultValues }}"
      description: |
        Optional. Default values of the attribute in Consents. If no default values are specified, it defaults to an empty value.
    - name: dataMappingDefaultValue
      value: "{{ dataMappingDefaultValue }}"
      description: |
        Optional. Default value of the attribute in User data mappings. If no default value is specified, it defaults to an empty value. This field is only applicable to attributes of the category \`RESOURCE\`.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of the attribute.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the Attribute definition, of the form \`projects/{project_id}/locations/{location_id}/datasets/{dataset_id}/consentStores/{consent_store_id}/attributeDefinitions/{attribute_definition_id}\`. Cannot be changed after creation.
    - name: attribute_definition_id
      value: "{{ attribute_definition_id }}"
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

Updates the specified Attribute definition.

```sql
UPDATE google.healthcare.attribute_definitions
SET 
data__allowedValues = '{{ allowedValues }}',
data__category = '{{ category }}',
data__consentDefaultValues = '{{ consentDefaultValues }}',
data__dataMappingDefaultValue = '{{ dataMappingDefaultValue }}',
data__description = '{{ description }}',
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND consent_stores_id = '{{ consent_stores_id }}' --required
AND attribute_definitions_id = '{{ attribute_definitions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
allowedValues,
category,
consentDefaultValues,
dataMappingDefaultValue,
description;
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

Deletes the specified Attribute definition. Fails if the Attribute definition is referenced by any User data mapping, or the latest revision of any Consent.

```sql
DELETE FROM google.healthcare.attribute_definitions
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND consent_stores_id = '{{ consent_stores_id }}' --required
AND attribute_definitions_id = '{{ attribute_definitions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
