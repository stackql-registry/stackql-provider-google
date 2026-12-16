--- 
title: buildings
hide_title: false
hide_table_of_contents: false
keywords:
  - buildings
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the buildings resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>buildings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="buildings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.buildings" /></td></tr>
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
    <td><CopyableCode code="address" /></td>
    <td><code>object</code></td>
    <td>The postal address of the building. See [`PostalAddress`](https://developers.google.com/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required. (id: BuildingAddress)</td>
</tr>
<tr>
    <td><CopyableCode code="buildingId" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the building. The maximum length is 100 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="buildingName" /></td>
    <td><code>string</code></td>
    <td>The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="coordinates" /></td>
    <td><code>object</code></td>
    <td>The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees. (id: BuildingCoordinates)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A brief description of the building. For example, "Chelsea Market".</td>
</tr>
<tr>
    <td><CopyableCode code="etags" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="floorNames" /></td>
    <td><code>array</code></td>
    <td>The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Kind of resource this is. (default: admin#directory#resources#buildings#Building)</td>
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
    <td><CopyableCode code="address" /></td>
    <td><code>object</code></td>
    <td>The postal address of the building. See [`PostalAddress`](https://developers.google.com/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required. (id: BuildingAddress)</td>
</tr>
<tr>
    <td><CopyableCode code="buildingId" /></td>
    <td><code>string</code></td>
    <td>Unique identifier for the building. The maximum length is 100 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="buildingName" /></td>
    <td><code>string</code></td>
    <td>The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="coordinates" /></td>
    <td><code>object</code></td>
    <td>The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees. (id: BuildingCoordinates)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A brief description of the building. For example, "Chelsea Market".</td>
</tr>
<tr>
    <td><CopyableCode code="etags" /></td>
    <td><code>string</code></td>
    <td>ETag of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="floorNames" /></td>
    <td><code>array</code></td>
    <td>The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Kind of resource this is. (default: admin#directory#resources#buildings#Building)</td>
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
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-building_id"><code>building_id</code></a></td>
    <td></td>
    <td>Retrieves a building.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Retrieves a list of buildings for an account.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a></td>
    <td><a href="#parameter-coordinates_source"><code>coordinates_source</code></a></td>
    <td>Inserts a building.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-building_id"><code>building_id</code></a></td>
    <td><a href="#parameter-coordinates_source"><code>coordinates_source</code></a></td>
    <td>Patches a building.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-building_id"><code>building_id</code></a></td>
    <td><a href="#parameter-coordinates_source"><code>coordinates_source</code></a></td>
    <td>Updates a building.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customer"><code>customer</code></a>, <a href="#parameter-building_id"><code>building_id</code></a></td>
    <td></td>
    <td>Deletes a building.</td>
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
<tr id="parameter-building_id">
    <td><CopyableCode code="building_id" /></td>
    <td><code>string</code></td>
    <td> (wire: buildingId)</td>
</tr>
<tr id="parameter-customer">
    <td><CopyableCode code="customer" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-coordinates_source">
    <td><CopyableCode code="coordinates_source" /></td>
    <td><code>string</code></td>
    <td> (wire: coordinatesSource)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Retrieves a building.

```sql
SELECT
address,
buildingId,
buildingName,
coordinates,
description,
etags,
floorNames,
kind
FROM googleadmin.directory.buildings
WHERE customer = '{{ customer }}' -- required
AND building_id = '{{ building_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of buildings for an account.

```sql
SELECT
address,
buildingId,
buildingName,
coordinates,
description,
etags,
floorNames,
kind
FROM googleadmin.directory.buildings
WHERE customer = '{{ customer }}' -- required
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Inserts a building.

```sql
INSERT INTO googleadmin.directory.buildings (
data__address,
data__buildingId,
data__buildingName,
data__coordinates,
data__description,
data__etags,
data__floorNames,
data__kind,
customer,
coordinates_source
)
SELECT 
'{{ address }}',
'{{ buildingId }}',
'{{ buildingName }}',
'{{ coordinates }}',
'{{ description }}',
'{{ etags }}',
'{{ floorNames }}',
'{{ kind }}',
'{{ customer }}',
'{{ coordinates_source }}'
RETURNING
address,
buildingId,
buildingName,
coordinates,
description,
etags,
floorNames,
kind
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: buildings
  props:
    - name: customer
      value: "{{ customer }}"
      description: Required parameter for the buildings resource.
    - name: address
      description: |
        The postal address of the building. See [\`PostalAddress\`](/my-business/reference/rest/v4/PostalAddress) for details. Note that only a single address line and region code are required.
      value:
        addressLines:
          - "{{ addressLines }}"
        administrativeArea: "{{ administrativeArea }}"
        languageCode: "{{ languageCode }}"
        locality: "{{ locality }}"
        postalCode: "{{ postalCode }}"
        regionCode: "{{ regionCode }}"
        sublocality: "{{ sublocality }}"
    - name: buildingId
      value: "{{ buildingId }}"
      description: |
        Unique identifier for the building. The maximum length is 100 characters.
    - name: buildingName
      value: "{{ buildingName }}"
      description: |
        The building name as seen by users in Calendar. Must be unique for the customer. For example, "NYC-CHEL". The maximum length is 100 characters.
    - name: coordinates
      description: |
        The geographic coordinates of the center of the building, expressed as latitude and longitude in decimal degrees.
      value:
        latitude: {{ latitude }}
        longitude: {{ longitude }}
    - name: description
      value: "{{ description }}"
      description: |
        A brief description of the building. For example, "Chelsea Market".
    - name: etags
      value: "{{ etags }}"
      description: |
        ETag of the resource.
    - name: floorNames
      value:
        - "{{ floorNames }}"
      description: |
        The display names for all floors in this building. The floors are expected to be sorted in ascending order, from lowest floor to highest floor. For example, ["B2", "B1", "L", "1", "2", "2M", "3", "PH"] Must contain at least one entry.
    - name: kind
      value: "{{ kind }}"
      description: |
        Kind of resource this is.
      default: admin#directory#resources#buildings#Building
    - name: coordinates_source
      value: "{{ coordinates_source }}"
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

Patches a building.

```sql
UPDATE googleadmin.directory.buildings
SET 
data__address = '{{ address }}',
data__buildingId = '{{ buildingId }}',
data__buildingName = '{{ buildingName }}',
data__coordinates = '{{ coordinates }}',
data__description = '{{ description }}',
data__etags = '{{ etags }}',
data__floorNames = '{{ floorNames }}',
data__kind = '{{ kind }}'
WHERE 
customer = '{{ customer }}' --required
AND building_id = '{{ building_id }}' --required
AND coordinates_source = '{{ coordinates_source}}'
RETURNING
address,
buildingId,
buildingName,
coordinates,
description,
etags,
floorNames,
kind;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates a building.

```sql
REPLACE googleadmin.directory.buildings
SET 
data__address = '{{ address }}',
data__buildingId = '{{ buildingId }}',
data__buildingName = '{{ buildingName }}',
data__coordinates = '{{ coordinates }}',
data__description = '{{ description }}',
data__etags = '{{ etags }}',
data__floorNames = '{{ floorNames }}',
data__kind = '{{ kind }}'
WHERE 
customer = '{{ customer }}' --required
AND building_id = '{{ building_id }}' --required
AND coordinates_source = '{{ coordinates_source}}'
RETURNING
address,
buildingId,
buildingName,
coordinates,
description,
etags,
floorNames,
kind;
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

Deletes a building.

```sql
DELETE FROM googleadmin.directory.buildings
WHERE customer = '{{ customer }}' --required
AND building_id = '{{ building_id }}' --required
;
```
</TabItem>
</Tabs>
