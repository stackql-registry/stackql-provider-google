--- 
title: controls
hide_title: false
hide_table_of_contents: false
keywords:
  - controls
  - retail
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the controls resource in the google retail service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>controls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="controls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.retail.controls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_catalogs_controls_get"
    values={[
        { label: 'projects_locations_catalogs_controls_get', value: 'projects_locations_catalogs_controls_get' },
        { label: 'projects_locations_catalogs_controls_list', value: 'projects_locations_catalogs_controls_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_controls_get">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="rule" /></td>
    <td><code>object</code></td>
    <td>A rule control - a condition-action pair. Enacts a set action when the condition is triggered. For example: Boost "gShoe" when query full matches "Running Shoes". (id: GoogleCloudRetailV2Rule)</td>
</tr>
<tr>
    <td><CopyableCode code="searchSolutionUseCase" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_catalogs_controls_list">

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
    <td>Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`</td>
</tr>
<tr>
    <td><CopyableCode code="associatedServingConfigIds" /></td>
    <td><code>array</code></td>
    <td>Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.</td>
</tr>
<tr>
    <td><CopyableCode code="rule" /></td>
    <td><code>object</code></td>
    <td>A rule control - a condition-action pair. Enacts a set action when the condition is triggered. For example: Boost "gShoe" when query full matches "Running Shoes". (id: GoogleCloudRetailV2Rule)</td>
</tr>
<tr>
    <td><CopyableCode code="searchSolutionUseCase" /></td>
    <td><code>array</code></td>
    <td>Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.</td>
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
    <td><a href="#projects_locations_catalogs_controls_get"><CopyableCode code="projects_locations_catalogs_controls_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a Control.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_controls_list"><CopyableCode code="projects_locations_catalogs_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Controls by their parent Catalog.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_controls_create"><CopyableCode code="projects_locations_catalogs_controls_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-control_id"><code>control_id</code></a></td>
    <td>Creates a Control. If the Control to create already exists, an ALREADY_EXISTS error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_controls_patch"><CopyableCode code="projects_locations_catalogs_controls_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Control. Control cannot be set to a different oneof field, if so an INVALID_ARGUMENT is returned. If the Control to update does not exist, a NOT_FOUND error is returned.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_controls_delete"><CopyableCode code="projects_locations_catalogs_controls_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-controls_id"><code>controls_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.</td>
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
<tr id="parameter-catalogs_id">
    <td><CopyableCode code="catalogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogsId)</td>
</tr>
<tr id="parameter-controls_id">
    <td><CopyableCode code="controls_id" /></td>
    <td><code>string</code></td>
    <td> (wire: controlsId)</td>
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
<tr id="parameter-control_id">
    <td><CopyableCode code="control_id" /></td>
    <td><code>string</code></td>
    <td> (wire: controlId)</td>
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
    defaultValue="projects_locations_catalogs_controls_get"
    values={[
        { label: 'projects_locations_catalogs_controls_get', value: 'projects_locations_catalogs_controls_get' },
        { label: 'projects_locations_catalogs_controls_list', value: 'projects_locations_catalogs_controls_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_controls_get">

Gets a Control.

```sql
SELECT
name,
associatedServingConfigIds,
displayName,
rule,
searchSolutionUseCase,
solutionTypes
FROM google.retail.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND controls_id = '{{ controls_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_catalogs_controls_list">

Lists all Controls by their parent Catalog.

```sql
SELECT
name,
associatedServingConfigIds,
displayName,
rule,
searchSolutionUseCase,
solutionTypes
FROM google.retail.controls
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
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
    defaultValue="projects_locations_catalogs_controls_create"
    values={[
        { label: 'projects_locations_catalogs_controls_create', value: 'projects_locations_catalogs_controls_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_catalogs_controls_create">

Creates a Control. If the Control to create already exists, an ALREADY_EXISTS error is returned.

```sql
INSERT INTO google.retail.controls (
data__displayName,
data__name,
data__rule,
data__searchSolutionUseCase,
data__solutionTypes,
locations_id,
catalogs_id,
projectsId,
control_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ rule }}',
'{{ searchSolutionUseCase }}',
'{{ solutionTypes }}',
'{{ locations_id }}',
'{{ catalogs_id }}',
'{{ projectsId }}',
'{{ control_id }}'
RETURNING
name,
associatedServingConfigIds,
displayName,
rule,
searchSolutionUseCase,
solutionTypes
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: controls
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the controls resource.
    - name: catalogs_id
      value: "{{ catalogs_id }}"
      description: Required parameter for the controls resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the controls resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Fully qualified name \`projects/*/locations/global/catalogs/*/controls/*\`
    - name: rule
      description: |
        A rule control - a condition-action pair. Enacts a set action when the condition is triggered. For example: Boost "gShoe" when query full matches "Running Shoes".
      value:
        boostAction:
          boost: {{ boost }}
          productsFilter: "{{ productsFilter }}"
        condition:
          activeTimeRange:
            - endTime: "{{ endTime }}"
              startTime: "{{ startTime }}"
          pageCategories:
            - "{{ pageCategories }}"
          queryTerms:
            - fullMatch: {{ fullMatch }}
              value: "{{ value }}"
        doNotAssociateAction:
          doNotAssociateTerms:
            - "{{ doNotAssociateTerms }}"
          queryTerms:
            - "{{ queryTerms }}"
          terms:
            - "{{ terms }}"
        filterAction:
          filter: "{{ filter }}"
        forceReturnFacetAction:
          facetPositionAdjustments:
            - attributeName: "{{ attributeName }}"
              position: {{ position }}
        ignoreAction:
          ignoreTerms:
            - "{{ ignoreTerms }}"
        onewaySynonymsAction:
          onewayTerms:
            - "{{ onewayTerms }}"
          queryTerms:
            - "{{ queryTerms }}"
          synonyms:
            - "{{ synonyms }}"
        pinAction:
          pinMap: "{{ pinMap }}"
        redirectAction:
          redirectUri: "{{ redirectUri }}"
        removeFacetAction:
          attributeNames:
            - "{{ attributeNames }}"
        replacementAction:
          queryTerms:
            - "{{ queryTerms }}"
          replacementTerm: "{{ replacementTerm }}"
          term: "{{ term }}"
        twowaySynonymsAction:
          synonyms:
            - "{{ synonyms }}"
    - name: searchSolutionUseCase
      value:
        - "{{ searchSolutionUseCase }}"
      description: |
        Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.
    - name: solutionTypes
      value:
        - "{{ solutionTypes }}"
      description: |
        Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only \`SOLUTION_TYPE_SEARCH\` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.
    - name: control_id
      value: "{{ control_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_catalogs_controls_patch"
    values={[
        { label: 'projects_locations_catalogs_controls_patch', value: 'projects_locations_catalogs_controls_patch' }
    ]}
>
<TabItem value="projects_locations_catalogs_controls_patch">

Updates a Control. Control cannot be set to a different oneof field, if so an INVALID_ARGUMENT is returned. If the Control to update does not exist, a NOT_FOUND error is returned.

```sql
UPDATE google.retail.controls
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__rule = '{{ rule }}',
data__searchSolutionUseCase = '{{ searchSolutionUseCase }}',
data__solutionTypes = '{{ solutionTypes }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
associatedServingConfigIds,
displayName,
rule,
searchSolutionUseCase,
solutionTypes;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_catalogs_controls_delete"
    values={[
        { label: 'projects_locations_catalogs_controls_delete', value: 'projects_locations_catalogs_controls_delete' }
    ]}
>
<TabItem value="projects_locations_catalogs_controls_delete">

Deletes a Control. If the Control to delete does not exist, a NOT_FOUND error is returned.

```sql
DELETE FROM google.retail.controls
WHERE locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND controls_id = '{{ controls_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
