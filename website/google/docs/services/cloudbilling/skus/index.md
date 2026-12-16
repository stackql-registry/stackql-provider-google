--- 
title: skus
hide_title: false
hide_table_of_contents: false
keywords:
  - skus
  - cloudbilling
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the skus resource in the google cloudbilling service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>skus</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="skus" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudbilling.skus" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>The resource name for the SKU. Example: "services/6F81-5844-456A/skus/D041-B8A1-6E0B"</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>object</code></td>
    <td>The category hierarchy of this SKU, purely for organizational purpose. (id: Category)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A human readable description of the SKU, has a maximum length of 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="geoTaxonomy" /></td>
    <td><code>object</code></td>
    <td>The geographic taxonomy for this sku. (id: GeoTaxonomy)</td>
</tr>
<tr>
    <td><CopyableCode code="pricingInfo" /></td>
    <td><code>array</code></td>
    <td>A timeline of pricing info for this SKU in chronological order.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceProviderName" /></td>
    <td><code>string</code></td>
    <td>Identifies the service provider. This is 'Google' for first party services in Google Cloud Platform.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceRegions" /></td>
    <td><code>array</code></td>
    <td>List of service regions this SKU is offered at. Example: "asia-east1" Service regions can be found at https://cloud.google.com/about/locations/</td>
</tr>
<tr>
    <td><CopyableCode code="skuId" /></td>
    <td><code>string</code></td>
    <td>The identifier for the SKU. Example: "D041-B8A1-6E0B"</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-services_id"><code>services_id</code></a></td>
    <td><a href="#parameter-currency_code"><code>currency_code</code></a>, <a href="#parameter-end_time"><code>end_time</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-start_time"><code>start_time</code></a></td>
    <td>Lists all publicly available SKUs for a given cloud service.</td>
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
<tr id="parameter-services_id">
    <td><CopyableCode code="services_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicesId)</td>
</tr>
<tr id="parameter-currency_code">
    <td><CopyableCode code="currency_code" /></td>
    <td><code>string</code></td>
    <td> (wire: currencyCode)</td>
</tr>
<tr id="parameter-end_time">
    <td><CopyableCode code="end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: endTime)</td>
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
<tr id="parameter-start_time">
    <td><CopyableCode code="start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: startTime)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Lists all publicly available SKUs for a given cloud service.

```sql
SELECT
name,
category,
description,
geoTaxonomy,
pricingInfo,
serviceProviderName,
serviceRegions,
skuId
FROM google.cloudbilling.skus
WHERE services_id = '{{ services_id }}' -- required
AND currency_code = '{{ currency_code }}'
AND end_time = '{{ end_time }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND start_time = '{{ start_time }}'
;
```
</TabItem>
</Tabs>
