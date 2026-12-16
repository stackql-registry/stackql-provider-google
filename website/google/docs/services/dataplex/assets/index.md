--- 
title: assets
hide_title: false
hide_table_of_contents: false
keywords:
  - assets
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assets resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.assets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_zones_assets_get"
    values={[
        { label: 'projects_locations_lakes_zones_assets_get', value: 'projects_locations_lakes_zones_assets_get' },
        { label: 'projects_locations_lakes_zones_assets_list', value: 'projects_locations_lakes_zones_assets_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_get">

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
    <td>Output only. The relative resource name of the asset, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/assets/&#123;asset_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="discoverySpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone. (id: GoogleCloudDataplexV1AssetDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the discovery feature applied to data referenced by this asset. (id: GoogleCloudDataplexV1AssetDiscoveryStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User defined labels for the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Specification of the resource that is referenced by this asset. (id: GoogleCloudDataplexV1AssetResourceSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the resource referenced by this asset. (id: GoogleCloudDataplexV1AssetResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="securityStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the security policy applied to resource referenced by this asset. (id: GoogleCloudDataplexV1AssetSecurityStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the asset. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the asset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_zones_assets_list">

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
    <td>Output only. The relative resource name of the asset, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;/assets/&#123;asset_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the asset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="discoverySpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone. (id: GoogleCloudDataplexV1AssetDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="discoveryStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the discovery feature applied to data referenced by this asset. (id: GoogleCloudDataplexV1AssetDiscoveryStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User defined labels for the asset.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Specification of the resource that is referenced by this asset. (id: GoogleCloudDataplexV1AssetResourceSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the resource referenced by this asset. (id: GoogleCloudDataplexV1AssetResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="securityStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the security policy applied to resource referenced by this asset. (id: GoogleCloudDataplexV1AssetSecurityStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the asset. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the asset. This ID will be different if the asset is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the asset was last updated.</td>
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
    <td><a href="#projects_locations_lakes_zones_assets_get"><CopyableCode code="projects_locations_lakes_zones_assets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves an asset resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_assets_list"><CopyableCode code="projects_locations_lakes_zones_assets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists asset resources in a zone.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_assets_create"><CopyableCode code="projects_locations_lakes_zones_assets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-asset_id"><code>asset_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates an asset resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_assets_patch"><CopyableCode code="projects_locations_lakes_zones_assets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an asset resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_assets_delete"><CopyableCode code="projects_locations_lakes_zones_assets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-assets_id"><code>assets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an asset resource. The referenced storage resource is detached (default) or deleted based on the associated Lifecycle policy.</td>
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
<tr id="parameter-assets_id">
    <td><CopyableCode code="assets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assetsId)</td>
</tr>
<tr id="parameter-lakes_id">
    <td><CopyableCode code="lakes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: lakesId)</td>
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
<tr id="parameter-zones_id">
    <td><CopyableCode code="zones_id" /></td>
    <td><code>string</code></td>
    <td> (wire: zonesId)</td>
</tr>
<tr id="parameter-asset_id">
    <td><CopyableCode code="asset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assetId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_assets_get"
    values={[
        { label: 'projects_locations_lakes_zones_assets_get', value: 'projects_locations_lakes_zones_assets_get' },
        { label: 'projects_locations_lakes_zones_assets_list', value: 'projects_locations_lakes_zones_assets_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_get">

Retrieves an asset resource.

```sql
SELECT
name,
createTime,
description,
discoverySpec,
discoveryStatus,
displayName,
labels,
resourceSpec,
resourceStatus,
securityStatus,
state,
uid,
updateTime
FROM google.dataplex.assets
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND assets_id = '{{ assets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_lakes_zones_assets_list">

Lists asset resources in a zone.

```sql
SELECT
name,
createTime,
description,
discoverySpec,
discoveryStatus,
displayName,
labels,
resourceSpec,
resourceStatus,
securityStatus,
state,
uid,
updateTime
FROM google.dataplex.assets
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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
    defaultValue="projects_locations_lakes_zones_assets_create"
    values={[
        { label: 'projects_locations_lakes_zones_assets_create', value: 'projects_locations_lakes_zones_assets_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_create">

Creates an asset resource.

```sql
INSERT INTO google.dataplex.assets (
data__description,
data__discoverySpec,
data__displayName,
data__labels,
data__resourceSpec,
locations_id,
lakes_id,
zones_id,
projectsId,
asset_id,
validate_only
)
SELECT 
'{{ description }}',
'{{ discoverySpec }}',
'{{ displayName }}',
'{{ labels }}',
'{{ resourceSpec }}',
'{{ locations_id }}',
'{{ lakes_id }}',
'{{ zones_id }}',
'{{ projectsId }}',
'{{ asset_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: assets
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the assets resource.
    - name: lakes_id
      value: "{{ lakes_id }}"
      description: Required parameter for the assets resource.
    - name: zones_id
      value: "{{ zones_id }}"
      description: Required parameter for the assets resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the assets resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the asset.
    - name: discoverySpec
      description: |
        Optional. Specification of the discovery feature applied to data referenced by this asset. When this spec is left unset, the asset will use the spec set on the parent zone.
      value:
        csvOptions:
          delimiter: "{{ delimiter }}"
          disableTypeInference: {{ disableTypeInference }}
          encoding: "{{ encoding }}"
          headerRows: {{ headerRows }}
        enabled: {{ enabled }}
        excludePatterns:
          - "{{ excludePatterns }}"
        includePatterns:
          - "{{ includePatterns }}"
        jsonOptions:
          disableTypeInference: {{ disableTypeInference }}
          encoding: "{{ encoding }}"
        schedule: "{{ schedule }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User defined labels for the asset.
    - name: resourceSpec
      description: |
        Required. Specification of the resource that is referenced by this asset.
      value:
        name: "{{ name }}"
        readAccessMode: "{{ readAccessMode }}"
        type: "{{ type }}"
    - name: asset_id
      value: "{{ asset_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_assets_patch"
    values={[
        { label: 'projects_locations_lakes_zones_assets_patch', value: 'projects_locations_lakes_zones_assets_patch' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_patch">

Updates an asset resource.

```sql
UPDATE google.dataplex.assets
SET 
data__description = '{{ description }}',
data__discoverySpec = '{{ discoverySpec }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}',
data__resourceSpec = '{{ resourceSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND assets_id = '{{ assets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_assets_delete"
    values={[
        { label: 'projects_locations_lakes_zones_assets_delete', value: 'projects_locations_lakes_zones_assets_delete' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_assets_delete">

Deletes an asset resource. The referenced storage resource is detached (default) or deleted based on the associated Lifecycle policy.

```sql
DELETE FROM google.dataplex.assets
WHERE locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND assets_id = '{{ assets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
