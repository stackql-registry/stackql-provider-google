--- 
title: controls
hide_title: false
hide_table_of_contents: false
keywords:
  - controls
  - auditmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the controls resource in the google auditmanager service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.auditmanager.controls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_standards_controls_list"
    values={[
        { label: 'folders_locations_standards_controls_list', value: 'folders_locations_standards_controls_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_standards_controls_list', value: 'organizations_locations_standards_controls_list' }
    ]}
>
<TabItem value="folders_locations_standards_controls_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. Control identifier that's used to fetch the findings. The identifier is the same as the control report name.</td>
</tr>
<tr>
    <td><CopyableCode code="controlFamily" /></td>
    <td><code>object</code></td>
    <td>Output only. Regulatory family of the control. (id: ControlFamily)</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how you can implement your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td>Output only. Category that the control belongs to. (FAMILY_UNSPECIFIED, AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS, RA, SA, SC, SI, SR)</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of Google's responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how Google implements its responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="responsibilityType" /></td>
    <td><code>string</code></td>
    <td>Output only. Who is responsible for implementing this control. Set to one of the following values: `GOOGLE`, `CUSTOMER`, or `SHARED`.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. Control identifier that's used to fetch the findings. The identifier is the same as the control report name.</td>
</tr>
<tr>
    <td><CopyableCode code="controlFamily" /></td>
    <td><code>object</code></td>
    <td>Output only. Regulatory family of the control. (id: ControlFamily)</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how you can implement your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td>Output only. Category that the control belongs to. (FAMILY_UNSPECIFIED, AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS, RA, SA, SC, SI, SR)</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of Google's responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how Google implements its responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="responsibilityType" /></td>
    <td><code>string</code></td>
    <td>Output only. Who is responsible for implementing this control. Set to one of the following values: `GOOGLE`, `CUSTOMER`, or `SHARED`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_standards_controls_list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. Control identifier that's used to fetch the findings. The identifier is the same as the control report name.</td>
</tr>
<tr>
    <td><CopyableCode code="controlFamily" /></td>
    <td><code>object</code></td>
    <td>Output only. Regulatory family of the control. (id: ControlFamily)</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="customerResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how you can implement your responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. Description of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name of the control.</td>
</tr>
<tr>
    <td><CopyableCode code="family" /></td>
    <td><code>string</code></td>
    <td>Output only. Category that the control belongs to. (FAMILY_UNSPECIFIED, AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS, RA, SA, SC, SI, SR)</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityDescription" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of Google's responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="googleResponsibilityImplementation" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of how Google implements its responsibility for this control.</td>
</tr>
<tr>
    <td><CopyableCode code="responsibilityType" /></td>
    <td><code>string</code></td>
    <td>Output only. Who is responsible for implementing this control. Set to one of the following values: `GOOGLE`, `CUSTOMER`, or `SHARED`.</td>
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
    <td><a href="#folders_locations_standards_controls_list"><CopyableCode code="folders_locations_standards_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-standards_id"><code>standards_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the controls that you must implement to become compliant to a regulatory standard.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-standards_id"><code>standards_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the controls that you must implement to become compliant to a regulatory standard.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_standards_controls_list"><CopyableCode code="organizations_locations_standards_controls_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-standards_id"><code>standards_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the controls that you must implement to become compliant to a regulatory standard.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-standards_id">
    <td><CopyableCode code="standards_id" /></td>
    <td><code>string</code></td>
    <td> (wire: standardsId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_locations_standards_controls_list"
    values={[
        { label: 'folders_locations_standards_controls_list', value: 'folders_locations_standards_controls_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_standards_controls_list', value: 'organizations_locations_standards_controls_list' }
    ]}
>
<TabItem value="folders_locations_standards_controls_list">

Lists the controls that you must implement to become compliant to a regulatory standard.

```sql
SELECT
id,
controlFamily,
customerResponsibilityDescription,
customerResponsibilityImplementation,
description,
displayName,
family,
googleResponsibilityDescription,
googleResponsibilityImplementation,
responsibilityType
FROM google.auditmanager.controls
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND standards_id = '{{ standards_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists the controls that you must implement to become compliant to a regulatory standard.

```sql
SELECT
id,
controlFamily,
customerResponsibilityDescription,
customerResponsibilityImplementation,
description,
displayName,
family,
googleResponsibilityDescription,
googleResponsibilityImplementation,
responsibilityType
FROM google.auditmanager.controls
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND standards_id = '{{ standards_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_standards_controls_list">

Lists the controls that you must implement to become compliant to a regulatory standard.

```sql
SELECT
id,
controlFamily,
customerResponsibilityDescription,
customerResponsibilityImplementation,
description,
displayName,
family,
googleResponsibilityDescription,
googleResponsibilityImplementation,
responsibilityType
FROM google.auditmanager.controls
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND standards_id = '{{ standards_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
