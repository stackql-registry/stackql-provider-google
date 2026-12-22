--- 
title: catalog_items
hide_title: false
hide_table_of_contents: false
keywords:
  - catalog_items
  - recommendationengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the catalog_items resource in the google recommendationengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>catalog_items</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="catalog_items" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.recommendationengine.catalog_items" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_catalogs_catalog_items_get"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_get', value: 'projects_locations_catalogs_catalog_items_get' },
        { label: 'projects_locations_catalogs_catalog_items_list', value: 'projects_locations_catalogs_catalog_items_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_get">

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
    <td>Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.</td>
</tr>
<tr>
    <td><CopyableCode code="categoryHierarchies" /></td>
    <td><code>array</code></td>
    <td>Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -&gt; "Shoes"] and ["Sports & Fitness" -&gt; "Athletic Clothing" -&gt; "Shoes"], it could be represented as: "categoryHierarchies": [ &#123; "categories": ["Shoes & Accessories", "Shoes"]&#125;, &#123; "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] &#125; ]</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.</td>
</tr>
<tr>
    <td><CopyableCode code="itemAttributes" /></td>
    <td><code>object</code></td>
    <td>Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here. (id: GoogleCloudRecommendationengineV1beta1FeatureMap)</td>
</tr>
<tr>
    <td><CopyableCode code="itemGroupId" /></td>
    <td><code>string</code></td>
    <td>Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](https://cloud.google.com/recommendations-ai/docs/catalog#item-group-id).</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.</td>
</tr>
<tr>
    <td><CopyableCode code="productMetadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Metadata specific to retail products. (id: GoogleCloudRecommendationengineV1beta1ProductCatalogItem)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_catalogs_catalog_items_list">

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
    <td>Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.</td>
</tr>
<tr>
    <td><CopyableCode code="categoryHierarchies" /></td>
    <td><code>array</code></td>
    <td>Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -&gt; "Shoes"] and ["Sports & Fitness" -&gt; "Athletic Clothing" -&gt; "Shoes"], it could be represented as: "categoryHierarchies": [ &#123; "categories": ["Shoes & Accessories", "Shoes"]&#125;, &#123; "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] &#125; ]</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.</td>
</tr>
<tr>
    <td><CopyableCode code="itemAttributes" /></td>
    <td><code>object</code></td>
    <td>Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here. (id: GoogleCloudRecommendationengineV1beta1FeatureMap)</td>
</tr>
<tr>
    <td><CopyableCode code="itemGroupId" /></td>
    <td><code>string</code></td>
    <td>Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](https://cloud.google.com/recommendations-ai/docs/catalog#item-group-id).</td>
</tr>
<tr>
    <td><CopyableCode code="languageCode" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.</td>
</tr>
<tr>
    <td><CopyableCode code="productMetadata" /></td>
    <td><code>object</code></td>
    <td>Optional. Metadata specific to retail products. (id: GoogleCloudRecommendationengineV1beta1ProductCatalogItem)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.</td>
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
    <td><a href="#projects_locations_catalogs_catalog_items_get"><CopyableCode code="projects_locations_catalogs_catalog_items_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-catalog_items_id"><code>catalog_items_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a specific catalog item.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_catalog_items_list"><CopyableCode code="projects_locations_catalogs_catalog_items_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Gets a list of catalog items.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_catalog_items_create"><CopyableCode code="projects_locations_catalogs_catalog_items_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a catalog item.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_catalog_items_patch"><CopyableCode code="projects_locations_catalogs_catalog_items_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-catalog_items_id"><code>catalog_items_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a catalog item. Partial updating is supported. Non-existing items will be created.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_catalog_items_delete"><CopyableCode code="projects_locations_catalogs_catalog_items_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-catalog_items_id"><code>catalog_items_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a catalog item.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_catalog_items_import"><CopyableCode code="projects_locations_catalogs_catalog_items_import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-catalogsId"><code>catalogsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Bulk import of multiple catalog items. Request processing may be synchronous. No partial updating supported. Non-existing items will be created. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully updated.</td>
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
<tr id="parameter-catalog_items_id">
    <td><CopyableCode code="catalog_items_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogItemsId)</td>
</tr>
<tr id="parameter-catalogsId">
    <td><CopyableCode code="catalogsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-catalogs_id">
    <td><CopyableCode code="catalogs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: catalogsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="projects_locations_catalogs_catalog_items_get"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_get', value: 'projects_locations_catalogs_catalog_items_get' },
        { label: 'projects_locations_catalogs_catalog_items_list', value: 'projects_locations_catalogs_catalog_items_list' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_get">

Gets a specific catalog item.

```sql
SELECT
id,
categoryHierarchies,
description,
itemAttributes,
itemGroupId,
languageCode,
productMetadata,
tags,
title
FROM google.recommendationengine.catalog_items
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND catalog_items_id = '{{ catalog_items_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_catalogs_catalog_items_list">

Gets a list of catalog items.

```sql
SELECT
id,
categoryHierarchies,
description,
itemAttributes,
itemGroupId,
languageCode,
productMetadata,
tags,
title
FROM google.recommendationengine.catalog_items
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
    defaultValue="projects_locations_catalogs_catalog_items_create"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_create', value: 'projects_locations_catalogs_catalog_items_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_create">

Creates a catalog item.

```sql
INSERT INTO google.recommendationengine.catalog_items (
data__categoryHierarchies,
data__description,
data__id,
data__itemAttributes,
data__itemGroupId,
data__languageCode,
data__productMetadata,
data__tags,
data__title,
locations_id,
catalogs_id,
projectsId
)
SELECT 
'{{ categoryHierarchies }}',
'{{ description }}',
'{{ id }}',
'{{ itemAttributes }}',
'{{ itemGroupId }}',
'{{ languageCode }}',
'{{ productMetadata }}',
'{{ tags }}',
'{{ title }}',
'{{ locations_id }}',
'{{ catalogs_id }}',
'{{ projectsId }}'
RETURNING
id,
categoryHierarchies,
description,
itemAttributes,
itemGroupId,
languageCode,
productMetadata,
tags,
title
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: catalog_items
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the catalog_items resource.
    - name: catalogs_id
      value: "{{ catalogs_id }}"
      description: Required parameter for the catalog_items resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the catalog_items resource.
    - name: categoryHierarchies
      description: |
        Required. Catalog item categories. This field is repeated for supporting one catalog item belonging to several parallel category hierarchies. For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categoryHierarchies": [ { "categories": ["Shoes & Accessories", "Shoes"]}, { "categories": ["Sports & Fitness", "Athletic Clothing", "Shoes"] } ]
      value:
        - categories: "{{ categories }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Catalog item description. UTF-8 encoded string with a length limit of 5 KiB.
    - name: id
      value: "{{ id }}"
      description: |
        Required. Catalog item identifier. UTF-8 encoded string with a length limit of 128 bytes. This id must be unique among all catalog items within the same catalog. It should also be used when logging user events in order for the user events to be joined with the Catalog.
    - name: itemAttributes
      description: |
        Optional. Highly encouraged. Extra catalog item attributes to be included in the recommendation model. For example, for retail products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the item attributes here.
      value:
        categoricalFeatures: "{{ categoricalFeatures }}"
        numericalFeatures: "{{ numericalFeatures }}"
    - name: itemGroupId
      value: "{{ itemGroupId }}"
      description: |
        Optional. Variant group identifier for prediction results. UTF-8 encoded string with a length limit of 128 bytes. This field must be enabled before it can be used. [Learn more](https://cloud.google.com/recommendations-ai/docs/catalog#item-group-id).
    - name: languageCode
      value: "{{ languageCode }}"
      description: |
        Optional. Deprecated. The model automatically detects the text language. Your catalog can include text in different languages, but duplicating catalog items to provide text in multiple languages can result in degraded model performance.
    - name: productMetadata
      description: |
        Optional. Metadata specific to retail products.
      value:
        availableQuantity: "{{ availableQuantity }}"
        canonicalProductUri: "{{ canonicalProductUri }}"
        costs: "{{ costs }}"
        currencyCode: "{{ currencyCode }}"
        exactPrice:
          displayPrice: {{ displayPrice }}
          originalPrice: {{ originalPrice }}
        images:
          - height: {{ height }}
            uri: "{{ uri }}"
            width: {{ width }}
        priceRange:
          max: {{ max }}
          min: {{ min }}
        stockState: "{{ stockState }}"
    - name: tags
      value:
        - "{{ tags }}"
      description: |
        Optional. Filtering tags associated with the catalog item. Each tag should be a UTF-8 encoded string with a length limit of 1 KiB. This tag can be used for filtering recommendation results by passing the tag as part of the predict request filter.
    - name: title
      value: "{{ title }}"
      description: |
        Required. Catalog item title. UTF-8 encoded string with a length limit of 1 KiB.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_catalogs_catalog_items_patch"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_patch', value: 'projects_locations_catalogs_catalog_items_patch' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_patch">

Updates a catalog item. Partial updating is supported. Non-existing items will be created.

```sql
UPDATE google.recommendationengine.catalog_items
SET 
data__categoryHierarchies = '{{ categoryHierarchies }}',
data__description = '{{ description }}',
data__id = '{{ id }}',
data__itemAttributes = '{{ itemAttributes }}',
data__itemGroupId = '{{ itemGroupId }}',
data__languageCode = '{{ languageCode }}',
data__productMetadata = '{{ productMetadata }}',
data__tags = '{{ tags }}',
data__title = '{{ title }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND catalog_items_id = '{{ catalog_items_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
id,
categoryHierarchies,
description,
itemAttributes,
itemGroupId,
languageCode,
productMetadata,
tags,
title;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_catalogs_catalog_items_delete"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_delete', value: 'projects_locations_catalogs_catalog_items_delete' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_delete">

Deletes a catalog item.

```sql
DELETE FROM google.recommendationengine.catalog_items
WHERE locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND catalog_items_id = '{{ catalog_items_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_catalogs_catalog_items_import"
    values={[
        { label: 'projects_locations_catalogs_catalog_items_import', value: 'projects_locations_catalogs_catalog_items_import' }
    ]}
>
<TabItem value="projects_locations_catalogs_catalog_items_import">

Bulk import of multiple catalog items. Request processing may be synchronous. No partial updating supported. Non-existing items will be created. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully updated.

```sql
EXEC google.recommendationengine.catalog_items.projects_locations_catalogs_catalog_items_import 
@locationsId='{{ locationsId }}' --required, 
@catalogsId='{{ catalogsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"errorsConfig": "{{ errorsConfig }}", 
"inputConfig": "{{ inputConfig }}", 
"requestId": "{{ requestId }}", 
"updateMask": "{{ updateMask }}"
}'
;
```
</TabItem>
</Tabs>
