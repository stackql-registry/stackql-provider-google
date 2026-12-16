--- 
title: customers
hide_title: false
hide_table_of_contents: false
keywords:
  - customers
  - cloudcontrolspartner
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the customers resource in the google cloudcontrolspartner service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>customers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="customers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudcontrolspartner.customers" /></td></tr>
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
    <td>Identifier. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="customerOnboardingState" /></td>
    <td><code>object</code></td>
    <td>Output only. Container for customer onboarding steps (id: CustomerOnboardingState)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name for the customer</td>
</tr>
<tr>
    <td><CopyableCode code="isOnboarded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether a customer is fully onboarded</td>
</tr>
<tr>
    <td><CopyableCode code="organizationDomain" /></td>
    <td><code>string</code></td>
    <td>Output only. The customer organization domain, extracted from CRM Organization’s display_name field. e.g. "google.com"</td>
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
    <td>Identifier. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/customers/&#123;customer&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="customerOnboardingState" /></td>
    <td><code>object</code></td>
    <td>Output only. Container for customer onboarding steps (id: CustomerOnboardingState)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name for the customer</td>
</tr>
<tr>
    <td><CopyableCode code="isOnboarded" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether a customer is fully onboarded</td>
</tr>
<tr>
    <td><CopyableCode code="organizationDomain" /></td>
    <td><code>string</code></td>
    <td>Output only. The customer organization domain, extracted from CRM Organization’s display_name field. e.g. "google.com"</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Gets details of a single customer</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists customers of a partner identified by its Google Cloud organization ID</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-customer_id"><code>customer_id</code></a></td>
    <td>Creates a new customer.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update details of a single customer</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-customers_id"><code>customers_id</code></a></td>
    <td></td>
    <td>Delete details of a single customer</td>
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
<tr id="parameter-customer_id">
    <td><CopyableCode code="customer_id" /></td>
    <td><code>string</code></td>
    <td> (wire: customerId)</td>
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

Gets details of a single customer

```sql
SELECT
name,
customerOnboardingState,
displayName,
isOnboarded,
organizationDomain
FROM google.cloudcontrolspartner.customers
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND customers_id = '{{ customers_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists customers of a partner identified by its Google Cloud organization ID

```sql
SELECT
name,
customerOnboardingState,
displayName,
isOnboarded,
organizationDomain
FROM google.cloudcontrolspartner.customers
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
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

Creates a new customer.

```sql
INSERT INTO google.cloudcontrolspartner.customers (
data__displayName,
data__name,
organizations_id,
locations_id,
customer_id
)
SELECT 
'{{ displayName }}',
'{{ name }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ customer_id }}'
RETURNING
name,
customerOnboardingState,
displayName,
isOnboarded,
organizationDomain
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: customers
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the customers resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the customers resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Display name for the customer
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Format: \`organizations/{organization}/locations/{location}/customers/{customer}\`
    - name: customer_id
      value: "{{ customer_id }}"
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

Update details of a single customer

```sql
UPDATE google.cloudcontrolspartner.customers
SET 
data__displayName = '{{ displayName }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND customers_id = '{{ customers_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
customerOnboardingState,
displayName,
isOnboarded,
organizationDomain;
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

Delete details of a single customer

```sql
DELETE FROM google.cloudcontrolspartner.customers
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND customers_id = '{{ customers_id }}' --required
;
```
</TabItem>
</Tabs>
