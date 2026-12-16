--- 
title: printers
hide_title: false
hide_table_of_contents: false
keywords:
  - printers
  - directory
  - googleadmin
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the printers resource in the googleadmin directory service using SQL"
custom_edit_url: null
image: /img/stackql-googleadmin-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>printers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="printers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="googleadmin.directory.printers" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Id of the printer. (During printer creation leave empty)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the Printer object, in the format customers/&#123;customer-id&#125;/printers/&#123;printer-id&#125; (During printer creation leave empty)</td>
</tr>
<tr>
    <td><CopyableCode code="auxiliaryMessages" /></td>
    <td><code>array</code></td>
    <td>Output only. Auxiliary messages about issues with the printer configuration if any.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when printer was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Editable. Description of printer.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Editable. Name of printer.</td>
</tr>
<tr>
    <td><CopyableCode code="makeAndModel" /></td>
    <td><code>string</code></td>
    <td>Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitId" /></td>
    <td><code>string</code></td>
    <td>Organization Unit that owns this printer (Only can be set during Printer creation)</td>
</tr>
<tr>
    <td><CopyableCode code="uri" /></td>
    <td><code>string</code></td>
    <td>Editable. Printer URI.</td>
</tr>
<tr>
    <td><CopyableCode code="useDriverlessConfig" /></td>
    <td><code>boolean</code></td>
    <td>Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored</td>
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
    <td>Id of the printer. (During printer creation leave empty)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the Printer object, in the format customers/&#123;customer-id&#125;/printers/&#123;printer-id&#125; (During printer creation leave empty)</td>
</tr>
<tr>
    <td><CopyableCode code="auxiliaryMessages" /></td>
    <td><code>array</code></td>
    <td>Output only. Auxiliary messages about issues with the printer configuration if any.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when printer was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Editable. Description of printer.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Editable. Name of printer.</td>
</tr>
<tr>
    <td><CopyableCode code="makeAndModel" /></td>
    <td><code>string</code></td>
    <td>Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.</td>
</tr>
<tr>
    <td><CopyableCode code="orgUnitId" /></td>
    <td><code>string</code></td>
    <td>Organization Unit that owns this printer (Only can be set during Printer creation)</td>
</tr>
<tr>
    <td><CopyableCode code="uri" /></td>
    <td><code>string</code></td>
    <td>Editable. Printer URI.</td>
</tr>
<tr>
    <td><CopyableCode code="useDriverlessConfig" /></td>
    <td><code>boolean</code></td>
    <td>Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored</td>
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
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-printers_id"><code>printers_id</code></a></td>
    <td></td>
    <td>Returns a `Printer` resource (printer's config).</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-org_unit_id"><code>org_unit_id</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List printers configs.</td>
</tr>
<tr>
    <td><a href="#batch_create_printers"><CopyableCode code="batch_create_printers" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates printers under given Organization Unit.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Creates a printer under given Organization Unit.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-printers_id"><code>printers_id</code></a></td>
    <td><a href="#parameter-clear_mask"><code>clear_mask</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a `Printer` resource.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a>, <a href="#parameter-printers_id"><code>printers_id</code></a></td>
    <td></td>
    <td>Deletes a `Printer`.</td>
</tr>
<tr>
    <td><a href="#batch_delete_printers"><CopyableCode code="batch_delete_printers" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Deletes printers in batch.</td>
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
<tr id="parameter-customers_id">
    <td><CopyableCode code="customers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customersId)</td>
</tr>
<tr id="parameter-printers_id">
    <td><CopyableCode code="printers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: printersId)</td>
</tr>
<tr id="parameter-clear_mask">
    <td><CopyableCode code="clear_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: clearMask)</td>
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
<tr id="parameter-org_unit_id">
    <td><CopyableCode code="org_unit_id" /></td>
    <td><code>string</code></td>
    <td> (wire: orgUnitId)</td>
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

Returns a `Printer` resource (printer's config).

```sql
SELECT
id,
name,
auxiliaryMessages,
createTime,
description,
displayName,
makeAndModel,
orgUnitId,
uri,
useDriverlessConfig
FROM googleadmin.directory.printers
WHERE customers_id = '{{ customers_id }}' -- required
AND printers_id = '{{ printers_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

List printers configs.

```sql
SELECT
id,
name,
auxiliaryMessages,
createTime,
description,
displayName,
makeAndModel,
orgUnitId,
uri,
useDriverlessConfig
FROM googleadmin.directory.printers
WHERE customers_id = '{{ customers_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND org_unit_id = '{{ org_unit_id }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="batch_create_printers"
    values={[
        { label: 'batch_create_printers', value: 'batch_create_printers' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="batch_create_printers">

Creates printers under given Organization Unit.

```sql
INSERT INTO googleadmin.directory.printers (
data__requests,
customers_id
)
SELECT 
'{{ requests }}',
'{{ customers_id }}'
RETURNING
failures,
printers
;
```
</TabItem>
<TabItem value="create">

Creates a printer under given Organization Unit.

```sql
INSERT INTO googleadmin.directory.printers (
data__description,
data__displayName,
data__id,
data__makeAndModel,
data__name,
data__orgUnitId,
data__uri,
data__useDriverlessConfig,
customers_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ id }}',
'{{ makeAndModel }}',
'{{ name }}',
'{{ orgUnitId }}',
'{{ uri }}',
{{ useDriverlessConfig }},
'{{ customers_id }}'
RETURNING
id,
name,
auxiliaryMessages,
createTime,
description,
displayName,
makeAndModel,
orgUnitId,
uri,
useDriverlessConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: printers
  props:
    - name: customers_id
      value: "{{ customers_id }}"
      description: Required parameter for the printers resource.
    - name: requests
      description: |
        A list of Printers to be created. Max 50 at a time.
      value:
        - parent: "{{ parent }}"
          printer:
            auxiliaryMessages:
              - auxiliaryMessage: "{{ auxiliaryMessage }}"
                fieldMask: "{{ fieldMask }}"
                severity: "{{ severity }}"
            createTime: "{{ createTime }}"
            description: "{{ description }}"
            displayName: "{{ displayName }}"
            id: "{{ id }}"
            makeAndModel: "{{ makeAndModel }}"
            name: "{{ name }}"
            orgUnitId: "{{ orgUnitId }}"
            uri: "{{ uri }}"
            useDriverlessConfig: {{ useDriverlessConfig }}
    - name: description
      value: "{{ description }}"
      description: |
        Editable. Description of printer.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Editable. Name of printer.
    - name: id
      value: "{{ id }}"
      description: |
        Id of the printer. (During printer creation leave empty)
    - name: makeAndModel
      value: "{{ makeAndModel }}"
      description: |
        Editable. Make and model of printer. e.g. Lexmark MS610de Value must be in format as seen in ListPrinterModels response.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the Printer object, in the format customers/{customer-id}/printers/{printer-id} (During printer creation leave empty)
    - name: orgUnitId
      value: "{{ orgUnitId }}"
      description: |
        Organization Unit that owns this printer (Only can be set during Printer creation)
    - name: uri
      value: "{{ uri }}"
      description: |
        Editable. Printer URI.
    - name: useDriverlessConfig
      value: {{ useDriverlessConfig }}
      description: |
        Editable. flag to use driverless configuration or not. If it's set to be true, make_and_model can be ignored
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

Updates a `Printer` resource.

```sql
UPDATE googleadmin.directory.printers
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__id = '{{ id }}',
data__makeAndModel = '{{ makeAndModel }}',
data__name = '{{ name }}',
data__orgUnitId = '{{ orgUnitId }}',
data__uri = '{{ uri }}',
data__useDriverlessConfig = {{ useDriverlessConfig }}
WHERE 
customers_id = '{{ customers_id }}' --required
AND printers_id = '{{ printers_id }}' --required
AND clear_mask = '{{ clear_mask}}'
AND update_mask = '{{ update_mask}}'
RETURNING
id,
name,
auxiliaryMessages,
createTime,
description,
displayName,
makeAndModel,
orgUnitId,
uri,
useDriverlessConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'batch_delete_printers', value: 'batch_delete_printers' }
    ]}
>
<TabItem value="delete">

Deletes a `Printer`.

```sql
DELETE FROM googleadmin.directory.printers
WHERE customers_id = '{{ customers_id }}' --required
AND printers_id = '{{ printers_id }}' --required
;
```
</TabItem>
<TabItem value="batch_delete_printers">

Deletes printers in batch.

```sql
DELETE FROM googleadmin.directory.printers
WHERE customers_id = '{{ customers_id }}' --required
;
```
</TabItem>
</Tabs>
