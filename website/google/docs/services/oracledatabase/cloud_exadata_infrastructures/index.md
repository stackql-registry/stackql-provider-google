--- 
title: cloud_exadata_infrastructures
hide_title: false
hide_table_of_contents: false
keywords:
  - cloud_exadata_infrastructures
  - oracledatabase
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the cloud_exadata_infrastructures resource in the google oracledatabase service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>cloud_exadata_infrastructures</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="cloud_exadata_infrastructures" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oracledatabase.cloud_exadata_infrastructures" /></td></tr>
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
    <td>Identifier. The name of the Exadata Infrastructure resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastructures/&#123;cloud_exadata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the Exadata Infrastructure was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. Entitlement ID of the private offer against which this infrastructure resource is provisioned.</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle Exadata Infrastructure is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Various properties of the infra. (id: CloudExadataInfrastructureProperties)</td>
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
    <td>Identifier. The name of the Exadata Infrastructure resource with the format: projects/&#123;project&#125;/locations/&#123;region&#125;/cloudExadataInfrastructures/&#123;cloud_exadata_infrastructure&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The date and time that the Exadata Infrastructure was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. User friendly name for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="entitlementId" /></td>
    <td><code>string</code></td>
    <td>Output only. Entitlement ID of the private offer against which this infrastructure resource is provisioned.</td>
</tr>
<tr>
    <td><CopyableCode code="gcpOracleZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The GCP Oracle zone where Oracle Exadata Infrastructure is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels or tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="properties" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Various properties of the infra. (id: CloudExadataInfrastructureProperties)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_exadata_infrastructures_id"><code>cloud_exadata_infrastructures_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Exadata Infrastructure.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Exadata Infrastructures in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cloud_exadata_infrastructure_id"><code>cloud_exadata_infrastructure_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Exadata Infrastructure in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_exadata_infrastructures_id"><code>cloud_exadata_infrastructures_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Exadata Infrastructure.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-cloud_exadata_infrastructures_id"><code>cloud_exadata_infrastructures_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single Exadata Infrastructure.</td>
</tr>
<tr>
    <td><a href="#configure_exascale"><CopyableCode code="configure_exascale" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-cloudExadataInfrastructuresId"><code>cloudExadataInfrastructuresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Configures Exascale for a single Exadata Infrastructure.</td>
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
<tr id="parameter-cloudExadataInfrastructuresId">
    <td><CopyableCode code="cloudExadataInfrastructuresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-cloud_exadata_infrastructures_id">
    <td><CopyableCode code="cloud_exadata_infrastructures_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudExadataInfrastructuresId)</td>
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
<tr id="parameter-cloud_exadata_infrastructure_id">
    <td><CopyableCode code="cloud_exadata_infrastructure_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cloudExadataInfrastructureId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Gets details of a single Exadata Infrastructure.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
gcpOracleZone,
labels,
properties
FROM google.oracledatabase.cloud_exadata_infrastructures
WHERE locations_id = '{{ locations_id }}' -- required
AND cloud_exadata_infrastructures_id = '{{ cloud_exadata_infrastructures_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Exadata Infrastructures in a given project and location.

```sql
SELECT
name,
createTime,
displayName,
entitlementId,
gcpOracleZone,
labels,
properties
FROM google.oracledatabase.cloud_exadata_infrastructures
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new Exadata Infrastructure in a given project and location.

```sql
INSERT INTO google.oracledatabase.cloud_exadata_infrastructures (
data__displayName,
data__gcpOracleZone,
data__labels,
data__name,
data__properties,
locations_id,
projectsId,
cloud_exadata_infrastructure_id,
request_id
)
SELECT 
'{{ displayName }}',
'{{ gcpOracleZone }}',
'{{ labels }}',
'{{ name }}',
'{{ properties }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cloud_exadata_infrastructure_id }}',
'{{ request_id }}'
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
- name: cloud_exadata_infrastructures
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the cloud_exadata_infrastructures resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the cloud_exadata_infrastructures resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Immutable. User friendly name for this resource.
    - name: gcpOracleZone
      value: "{{ gcpOracleZone }}"
      description: |
        Optional. Immutable. The GCP Oracle zone where Oracle Exadata Infrastructure is hosted. Example: us-east4-b-r2. If not specified, the system will pick a zone based on availability.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels or tags associated with the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the Exadata Infrastructure resource with the format: projects/{project}/locations/{region}/cloudExadataInfrastructures/{cloud_exadata_infrastructure}
    - name: properties
      description: |
        Optional. Immutable. Various properties of the infra.
      value:
        activatedStorageCount: {{ activatedStorageCount }}
        additionalStorageCount: {{ additionalStorageCount }}
        availableStorageSizeGb: {{ availableStorageSizeGb }}
        computeCount: {{ computeCount }}
        computeModel: "{{ computeModel }}"
        cpuCount: {{ cpuCount }}
        customerContacts:
          - email: "{{ email }}"
        dataStorageSizeTb: {{ dataStorageSizeTb }}
        databaseServerType: "{{ databaseServerType }}"
        dbNodeStorageSizeGb: {{ dbNodeStorageSizeGb }}
        dbServerVersion: "{{ dbServerVersion }}"
        exascaleConfig:
          availableStorageSizeGb: {{ availableStorageSizeGb }}
          availableVmStorageSizeGb: {{ availableVmStorageSizeGb }}
          totalStorageSizeGb: {{ totalStorageSizeGb }}
          totalVmStorageSizeGb: {{ totalVmStorageSizeGb }}
        maintenanceWindow:
          customActionTimeoutMins: {{ customActionTimeoutMins }}
          daysOfWeek:
            - "{{ daysOfWeek }}"
          hoursOfDay:
            - {{ hoursOfDay }}
          isCustomActionTimeoutEnabled: {{ isCustomActionTimeoutEnabled }}
          leadTimeWeek: {{ leadTimeWeek }}
          months:
            - "{{ months }}"
          patchingMode: "{{ patchingMode }}"
          preference: "{{ preference }}"
          weeksOfMonth:
            - {{ weeksOfMonth }}
        maxCpuCount: {{ maxCpuCount }}
        maxDataStorageTb: {{ maxDataStorageTb }}
        maxDbNodeStorageSizeGb: {{ maxDbNodeStorageSizeGb }}
        maxMemoryGb: {{ maxMemoryGb }}
        memorySizeGb: {{ memorySizeGb }}
        monthlyDbServerVersion: "{{ monthlyDbServerVersion }}"
        monthlyStorageServerVersion: "{{ monthlyStorageServerVersion }}"
        nextMaintenanceRunId: "{{ nextMaintenanceRunId }}"
        nextMaintenanceRunTime: "{{ nextMaintenanceRunTime }}"
        nextSecurityMaintenanceRunTime: "{{ nextSecurityMaintenanceRunTime }}"
        ociUrl: "{{ ociUrl }}"
        ocid: "{{ ocid }}"
        shape: "{{ shape }}"
        state: "{{ state }}"
        storageCount: {{ storageCount }}
        storageServerType: "{{ storageServerType }}"
        storageServerVersion: "{{ storageServerVersion }}"
        totalStorageSizeGb: {{ totalStorageSizeGb }}
    - name: cloud_exadata_infrastructure_id
      value: "{{ cloud_exadata_infrastructure_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single Exadata Infrastructure.

```sql
UPDATE google.oracledatabase.cloud_exadata_infrastructures
SET 
data__displayName = '{{ displayName }}',
data__gcpOracleZone = '{{ gcpOracleZone }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__properties = '{{ properties }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND cloud_exadata_infrastructures_id = '{{ cloud_exadata_infrastructures_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single Exadata Infrastructure.

```sql
DELETE FROM google.oracledatabase.cloud_exadata_infrastructures
WHERE locations_id = '{{ locations_id }}' --required
AND cloud_exadata_infrastructures_id = '{{ cloud_exadata_infrastructures_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="configure_exascale"
    values={[
        { label: 'configure_exascale', value: 'configure_exascale' }
    ]}
>
<TabItem value="configure_exascale">

Configures Exascale for a single Exadata Infrastructure.

```sql
EXEC google.oracledatabase.cloud_exadata_infrastructures.configure_exascale 
@locationsId='{{ locationsId }}' --required, 
@cloudExadataInfrastructuresId='{{ cloudExadataInfrastructuresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}", 
"totalStorageSizeGb": {{ totalStorageSizeGb }}, 
"totalVmStorageSizeGb": {{ totalVmStorageSizeGb }}
}'
;
```
</TabItem>
</Tabs>
