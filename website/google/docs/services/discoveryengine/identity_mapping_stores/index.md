--- 
title: identity_mapping_stores
hide_title: false
hide_table_of_contents: false
keywords:
  - identity_mapping_stores
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the identity_mapping_stores resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>identity_mapping_stores</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="identity_mapping_stores" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.identity_mapping_stores" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_identity_mapping_stores_get"
    values={[
        { label: 'projects_locations_identity_mapping_stores_get', value: 'projects_locations_identity_mapping_stores_get' },
        { label: 'projects_locations_identity_mapping_stores_list', value: 'projects_locations_identity_mapping_stores_list' }
    ]}
>
<TabItem value="projects_locations_identity_mapping_stores_get">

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
    <td>Immutable. The full resource name of the identity mapping store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the Identity Mapping Store. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this Identity Mapping Store at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the Identity Mapping Store will be protected by the KMS key, as indicated in the cmek_config field.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_identity_mapping_stores_list">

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
    <td>Immutable. The full resource name of the identity mapping store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the Identity Mapping Store. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this Identity Mapping Store at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the Identity Mapping Store will be protected by the KMS key, as indicated in the cmek_config field.</td>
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
    <td><a href="#projects_locations_identity_mapping_stores_get"><CopyableCode code="projects_locations_identity_mapping_stores_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-identity_mapping_stores_id"><code>identity_mapping_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the Identity Mapping Store.</td>
</tr>
<tr>
    <td><a href="#projects_locations_identity_mapping_stores_list"><CopyableCode code="projects_locations_identity_mapping_stores_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all Identity Mapping Stores.</td>
</tr>
<tr>
    <td><a href="#projects_locations_identity_mapping_stores_create"><CopyableCode code="projects_locations_identity_mapping_stores_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cmek_config_name"><code>cmek_config_name</code></a>, <a href="#parameter-disable_cmek"><code>disable_cmek</code></a>, <a href="#parameter-identity_mapping_store_id"><code>identity_mapping_store_id</code></a></td>
    <td>Creates a new Identity Mapping Store.</td>
</tr>
<tr>
    <td><a href="#projects_locations_identity_mapping_stores_delete"><CopyableCode code="projects_locations_identity_mapping_stores_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-identity_mapping_stores_id"><code>identity_mapping_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the Identity Mapping Store.</td>
</tr>
<tr>
    <td><a href="#projects_locations_identity_mapping_stores_import_identity_mappings"><CopyableCode code="projects_locations_identity_mapping_stores_import_identity_mappings" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-identityMappingStoresId"><code>identityMappingStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports a list of Identity Mapping Entries to an Identity Mapping Store.</td>
</tr>
<tr>
    <td><a href="#projects_locations_identity_mapping_stores_purge_identity_mappings"><CopyableCode code="projects_locations_identity_mapping_stores_purge_identity_mappings" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-identityMappingStoresId"><code>identityMappingStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Purges specified or all Identity Mapping Entries from an Identity Mapping Store.</td>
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
<tr id="parameter-identityMappingStoresId">
    <td><CopyableCode code="identityMappingStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-identity_mapping_stores_id">
    <td><CopyableCode code="identity_mapping_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: identityMappingStoresId)</td>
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
<tr id="parameter-cmek_config_name">
    <td><CopyableCode code="cmek_config_name" /></td>
    <td><code>string</code></td>
    <td> (wire: cmekConfigName)</td>
</tr>
<tr id="parameter-disable_cmek">
    <td><CopyableCode code="disable_cmek" /></td>
    <td><code>boolean</code></td>
    <td> (wire: disableCmek)</td>
</tr>
<tr id="parameter-identity_mapping_store_id">
    <td><CopyableCode code="identity_mapping_store_id" /></td>
    <td><code>string</code></td>
    <td> (wire: identityMappingStoreId)</td>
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
    defaultValue="projects_locations_identity_mapping_stores_get"
    values={[
        { label: 'projects_locations_identity_mapping_stores_get', value: 'projects_locations_identity_mapping_stores_get' },
        { label: 'projects_locations_identity_mapping_stores_list', value: 'projects_locations_identity_mapping_stores_list' }
    ]}
>
<TabItem value="projects_locations_identity_mapping_stores_get">

Gets the Identity Mapping Store.

```sql
SELECT
name,
cmekConfig,
kmsKeyName
FROM google.discoveryengine.identity_mapping_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND identity_mapping_stores_id = '{{ identity_mapping_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_identity_mapping_stores_list">

Lists all Identity Mapping Stores.

```sql
SELECT
name,
cmekConfig,
kmsKeyName
FROM google.discoveryengine.identity_mapping_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_identity_mapping_stores_create"
    values={[
        { label: 'projects_locations_identity_mapping_stores_create', value: 'projects_locations_identity_mapping_stores_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_identity_mapping_stores_create">

Creates a new Identity Mapping Store.

```sql
INSERT INTO google.discoveryengine.identity_mapping_stores (
data__kmsKeyName,
data__name,
locations_id,
projectsId,
cmek_config_name,
disable_cmek,
identity_mapping_store_id
)
SELECT 
'{{ kmsKeyName }}',
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cmek_config_name }}',
'{{ disable_cmek }}',
'{{ identity_mapping_store_id }}'
RETURNING
name,
cmekConfig,
kmsKeyName
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: identity_mapping_stores
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the identity_mapping_stores resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the identity_mapping_stores resource.
    - name: kmsKeyName
      value: "{{ kmsKeyName }}"
      description: |
        Input only. The KMS key to be used to protect this Identity Mapping Store at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the Identity Mapping Store will be protected by the KMS key, as indicated in the cmek_config field.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. The full resource name of the identity mapping store. Format: \`projects/{project}/locations/{location}/identityMappingStores/{identity_mapping_store}\`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.
    - name: cmek_config_name
      value: "{{ cmek_config_name }}"
    - name: disable_cmek
      value: {{ disable_cmek }}
    - name: identity_mapping_store_id
      value: "{{ identity_mapping_store_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_identity_mapping_stores_delete"
    values={[
        { label: 'projects_locations_identity_mapping_stores_delete', value: 'projects_locations_identity_mapping_stores_delete' }
    ]}
>
<TabItem value="projects_locations_identity_mapping_stores_delete">

Deletes the Identity Mapping Store.

```sql
DELETE FROM google.discoveryengine.identity_mapping_stores
WHERE locations_id = '{{ locations_id }}' --required
AND identity_mapping_stores_id = '{{ identity_mapping_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_identity_mapping_stores_import_identity_mappings"
    values={[
        { label: 'projects_locations_identity_mapping_stores_import_identity_mappings', value: 'projects_locations_identity_mapping_stores_import_identity_mappings' },
        { label: 'projects_locations_identity_mapping_stores_purge_identity_mappings', value: 'projects_locations_identity_mapping_stores_purge_identity_mappings' }
    ]}
>
<TabItem value="projects_locations_identity_mapping_stores_import_identity_mappings">

Imports a list of Identity Mapping Entries to an Identity Mapping Store.

```sql
EXEC google.discoveryengine.identity_mapping_stores.projects_locations_identity_mapping_stores_import_identity_mappings 
@locationsId='{{ locationsId }}' --required, 
@identityMappingStoresId='{{ identityMappingStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"inlineSource": "{{ inlineSource }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_identity_mapping_stores_purge_identity_mappings">

Purges specified or all Identity Mapping Entries from an Identity Mapping Store.

```sql
EXEC google.discoveryengine.identity_mapping_stores.projects_locations_identity_mapping_stores_purge_identity_mappings 
@locationsId='{{ locationsId }}' --required, 
@identityMappingStoresId='{{ identityMappingStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}", 
"force": {{ force }}, 
"inlineSource": "{{ inlineSource }}"
}'
;
```
</TabItem>
</Tabs>
