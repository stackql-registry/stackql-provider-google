--- 
title: data_scans
hide_title: false
hide_table_of_contents: false
keywords:
  - data_scans
  - dataplex
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_scans</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_scans" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataplex.data_scans" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_data_scans_get"
    values={[
        { label: 'projects_locations_data_scans_get', value: 'projects_locations_data_scans_get' },
        { label: 'projects_locations_data_scans_list', value: 'projects_locations_data_scans_list' }
    ]}
>
<TabItem value="projects_locations_data_scans_get">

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
    <td>Output only. Identifier. The relative resource name of the scan, of the form: projects/&#123;project&#125;/locations/&#123;location_id&#125;/dataScans/&#123;datascan_id&#125;, where project refers to a project_id or project_number and location_id refers to a Google Cloud region.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the scan was created.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>object</code></td>
    <td>Required. The data source for DataScan. (id: GoogleCloudDataplexV1DataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDiscoveryResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data discovery scan. (id: GoogleCloudDataplexV1DataDiscoveryResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDiscoverySpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data discovery scan. (id: GoogleCloudDataplexV1DataDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDocumentationResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data documentation scan. (id: GoogleCloudDataplexV1DataDocumentationResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDocumentationSpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data documentation scan. (id: GoogleCloudDataplexV1DataDocumentationSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataProfileResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data profile scan. (id: GoogleCloudDataplexV1DataProfileResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataProfileSpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data profile scan. (id: GoogleCloudDataplexV1DataProfileSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataQualityResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data quality scan. (id: GoogleCloudDataplexV1DataQualityResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataQualitySpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data quality scan. (id: GoogleCloudDataplexV1DataQualitySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the scan. Must be between 1-1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name. Must be between 1-256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="executionIdentity" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The identity to run the datascan. If not specified, defaults to the Dataplex Service Agent. (id: GoogleCloudDataplexV1ExecutionIdentity)</td>
</tr>
<tr>
    <td><CopyableCode code="executionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. DataScan execution settings.If not specified, the fields in it will use their default values. (id: GoogleCloudDataplexV1DataScanExecutionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="executionStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the data scan execution. (id: GoogleCloudDataplexV1DataScanExecutionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the scan.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the DataScan. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of DataScan. (DATA_SCAN_TYPE_UNSPECIFIED, DATA_QUALITY, DATA_PROFILE, DATA_DISCOVERY, DATA_DOCUMENTATION, UNSTRUCTURED_DATA_PROFILE)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="unstructuredDataProfileResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of an unstructured data profile scan. (id: GoogleCloudDataplexV1UnstructuredDataProfileResult)</td>
</tr>
<tr>
    <td><CopyableCode code="unstructuredDataProfileSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for an unstructured data profile scan. (id: GoogleCloudDataplexV1UnstructuredDataProfileSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the scan was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_scans_list">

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
    <td>Output only. Identifier. The relative resource name of the scan, of the form: projects/&#123;project&#125;/locations/&#123;location_id&#125;/dataScans/&#123;datascan_id&#125;, where project refers to a project_id or project_number and location_id refers to a Google Cloud region.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the scan was created.</td>
</tr>
<tr>
    <td><CopyableCode code="data" /></td>
    <td><code>object</code></td>
    <td>Required. The data source for DataScan. (id: GoogleCloudDataplexV1DataSource)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDiscoveryResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data discovery scan. (id: GoogleCloudDataplexV1DataDiscoveryResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDiscoverySpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data discovery scan. (id: GoogleCloudDataplexV1DataDiscoverySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDocumentationResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data documentation scan. (id: GoogleCloudDataplexV1DataDocumentationResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataDocumentationSpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data documentation scan. (id: GoogleCloudDataplexV1DataDocumentationSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataProfileResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data profile scan. (id: GoogleCloudDataplexV1DataProfileResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataProfileSpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data profile scan. (id: GoogleCloudDataplexV1DataProfileSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="dataQualityResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of a data quality scan. (id: GoogleCloudDataplexV1DataQualityResult)</td>
</tr>
<tr>
    <td><CopyableCode code="dataQualitySpec" /></td>
    <td><code>object</code></td>
    <td>Settings for a data quality scan. (id: GoogleCloudDataplexV1DataQualitySpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the scan. Must be between 1-1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User friendly display name. Must be between 1-256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="executionIdentity" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The identity to run the datascan. If not specified, defaults to the Dataplex Service Agent. (id: GoogleCloudDataplexV1ExecutionIdentity)</td>
</tr>
<tr>
    <td><CopyableCode code="executionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. DataScan execution settings.If not specified, the fields in it will use their default values. (id: GoogleCloudDataplexV1DataScanExecutionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="executionStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. Status of the data scan execution. (id: GoogleCloudDataplexV1DataScanExecutionStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels for the scan.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the DataScan. (STATE_UNSPECIFIED, ACTIVE, CREATING, DELETING, ACTION_REQUIRED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of DataScan. (DATA_SCAN_TYPE_UNSPECIFIED, DATA_QUALITY, DATA_PROFILE, DATA_DISCOVERY, DATA_DOCUMENTATION, UNSTRUCTURED_DATA_PROFILE)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. System generated globally unique ID for the scan. This ID will be different if the scan is deleted and re-created with the same name.</td>
</tr>
<tr>
    <td><CopyableCode code="unstructuredDataProfileResult" /></td>
    <td><code>object</code></td>
    <td>Output only. The result of an unstructured data profile scan. (id: GoogleCloudDataplexV1UnstructuredDataProfileResult)</td>
</tr>
<tr>
    <td><CopyableCode code="unstructuredDataProfileSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for an unstructured data profile scan. (id: GoogleCloudDataplexV1UnstructuredDataProfileSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the scan was last updated.</td>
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
    <td><a href="#projects_locations_data_scans_get"><CopyableCode code="projects_locations_data_scans_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_scans_id"><code>data_scans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a DataScan resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_list"><CopyableCode code="projects_locations_data_scans_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DataScans.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_create"><CopyableCode code="projects_locations_data_scans_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-data_scan_id"><code>data_scan_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a DataScan resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_patch"><CopyableCode code="projects_locations_data_scans_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_scans_id"><code>data_scans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates a DataScan resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_delete"><CopyableCode code="projects_locations_data_scans_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_scans_id"><code>data_scans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a DataScan resource.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_generate_data_quality_rules"><CopyableCode code="projects_locations_data_scans_generate_data_quality_rules" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataScansId"><code>dataScansId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Generates recommended data quality rules based on the results of a data profiling scan.Use the recommendations to build rules for a data quality scan.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_scans_run"><CopyableCode code="projects_locations_data_scans_run" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataScansId"><code>dataScansId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Runs an on-demand execution of a DataScan</td>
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
<tr id="parameter-dataScansId">
    <td><CopyableCode code="dataScansId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_scans_id">
    <td><CopyableCode code="data_scans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataScansId)</td>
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
<tr id="parameter-data_scan_id">
    <td><CopyableCode code="data_scan_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataScanId)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_data_scans_get"
    values={[
        { label: 'projects_locations_data_scans_get', value: 'projects_locations_data_scans_get' },
        { label: 'projects_locations_data_scans_list', value: 'projects_locations_data_scans_list' }
    ]}
>
<TabItem value="projects_locations_data_scans_get">

Gets a DataScan resource.

```sql
SELECT
name,
createTime,
data,
dataDiscoveryResult,
dataDiscoverySpec,
dataDocumentationResult,
dataDocumentationSpec,
dataProfileResult,
dataProfileSpec,
dataQualityResult,
dataQualitySpec,
description,
displayName,
executionIdentity,
executionSpec,
executionStatus,
labels,
state,
type,
uid,
unstructuredDataProfileResult,
unstructuredDataProfileSpec,
updateTime
FROM google.dataplex.data_scans
WHERE locations_id = '{{ locations_id }}' -- required
AND data_scans_id = '{{ data_scans_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_scans_list">

Lists DataScans.

```sql
SELECT
name,
createTime,
data,
dataDiscoveryResult,
dataDiscoverySpec,
dataDocumentationResult,
dataDocumentationSpec,
dataProfileResult,
dataProfileSpec,
dataQualityResult,
dataQualitySpec,
description,
displayName,
executionIdentity,
executionSpec,
executionStatus,
labels,
state,
type,
uid,
unstructuredDataProfileResult,
unstructuredDataProfileSpec,
updateTime
FROM google.dataplex.data_scans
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
    defaultValue="projects_locations_data_scans_create"
    values={[
        { label: 'projects_locations_data_scans_create', value: 'projects_locations_data_scans_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_data_scans_create">

Creates a DataScan resource.

```sql
INSERT INTO google.dataplex.data_scans (
data__data,
data__dataDiscoverySpec,
data__dataDocumentationSpec,
data__dataProfileSpec,
data__dataQualitySpec,
data__description,
data__displayName,
data__executionIdentity,
data__executionSpec,
data__labels,
data__unstructuredDataProfileSpec,
locations_id,
projectsId,
data_scan_id,
validate_only
)
SELECT 
'{{ data }}',
'{{ dataDiscoverySpec }}',
'{{ dataDocumentationSpec }}',
'{{ dataProfileSpec }}',
'{{ dataQualitySpec }}',
'{{ description }}',
'{{ displayName }}',
'{{ executionIdentity }}',
'{{ executionSpec }}',
'{{ labels }}',
'{{ unstructuredDataProfileSpec }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ data_scan_id }}',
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
- name: data_scans
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_scans resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_scans resource.
    - name: data
      description: |
        Required. The data source for DataScan.
      value:
        entity: "{{ entity }}"
        resource: "{{ resource }}"
    - name: dataDiscoverySpec
      description: |
        Settings for a data discovery scan.
      value:
        bigqueryPublishingConfig:
          connection: "{{ connection }}"
          location: "{{ location }}"
          project: "{{ project }}"
          tableType: "{{ tableType }}"
        storageConfig:
          csvOptions:
            delimiter: "{{ delimiter }}"
            encoding: "{{ encoding }}"
            headerRows: {{ headerRows }}
            quote: "{{ quote }}"
            typeInferenceDisabled: {{ typeInferenceDisabled }}
          excludePatterns:
            - "{{ excludePatterns }}"
          includePatterns:
            - "{{ includePatterns }}"
          jsonOptions:
            encoding: "{{ encoding }}"
            typeInferenceDisabled: {{ typeInferenceDisabled }}
          unstructuredDataOptions:
            globalEndpointEnabled: {{ globalEndpointEnabled }}
            semanticInferenceEnabled: {{ semanticInferenceEnabled }}
    - name: dataDocumentationSpec
      description: |
        Settings for a data documentation scan.
      value:
        catalogPublishingEnabled: {{ catalogPublishingEnabled }}
        generationScopes:
          - "{{ generationScopes }}"
        sqlDialect: "{{ sqlDialect }}"
    - name: dataProfileSpec
      description: |
        Settings for a data profile scan.
      value:
        catalogPublishingEnabled: {{ catalogPublishingEnabled }}
        excludeFields:
          fieldNames:
            - "{{ fieldNames }}"
        includeFields:
          fieldNames:
            - "{{ fieldNames }}"
        mode: "{{ mode }}"
        postScanActions:
          bigqueryExport:
            resultsTable: "{{ resultsTable }}"
        rowFilter: "{{ rowFilter }}"
        samplingPercent: {{ samplingPercent }}
    - name: dataQualitySpec
      description: |
        Settings for a data quality scan.
      value:
        catalogPublishingEnabled: {{ catalogPublishingEnabled }}
        enableCatalogBasedRules: {{ enableCatalogBasedRules }}
        filter: "{{ filter }}"
        postScanActions:
          bigqueryExport:
            resultsTable: "{{ resultsTable }}"
          notificationReport:
            jobEndTrigger: "{{ jobEndTrigger }}"
            jobFailureTrigger: "{{ jobFailureTrigger }}"
            recipients:
              emails:
                - "{{ emails }}"
            scoreThresholdTrigger:
              scoreThreshold: {{ scoreThreshold }}
        rowFilter: "{{ rowFilter }}"
        rules:
          - attributes: "{{ attributes }}"
            column: "{{ column }}"
            debugQueries: "{{ debugQueries }}"
            description: "{{ description }}"
            dimension: "{{ dimension }}"
            ignoreNull: {{ ignoreNull }}
            name: "{{ name }}"
            nonNullExpectation: "{{ nonNullExpectation }}"
            rangeExpectation:
              maxValue: "{{ maxValue }}"
              minValue: "{{ minValue }}"
              strictMaxEnabled: {{ strictMaxEnabled }}
              strictMinEnabled: {{ strictMinEnabled }}
            regexExpectation:
              regex: "{{ regex }}"
            rowConditionExpectation:
              sqlExpression: "{{ sqlExpression }}"
            ruleSource:
              rulePathElements:
                - entryLinkSource:
                    entryLink: "{{ entryLink }}"
                    entryLinkType: "{{ entryLinkType }}"
                  entrySource:
                    displayName: "{{ displayName }}"
                    entry: "{{ entry }}"
                    entryType: "{{ entryType }}"
            setExpectation:
              values:
                - "{{ values }}"
            sqlAssertion:
              sqlStatement: "{{ sqlStatement }}"
            statisticRangeExpectation:
              maxValue: "{{ maxValue }}"
              minValue: "{{ minValue }}"
              statistic: "{{ statistic }}"
              strictMaxEnabled: {{ strictMaxEnabled }}
              strictMinEnabled: {{ strictMinEnabled }}
            suspended: {{ suspended }}
            tableConditionExpectation:
              sqlExpression: "{{ sqlExpression }}"
            templateReference:
              name: "{{ name }}"
              resolvedSql: "{{ resolvedSql }}"
              ruleTemplate:
                capabilities:
                  - "{{ capabilities }}"
                dimension: "{{ dimension }}"
                inputParameters: "{{ inputParameters }}"
                name: "{{ name }}"
                sqlCollection:
                  - query: "{{ query }}"
              values: "{{ values }}"
            threshold: {{ threshold }}
            uniquenessExpectation: "{{ uniquenessExpectation }}"
        samplingPercent: {{ samplingPercent }}
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the scan. Must be between 1-1024 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User friendly display name. Must be between 1-256 characters.
    - name: executionIdentity
      description: |
        Optional. Immutable. The identity to run the datascan. If not specified, defaults to the Dataplex Service Agent.
      value:
        dataplexServiceAgent: "{{ dataplexServiceAgent }}"
        serviceAccount:
          email: "{{ email }}"
        userCredential: "{{ userCredential }}"
    - name: executionSpec
      description: |
        Optional. DataScan execution settings.If not specified, the fields in it will use their default values.
      value:
        field: "{{ field }}"
        trigger:
          onDemand: "{{ onDemand }}"
          oneTime:
            ttlAfterScanCompletion: "{{ ttlAfterScanCompletion }}"
          schedule:
            cron: "{{ cron }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels for the scan.
    - name: unstructuredDataProfileSpec
      description: |
        Optional. Settings for an unstructured data profile scan.
      value:
        customizedPrompt: "{{ customizedPrompt }}"
        globalEndpointEnabled: {{ globalEndpointEnabled }}
        graphProfilePublishingEnabled: {{ graphProfilePublishingEnabled }}
    - name: data_scan_id
      value: "{{ data_scan_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_data_scans_patch"
    values={[
        { label: 'projects_locations_data_scans_patch', value: 'projects_locations_data_scans_patch' }
    ]}
>
<TabItem value="projects_locations_data_scans_patch">

Updates a DataScan resource.

```sql
UPDATE google.dataplex.data_scans
SET 
data__data = '{{ data }}',
data__dataDiscoverySpec = '{{ dataDiscoverySpec }}',
data__dataDocumentationSpec = '{{ dataDocumentationSpec }}',
data__dataProfileSpec = '{{ dataProfileSpec }}',
data__dataQualitySpec = '{{ dataQualitySpec }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__executionIdentity = '{{ executionIdentity }}',
data__executionSpec = '{{ executionSpec }}',
data__labels = '{{ labels }}',
data__unstructuredDataProfileSpec = '{{ unstructuredDataProfileSpec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_scans_id = '{{ data_scans_id }}' --required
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
    defaultValue="projects_locations_data_scans_delete"
    values={[
        { label: 'projects_locations_data_scans_delete', value: 'projects_locations_data_scans_delete' }
    ]}
>
<TabItem value="projects_locations_data_scans_delete">

Deletes a DataScan resource.

```sql
DELETE FROM google.dataplex.data_scans
WHERE locations_id = '{{ locations_id }}' --required
AND data_scans_id = '{{ data_scans_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_data_scans_generate_data_quality_rules"
    values={[
        { label: 'projects_locations_data_scans_generate_data_quality_rules', value: 'projects_locations_data_scans_generate_data_quality_rules' },
        { label: 'projects_locations_data_scans_run', value: 'projects_locations_data_scans_run' }
    ]}
>
<TabItem value="projects_locations_data_scans_generate_data_quality_rules">

Generates recommended data quality rules based on the results of a data profiling scan.Use the recommendations to build rules for a data quality scan.

```sql
EXEC google.dataplex.data_scans.projects_locations_data_scans_generate_data_quality_rules 
@locationsId='{{ locationsId }}' --required, 
@dataScansId='{{ dataScansId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_scans_run">

Runs an on-demand execution of a DataScan

```sql
EXEC google.dataplex.data_scans.projects_locations_data_scans_run 
@locationsId='{{ locationsId }}' --required, 
@dataScansId='{{ dataScansId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
