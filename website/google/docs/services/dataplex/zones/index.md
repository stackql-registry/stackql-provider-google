--- 
title: zones
hide_title: false
hide_table_of_contents: false
keywords:
  - zones
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the zones resource in the google dataplex service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>zones</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="zones" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.zones" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_lakes_zones_get"
    values={[
        { label: 'projects_locations_lakes_zones_get', value: 'projects_locations_lakes_zones_get' },
        { label: 'projects_locations_lakes_zones_list', value: 'projects_locations_lakes_zones_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_get">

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
    <td>Output only. The relative resource name of the zone, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="assetStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated status of the underlying assets of the zone. (id: GoogleCloudDataplexV1AssetStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the zone was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the zone.</td>
</tr>
<tr>
    <td><CopyableCode code="discoverySpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specification of the discovery feature applied to data in this zone. (id: GoogleCloudDataplexV1ZoneDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User defined labels for the zone.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Specification of the resources that are referenced by the assets within this zone. (id: GoogleCloudDataplexV1ZoneResourceSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the zone. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of the zone. (TYPE_UNSPECIFIED, RAW, CURATED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the zone was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_lakes_zones_list">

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
    <td>Output only. The relative resource name of the zone, of the form: projects/&#123;project_number&#125;/locations/&#123;location_id&#125;/lakes/&#123;lake_id&#125;/zones/&#123;zone_id&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="assetStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Aggregated status of the underlying assets of the zone. (id: GoogleCloudDataplexV1AssetStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the zone was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the zone.</td>
</tr>
<tr>
    <td><CopyableCode code="discoverySpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Specification of the discovery feature applied to data in this zone. (id: GoogleCloudDataplexV1ZoneDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User defined labels for the zone.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceSpec" /></td>
    <td><code>object</code></td>
    <td>Required. Specification of the resources that are referenced by the assets within this zone. (id: GoogleCloudDataplexV1ZoneResourceSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the zone. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of the zone. (TYPE_UNSPECIFIED, RAW, CURATED)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the zone. This ID will be different if the zone is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the zone was last updated.</td>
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
    <td><a href="#projects_locations_lakes_zones_get"><CopyableCode code="projects_locations_lakes_zones_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves a zone resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_list"><CopyableCode code="projects_locations_lakes_zones_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists zone resources in a lake.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_create"><CopyableCode code="projects_locations_lakes_zones_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a>, <a href="#parameter-zone_id"><code>zone_id</code></a></td>
    <td>Creates a zone resource within a lake.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_patch"><CopyableCode code="projects_locations_lakes_zones_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a zone resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_lakes_zones_delete"><CopyableCode code="projects_locations_lakes_zones_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-lakes_id"><code>lakes_id</code></a>, <a href="#parameter-zones_id"><code>zones_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a zone resource. All assets within a zone must be deleted before the zone can be deleted.</td>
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
<tr id="parameter-zone_id">
    <td><CopyableCode code="zone_id" /></td>
    <td><code>string</code></td>
    <td> (wire: zoneId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_get"
    values={[
        { label: 'projects_locations_lakes_zones_get', value: 'projects_locations_lakes_zones_get' },
        { label: 'projects_locations_lakes_zones_list', value: 'projects_locations_lakes_zones_list' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_get">

Retrieves a zone resource.

```sql
SELECT
name,
assetStatus,
createTime,
description,
discoverySpec,
displayName,
labels,
resourceSpec,
state,
type,
uid,
updateTime
FROM google.dataplex.zones
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
AND zones_id = '{{ zones_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_lakes_zones_list">

Lists zone resources in a lake.

```sql
SELECT
name,
assetStatus,
createTime,
description,
discoverySpec,
displayName,
labels,
resourceSpec,
state,
type,
uid,
updateTime
FROM google.dataplex.zones
WHERE locations_id = '{{ locations_id }}' -- required
AND lakes_id = '{{ lakes_id }}' -- required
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
    defaultValue="projects_locations_lakes_zones_create"
    values={[
        { label: 'projects_locations_lakes_zones_create', value: 'projects_locations_lakes_zones_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_create">

Creates a zone resource within a lake.

```sql
INSERT INTO google.dataplex.zones (
data__description,
data__discoverySpec,
data__displayName,
data__labels,
data__resourceSpec,
data__type,
locations_id,
lakes_id,
projectsId,
validate_only,
zone_id
)
SELECT 
'{{ description }}',
'{{ discoverySpec }}',
'{{ displayName }}',
'{{ labels }}',
'{{ resourceSpec }}',
'{{ type }}',
'{{ locations_id }}',
'{{ lakes_id }}',
'{{ projectsId }}',
'{{ validate_only }}',
'{{ zone_id }}'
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
- name: zones
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the zones resource.
    - name: lakes_id
      value: "{{ lakes_id }}"
      description: Required parameter for the zones resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the zones resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the zone.
    - name: discoverySpec
      description: |
        Optional. Specification of the discovery feature applied to data in this zone.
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
        Optional. User defined labels for the zone.
    - name: resourceSpec
      description: |
        Required. Specification of the resources that are referenced by the assets within this zone.
      value:
        locationType: "{{ locationType }}"
    - name: type
      value: "{{ type }}"
      description: |
        Required. Immutable. The type of the zone.
      valid_values: ['TYPE_UNSPECIFIED', 'RAW', 'CURATED']
    - name: validate_only
      value: {{ validate_only }}
    - name: zone_id
      value: "{{ zone_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_lakes_zones_patch"
    values={[
        { label: 'projects_locations_lakes_zones_patch', value: 'projects_locations_lakes_zones_patch' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_patch">

Updates a zone resource.

```sql
UPDATE google.dataplex.zones
SET 
data__description = '{{ description }}',
data__discoverySpec = '{{ discoverySpec }}',
data__displayName = '{{ displayName }}',
data__labels = '{{ labels }}',
data__resourceSpec = '{{ resourceSpec }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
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
    defaultValue="projects_locations_lakes_zones_delete"
    values={[
        { label: 'projects_locations_lakes_zones_delete', value: 'projects_locations_lakes_zones_delete' }
    ]}
>
<TabItem value="projects_locations_lakes_zones_delete">

Deletes a zone resource. All assets within a zone must be deleted before the zone can be deleted.

```sql
DELETE FROM google.dataplex.zones
WHERE locations_id = '{{ locations_id }}' --required
AND lakes_id = '{{ lakes_id }}' --required
AND zones_id = '{{ zones_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
