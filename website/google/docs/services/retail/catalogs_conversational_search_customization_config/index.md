--- 
title: catalogs_conversational_search_customization_config
hide_title: false
hide_table_of_contents: false
keywords:
  - catalogs_conversational_search_customization_config
  - retail
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the catalogs_conversational_search_customization_config resource in the google retail service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>catalogs_conversational_search_customization_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="catalogs_conversational_search_customization_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.retail.catalogs_conversational_search_customization_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_catalogs_get_conversational_search_customization_config"
    values={[
        { label: 'projects_locations_catalogs_get_conversational_search_customization_config', value: 'projects_locations_catalogs_get_conversational_search_customization_config' }
    ]}
>
<TabItem value="projects_locations_catalogs_get_conversational_search_customization_config">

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
    <td><CopyableCode code="catalog" /></td>
    <td><code>string</code></td>
    <td>Required. Resource name of the catalog. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/catalogs/&#123;catalog&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="intentClassificationConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configs for intent classification. (id: GoogleCloudRetailV2IntentClassificationConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="retailerDisplayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The retailer's display name that could be used in our LLM answers. Example - "Google"</td>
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
    <td><a href="#projects_locations_catalogs_get_conversational_search_customization_config"><CopyableCode code="projects_locations_catalogs_get_conversational_search_customization_config" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the conversational search customization config for a given catalog.</td>
</tr>
<tr>
    <td><a href="#projects_locations_catalogs_update_conversational_search_customization_config"><CopyableCode code="projects_locations_catalogs_update_conversational_search_customization_config" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-catalogs_id"><code>catalogs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the conversational search customization config for a given catalog.</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_catalogs_get_conversational_search_customization_config"
    values={[
        { label: 'projects_locations_catalogs_get_conversational_search_customization_config', value: 'projects_locations_catalogs_get_conversational_search_customization_config' }
    ]}
>
<TabItem value="projects_locations_catalogs_get_conversational_search_customization_config">

Returns the conversational search customization config for a given catalog.

```sql
SELECT
catalog,
intentClassificationConfig,
retailerDisplayName
FROM google.retail.catalogs_conversational_search_customization_config
WHERE locations_id = '{{ locations_id }}' -- required
AND catalogs_id = '{{ catalogs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_catalogs_update_conversational_search_customization_config"
    values={[
        { label: 'projects_locations_catalogs_update_conversational_search_customization_config', value: 'projects_locations_catalogs_update_conversational_search_customization_config' }
    ]}
>
<TabItem value="projects_locations_catalogs_update_conversational_search_customization_config">

Updates the conversational search customization config for a given catalog.

```sql
UPDATE google.retail.catalogs_conversational_search_customization_config
SET 
data__catalog = '{{ catalog }}',
data__intentClassificationConfig = '{{ intentClassificationConfig }}',
data__retailerDisplayName = '{{ retailerDisplayName }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND catalogs_id = '{{ catalogs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
catalog,
intentClassificationConfig,
retailerDisplayName;
```
</TabItem>
</Tabs>
