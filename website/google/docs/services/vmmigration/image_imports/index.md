--- 
title: image_imports
hide_title: false
hide_table_of_contents: false
keywords:
  - image_imports
  - vmmigration
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the image_imports resource in the google vmmigration service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>image_imports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="image_imports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.vmmigration.image_imports" /></td></tr>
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
    <td>Output only. The resource path of the ImageImport.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudStorageUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. The path to the Cloud Storage file from which the image should be imported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was created.</td>
</tr>
<tr>
    <td><CopyableCode code="diskImageTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Immutable. Target details for importing a disk image, will be used by ImageImportJob. (id: DiskImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="encryption" /></td>
    <td><code>object</code></td>
    <td>Immutable. The encryption details used by the image import process during the image adaptation for Compute Engine. (id: Encryption)</td>
</tr>
<tr>
    <td><CopyableCode code="machineImageTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Immutable. Target details for importing a machine image, will be used by ImageImportJob. (id: MachineImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="recentImageImportJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The result of the most recent runs for this ImageImport. All jobs for this ImageImport can be listed via ListImageImportJobs.</td>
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
    <td>Output only. The resource path of the ImageImport.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudStorageUri" /></td>
    <td><code>string</code></td>
    <td>Immutable. The path to the Cloud Storage file from which the image should be imported.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the image import was created.</td>
</tr>
<tr>
    <td><CopyableCode code="diskImageTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Immutable. Target details for importing a disk image, will be used by ImageImportJob. (id: DiskImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="encryption" /></td>
    <td><code>object</code></td>
    <td>Immutable. The encryption details used by the image import process during the image adaptation for Compute Engine. (id: Encryption)</td>
</tr>
<tr>
    <td><CopyableCode code="machineImageTargetDefaults" /></td>
    <td><code>object</code></td>
    <td>Immutable. Target details for importing a machine image, will be used by ImageImportJob. (id: MachineImageTargetDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="recentImageImportJobs" /></td>
    <td><code>array</code></td>
    <td>Output only. The result of the most recent runs for this ImageImport. All jobs for this ImageImport can be listed via ListImageImportJobs.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-image_imports_id"><code>image_imports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ImageImport.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ImageImports in a given project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-image_import_id"><code>image_import_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new ImageImport in a given project.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-image_imports_id"><code>image_imports_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ImageImport.</td>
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
<tr id="parameter-image_imports_id">
    <td><CopyableCode code="image_imports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: imageImportsId)</td>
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
<tr id="parameter-image_import_id">
    <td><CopyableCode code="image_import_id" /></td>
    <td><code>string</code></td>
    <td> (wire: imageImportId)</td>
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

Gets details of a single ImageImport.

```sql
SELECT
name,
cloudStorageUri,
createTime,
diskImageTargetDefaults,
encryption,
machineImageTargetDefaults,
recentImageImportJobs
FROM google.vmmigration.image_imports
WHERE locations_id = '{{ locations_id }}' -- required
AND image_imports_id = '{{ image_imports_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ImageImports in a given project.

```sql
SELECT
name,
cloudStorageUri,
createTime,
diskImageTargetDefaults,
encryption,
machineImageTargetDefaults,
recentImageImportJobs
FROM google.vmmigration.image_imports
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

Creates a new ImageImport in a given project.

```sql
INSERT INTO google.vmmigration.image_imports (
data__cloudStorageUri,
data__diskImageTargetDefaults,
data__encryption,
data__machineImageTargetDefaults,
locations_id,
projectsId,
image_import_id,
request_id
)
SELECT 
'{{ cloudStorageUri }}',
'{{ diskImageTargetDefaults }}',
'{{ encryption }}',
'{{ machineImageTargetDefaults }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ image_import_id }}',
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
- name: image_imports
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the image_imports resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the image_imports resource.
    - name: cloudStorageUri
      value: "{{ cloudStorageUri }}"
      description: |
        Immutable. The path to the Cloud Storage file from which the image should be imported.
    - name: diskImageTargetDefaults
      description: |
        Immutable. Target details for importing a disk image, will be used by ImageImportJob.
      value:
        additionalLicenses:
          - "{{ additionalLicenses }}"
        dataDiskImageImport:
          guestOsFeatures:
            - "{{ guestOsFeatures }}"
        description: "{{ description }}"
        encryption:
          kmsKey: "{{ kmsKey }}"
        familyName: "{{ familyName }}"
        imageName: "{{ imageName }}"
        labels: "{{ labels }}"
        osAdaptationParameters:
          adaptationModifiers:
            - modifier: "{{ modifier }}"
              value: "{{ value }}"
          bootConversion: "{{ bootConversion }}"
          generalize: {{ generalize }}
          licenseType: "{{ licenseType }}"
        singleRegionStorage: {{ singleRegionStorage }}
        targetProject: "{{ targetProject }}"
    - name: encryption
      description: |
        Immutable. The encryption details used by the image import process during the image adaptation for Compute Engine.
      value:
        kmsKey: "{{ kmsKey }}"
    - name: machineImageTargetDefaults
      description: |
        Immutable. Target details for importing a machine image, will be used by ImageImportJob.
      value:
        additionalLicenses:
          - "{{ additionalLicenses }}"
        description: "{{ description }}"
        encryption:
          kmsKey: "{{ kmsKey }}"
        labels: "{{ labels }}"
        machineImageName: "{{ machineImageName }}"
        machineImageParametersOverrides:
          machineType: "{{ machineType }}"
        networkInterfaces:
          - externalIp: "{{ externalIp }}"
            internalIp: "{{ internalIp }}"
            network: "{{ network }}"
            networkTier: "{{ networkTier }}"
            subnetwork: "{{ subnetwork }}"
        osAdaptationParameters:
          adaptationModifiers:
            - modifier: "{{ modifier }}"
              value: "{{ value }}"
          bootConversion: "{{ bootConversion }}"
          generalize: {{ generalize }}
          licenseType: "{{ licenseType }}"
        serviceAccount:
          email: "{{ email }}"
          scopes:
            - "{{ scopes }}"
        shieldedInstanceConfig:
          enableIntegrityMonitoring: {{ enableIntegrityMonitoring }}
          enableVtpm: {{ enableVtpm }}
          secureBoot: "{{ secureBoot }}"
        singleRegionStorage: {{ singleRegionStorage }}
        skipOsAdaptation: "{{ skipOsAdaptation }}"
        tags:
          - "{{ tags }}"
        targetProject: "{{ targetProject }}"
    - name: image_import_id
      value: "{{ image_import_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Deletes a single ImageImport.

```sql
DELETE FROM google.vmmigration.image_imports
WHERE locations_id = '{{ locations_id }}' --required
AND image_imports_id = '{{ image_imports_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
