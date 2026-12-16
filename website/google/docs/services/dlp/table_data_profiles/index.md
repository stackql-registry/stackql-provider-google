--- 
title: table_data_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - table_data_profiles
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the table_data_profiles resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>table_data_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="table_data_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.table_data_profiles" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_table_data_profiles_get"
    values={[
        { label: 'organizations_locations_table_data_profiles_get', value: 'organizations_locations_table_data_profiles_get' },
        { label: 'projects_locations_table_data_profiles_get', value: 'projects_locations_table_data_profiles_get' },
        { label: 'organizations_locations_table_data_profiles_list', value: 'organizations_locations_table_data_profiles_list' },
        { label: 'projects_locations_table_data_profiles_list', value: 'projects_locations_table_data_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_table_data_profiles_get">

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
    <td>The name of the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>The name of the cluster containing the table, if the resource profiled is contained within a cluster. For example, if an AlloyDB table was profiled, the value of this field is the name of the [AlloyDB cluster](https://docs.cloud.google.com/alloydb/docs/overview#clusters) that contains the table.</td>
</tr>
<tr>
    <td><CopyableCode code="configSnapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the configurations used to generate the profile. (id: GooglePrivacyDlpV2DataProfileConfigSnapshot)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the table was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level of this table. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceType" /></td>
    <td><code>object</code></td>
    <td>The resource type that was profiled. (id: GooglePrivacyDlpV2DataSourceType)</td>
</tr>
<tr>
    <td><CopyableCode code="dataStorageLocations" /></td>
    <td><code>array</code></td>
    <td>For resources that have multiple storage locations, these are those regions. This will always include the processing location.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseId" /></td>
    <td><code>string</code></td>
    <td>The name of the database containing the table, if the resource profiled is contained within a database.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>If the resource is BigQuery, the dataset ID.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="domains" /></td>
    <td><code>array</code></td>
    <td>Domains associated with the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionStatus" /></td>
    <td><code>string</code></td>
    <td>How the table is encrypted. (ENCRYPTION_STATUS_UNSPECIFIED, ENCRYPTION_GOOGLE_MANAGED, ENCRYPTION_CUSTOMER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when this table expires.</td>
</tr>
<tr>
    <td><CopyableCode code="failedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns skipped in the table because of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="fullResource" /></td>
    <td><code>string</code></td>
    <td>The Cloud Asset Inventory resource that was profiled in order to generate this TableDataProfile. https://cloud.google.com/apis/design/resource_names#full_resource_name</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time when this table was last modified</td>
</tr>
<tr>
    <td><CopyableCode code="otherInfoTypes" /></td>
    <td><code>array</code></td>
    <td>Other infoTypes found in this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="predictedInfoTypes" /></td>
    <td><code>array</code></td>
    <td>The infoTypes predicted from this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="profileLastGenerated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The last time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="profileStatus" /></td>
    <td><code>object</code></td>
    <td>Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated. (id: GooglePrivacyDlpV2ProfileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="projectDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the project data profile for this table.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedResources" /></td>
    <td><code>array</code></td>
    <td>Resources related to this profile.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceLabels" /></td>
    <td><code>object</code></td>
    <td>The labels applied to the resource at the time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceVisibility" /></td>
    <td><code>string</code></td>
    <td>How broadly a resource has been shared. (RESOURCE_VISIBILITY_UNSPECIFIED, RESOURCE_VISIBILITY_PUBLIC, RESOURCE_VISIBILITY_INCONCLUSIVE, RESOURCE_VISIBILITY_RESTRICTED)</td>
</tr>
<tr>
    <td><CopyableCode code="rowCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleFindingsTable" /></td>
    <td><code>object</code></td>
    <td>The BigQuery table to which the sample findings are written. (id: GooglePrivacyDlpV2BigQueryTable)</td>
</tr>
<tr>
    <td><CopyableCode code="scannedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns profiled in the table.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaId" /></td>
    <td><code>string</code></td>
    <td>The name of the schema containing the table, if the resource profiled is contained within a schema, as, for example, with Cloud SQL.</td>
</tr>
<tr>
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity score of this table. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. This will always be set to DONE when the table data profile is written to another service like BigQuery or Pub/Sub. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
<tr>
    <td><CopyableCode code="tableSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The size of the table when the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The tags attached to the table, including any tags attached during profiling. Because tags are attached to Cloud SQL instances and AlloyDB clusters rather than individual tables, this field is empty for Cloud SQL and AlloyDB table profiles.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_table_data_profiles_get">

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
    <td>The name of the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>The name of the cluster containing the table, if the resource profiled is contained within a cluster. For example, if an AlloyDB table was profiled, the value of this field is the name of the [AlloyDB cluster](https://docs.cloud.google.com/alloydb/docs/overview#clusters) that contains the table.</td>
</tr>
<tr>
    <td><CopyableCode code="configSnapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the configurations used to generate the profile. (id: GooglePrivacyDlpV2DataProfileConfigSnapshot)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the table was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level of this table. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceType" /></td>
    <td><code>object</code></td>
    <td>The resource type that was profiled. (id: GooglePrivacyDlpV2DataSourceType)</td>
</tr>
<tr>
    <td><CopyableCode code="dataStorageLocations" /></td>
    <td><code>array</code></td>
    <td>For resources that have multiple storage locations, these are those regions. This will always include the processing location.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseId" /></td>
    <td><code>string</code></td>
    <td>The name of the database containing the table, if the resource profiled is contained within a database.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>If the resource is BigQuery, the dataset ID.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="domains" /></td>
    <td><code>array</code></td>
    <td>Domains associated with the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionStatus" /></td>
    <td><code>string</code></td>
    <td>How the table is encrypted. (ENCRYPTION_STATUS_UNSPECIFIED, ENCRYPTION_GOOGLE_MANAGED, ENCRYPTION_CUSTOMER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when this table expires.</td>
</tr>
<tr>
    <td><CopyableCode code="failedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns skipped in the table because of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="fullResource" /></td>
    <td><code>string</code></td>
    <td>The Cloud Asset Inventory resource that was profiled in order to generate this TableDataProfile. https://cloud.google.com/apis/design/resource_names#full_resource_name</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time when this table was last modified</td>
</tr>
<tr>
    <td><CopyableCode code="otherInfoTypes" /></td>
    <td><code>array</code></td>
    <td>Other infoTypes found in this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="predictedInfoTypes" /></td>
    <td><code>array</code></td>
    <td>The infoTypes predicted from this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="profileLastGenerated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The last time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="profileStatus" /></td>
    <td><code>object</code></td>
    <td>Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated. (id: GooglePrivacyDlpV2ProfileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="projectDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the project data profile for this table.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedResources" /></td>
    <td><code>array</code></td>
    <td>Resources related to this profile.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceLabels" /></td>
    <td><code>object</code></td>
    <td>The labels applied to the resource at the time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceVisibility" /></td>
    <td><code>string</code></td>
    <td>How broadly a resource has been shared. (RESOURCE_VISIBILITY_UNSPECIFIED, RESOURCE_VISIBILITY_PUBLIC, RESOURCE_VISIBILITY_INCONCLUSIVE, RESOURCE_VISIBILITY_RESTRICTED)</td>
</tr>
<tr>
    <td><CopyableCode code="rowCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleFindingsTable" /></td>
    <td><code>object</code></td>
    <td>The BigQuery table to which the sample findings are written. (id: GooglePrivacyDlpV2BigQueryTable)</td>
</tr>
<tr>
    <td><CopyableCode code="scannedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns profiled in the table.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaId" /></td>
    <td><code>string</code></td>
    <td>The name of the schema containing the table, if the resource profiled is contained within a schema, as, for example, with Cloud SQL.</td>
</tr>
<tr>
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity score of this table. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. This will always be set to DONE when the table data profile is written to another service like BigQuery or Pub/Sub. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
<tr>
    <td><CopyableCode code="tableSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The size of the table when the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The tags attached to the table, including any tags attached during profiling. Because tags are attached to Cloud SQL instances and AlloyDB clusters rather than individual tables, this field is empty for Cloud SQL and AlloyDB table profiles.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_table_data_profiles_list">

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
    <td>The name of the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>The name of the cluster containing the table, if the resource profiled is contained within a cluster. For example, if an AlloyDB table was profiled, the value of this field is the name of the [AlloyDB cluster](https://docs.cloud.google.com/alloydb/docs/overview#clusters) that contains the table.</td>
</tr>
<tr>
    <td><CopyableCode code="configSnapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the configurations used to generate the profile. (id: GooglePrivacyDlpV2DataProfileConfigSnapshot)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the table was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level of this table. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceType" /></td>
    <td><code>object</code></td>
    <td>The resource type that was profiled. (id: GooglePrivacyDlpV2DataSourceType)</td>
</tr>
<tr>
    <td><CopyableCode code="dataStorageLocations" /></td>
    <td><code>array</code></td>
    <td>For resources that have multiple storage locations, these are those regions. This will always include the processing location.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseId" /></td>
    <td><code>string</code></td>
    <td>The name of the database containing the table, if the resource profiled is contained within a database.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>If the resource is BigQuery, the dataset ID.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="domains" /></td>
    <td><code>array</code></td>
    <td>Domains associated with the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionStatus" /></td>
    <td><code>string</code></td>
    <td>How the table is encrypted. (ENCRYPTION_STATUS_UNSPECIFIED, ENCRYPTION_GOOGLE_MANAGED, ENCRYPTION_CUSTOMER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when this table expires.</td>
</tr>
<tr>
    <td><CopyableCode code="failedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns skipped in the table because of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="fullResource" /></td>
    <td><code>string</code></td>
    <td>The Cloud Asset Inventory resource that was profiled in order to generate this TableDataProfile. https://cloud.google.com/apis/design/resource_names#full_resource_name</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time when this table was last modified</td>
</tr>
<tr>
    <td><CopyableCode code="otherInfoTypes" /></td>
    <td><code>array</code></td>
    <td>Other infoTypes found in this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="predictedInfoTypes" /></td>
    <td><code>array</code></td>
    <td>The infoTypes predicted from this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="profileLastGenerated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The last time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="profileStatus" /></td>
    <td><code>object</code></td>
    <td>Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated. (id: GooglePrivacyDlpV2ProfileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="projectDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the project data profile for this table.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedResources" /></td>
    <td><code>array</code></td>
    <td>Resources related to this profile.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceLabels" /></td>
    <td><code>object</code></td>
    <td>The labels applied to the resource at the time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceVisibility" /></td>
    <td><code>string</code></td>
    <td>How broadly a resource has been shared. (RESOURCE_VISIBILITY_UNSPECIFIED, RESOURCE_VISIBILITY_PUBLIC, RESOURCE_VISIBILITY_INCONCLUSIVE, RESOURCE_VISIBILITY_RESTRICTED)</td>
</tr>
<tr>
    <td><CopyableCode code="rowCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleFindingsTable" /></td>
    <td><code>object</code></td>
    <td>The BigQuery table to which the sample findings are written. (id: GooglePrivacyDlpV2BigQueryTable)</td>
</tr>
<tr>
    <td><CopyableCode code="scannedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns profiled in the table.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaId" /></td>
    <td><code>string</code></td>
    <td>The name of the schema containing the table, if the resource profiled is contained within a schema, as, for example, with Cloud SQL.</td>
</tr>
<tr>
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity score of this table. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. This will always be set to DONE when the table data profile is written to another service like BigQuery or Pub/Sub. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
<tr>
    <td><CopyableCode code="tableSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The size of the table when the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The tags attached to the table, including any tags attached during profiling. Because tags are attached to Cloud SQL instances and AlloyDB clusters rather than individual tables, this field is empty for Cloud SQL and AlloyDB table profiles.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_table_data_profiles_list">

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
    <td>The name of the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="cluster" /></td>
    <td><code>string</code></td>
    <td>The name of the cluster containing the table, if the resource profiled is contained within a cluster. For example, if an AlloyDB table was profiled, the value of this field is the name of the [AlloyDB cluster](https://docs.cloud.google.com/alloydb/docs/overview#clusters) that contains the table.</td>
</tr>
<tr>
    <td><CopyableCode code="configSnapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the configurations used to generate the profile. (id: GooglePrivacyDlpV2DataProfileConfigSnapshot)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time at which the table was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level of this table. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="dataSourceType" /></td>
    <td><code>object</code></td>
    <td>The resource type that was profiled. (id: GooglePrivacyDlpV2DataSourceType)</td>
</tr>
<tr>
    <td><CopyableCode code="dataStorageLocations" /></td>
    <td><code>array</code></td>
    <td>For resources that have multiple storage locations, these are those regions. This will always include the processing location.</td>
</tr>
<tr>
    <td><CopyableCode code="databaseId" /></td>
    <td><code>string</code></td>
    <td>The name of the database containing the table, if the resource profiled is contained within a database.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>If the resource is BigQuery, the dataset ID.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="domains" /></td>
    <td><code>array</code></td>
    <td>Domains associated with the profile.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionStatus" /></td>
    <td><code>string</code></td>
    <td>How the table is encrypted. (ENCRYPTION_STATUS_UNSPECIFIED, ENCRYPTION_GOOGLE_MANAGED, ENCRYPTION_CUSTOMER_MANAGED)</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when this table expires.</td>
</tr>
<tr>
    <td><CopyableCode code="failedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns skipped in the table because of an error.</td>
</tr>
<tr>
    <td><CopyableCode code="fullResource" /></td>
    <td><code>string</code></td>
    <td>The Cloud Asset Inventory resource that was profiled in order to generate this TableDataProfile. https://cloud.google.com/apis/design/resource_names#full_resource_name</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The time when this table was last modified</td>
</tr>
<tr>
    <td><CopyableCode code="otherInfoTypes" /></td>
    <td><code>array</code></td>
    <td>Other infoTypes found in this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="predictedInfoTypes" /></td>
    <td><code>array</code></td>
    <td>The infoTypes predicted from this table's data.</td>
</tr>
<tr>
    <td><CopyableCode code="profileLastGenerated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>The last time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="profileStatus" /></td>
    <td><code>object</code></td>
    <td>Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated. (id: GooglePrivacyDlpV2ProfileStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="projectDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the project data profile for this table.</td>
</tr>
<tr>
    <td><CopyableCode code="relatedResources" /></td>
    <td><code>array</code></td>
    <td>Resources related to this profile.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceLabels" /></td>
    <td><code>object</code></td>
    <td>The labels applied to the resource at the time the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceVisibility" /></td>
    <td><code>string</code></td>
    <td>How broadly a resource has been shared. (RESOURCE_VISIBILITY_UNSPECIFIED, RESOURCE_VISIBILITY_PUBLIC, RESOURCE_VISIBILITY_INCONCLUSIVE, RESOURCE_VISIBILITY_RESTRICTED)</td>
</tr>
<tr>
    <td><CopyableCode code="rowCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleFindingsTable" /></td>
    <td><code>object</code></td>
    <td>The BigQuery table to which the sample findings are written. (id: GooglePrivacyDlpV2BigQueryTable)</td>
</tr>
<tr>
    <td><CopyableCode code="scannedColumnCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The number of columns profiled in the table.</td>
</tr>
<tr>
    <td><CopyableCode code="schemaId" /></td>
    <td><code>string</code></td>
    <td>The name of the schema containing the table, if the resource profiled is contained within a schema, as, for example, with Cloud SQL.</td>
</tr>
<tr>
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity score of this table. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. This will always be set to DONE when the table data profile is written to another service like BigQuery or Pub/Sub. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
<tr>
    <td><CopyableCode code="tableSizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>The size of the table when the profile was generated.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>The tags attached to the table, including any tags attached during profiling. Because tags are attached to Cloud SQL instances and AlloyDB clusters rather than individual tables, this field is empty for Cloud SQL and AlloyDB table profiles.</td>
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
    <td><a href="#organizations_locations_table_data_profiles_get"><CopyableCode code="organizations_locations_table_data_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-table_data_profiles_id"><code>table_data_profiles_id</code></a></td>
    <td></td>
    <td>Gets a table data profile.</td>
</tr>
<tr>
    <td><a href="#projects_locations_table_data_profiles_get"><CopyableCode code="projects_locations_table_data_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-table_data_profiles_id"><code>table_data_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a table data profile.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_table_data_profiles_list"><CopyableCode code="organizations_locations_table_data_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists table data profiles for an organization.</td>
</tr>
<tr>
    <td><a href="#projects_locations_table_data_profiles_list"><CopyableCode code="projects_locations_table_data_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists table data profiles for an organization.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_table_data_profiles_delete"><CopyableCode code="organizations_locations_table_data_profiles_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-table_data_profiles_id"><code>table_data_profiles_id</code></a></td>
    <td></td>
    <td>Delete a TableDataProfile. Will not prevent the profile from being regenerated if the table is still included in a discovery configuration.</td>
</tr>
<tr>
    <td><a href="#projects_locations_table_data_profiles_delete"><CopyableCode code="projects_locations_table_data_profiles_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-table_data_profiles_id"><code>table_data_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Delete a TableDataProfile. Will not prevent the profile from being regenerated if the table is still included in a discovery configuration.</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-table_data_profiles_id">
    <td><CopyableCode code="table_data_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: tableDataProfilesId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_locations_table_data_profiles_get"
    values={[
        { label: 'organizations_locations_table_data_profiles_get', value: 'organizations_locations_table_data_profiles_get' },
        { label: 'projects_locations_table_data_profiles_get', value: 'projects_locations_table_data_profiles_get' },
        { label: 'organizations_locations_table_data_profiles_list', value: 'organizations_locations_table_data_profiles_list' },
        { label: 'projects_locations_table_data_profiles_list', value: 'projects_locations_table_data_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_table_data_profiles_get">

Gets a table data profile.

```sql
SELECT
name,
cluster,
configSnapshot,
createTime,
dataRiskLevel,
dataSourceType,
dataStorageLocations,
databaseId,
datasetId,
datasetLocation,
datasetProjectId,
domains,
encryptionStatus,
expirationTime,
failedColumnCount,
fullResource,
lastModifiedTime,
otherInfoTypes,
predictedInfoTypes,
profileLastGenerated,
profileStatus,
projectDataProfile,
relatedResources,
resourceLabels,
resourceVisibility,
rowCount,
sampleFindingsTable,
scannedColumnCount,
schemaId,
sensitivityScore,
state,
tableId,
tableSizeBytes,
tags
FROM google.dlp.table_data_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND table_data_profiles_id = '{{ table_data_profiles_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_table_data_profiles_get">

Gets a table data profile.

```sql
SELECT
name,
cluster,
configSnapshot,
createTime,
dataRiskLevel,
dataSourceType,
dataStorageLocations,
databaseId,
datasetId,
datasetLocation,
datasetProjectId,
domains,
encryptionStatus,
expirationTime,
failedColumnCount,
fullResource,
lastModifiedTime,
otherInfoTypes,
predictedInfoTypes,
profileLastGenerated,
profileStatus,
projectDataProfile,
relatedResources,
resourceLabels,
resourceVisibility,
rowCount,
sampleFindingsTable,
scannedColumnCount,
schemaId,
sensitivityScore,
state,
tableId,
tableSizeBytes,
tags
FROM google.dlp.table_data_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND table_data_profiles_id = '{{ table_data_profiles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_table_data_profiles_list">

Lists table data profiles for an organization.

```sql
SELECT
name,
cluster,
configSnapshot,
createTime,
dataRiskLevel,
dataSourceType,
dataStorageLocations,
databaseId,
datasetId,
datasetLocation,
datasetProjectId,
domains,
encryptionStatus,
expirationTime,
failedColumnCount,
fullResource,
lastModifiedTime,
otherInfoTypes,
predictedInfoTypes,
profileLastGenerated,
profileStatus,
projectDataProfile,
relatedResources,
resourceLabels,
resourceVisibility,
rowCount,
sampleFindingsTable,
scannedColumnCount,
schemaId,
sensitivityScore,
state,
tableId,
tableSizeBytes,
tags
FROM google.dlp.table_data_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_table_data_profiles_list">

Lists table data profiles for an organization.

```sql
SELECT
name,
cluster,
configSnapshot,
createTime,
dataRiskLevel,
dataSourceType,
dataStorageLocations,
databaseId,
datasetId,
datasetLocation,
datasetProjectId,
domains,
encryptionStatus,
expirationTime,
failedColumnCount,
fullResource,
lastModifiedTime,
otherInfoTypes,
predictedInfoTypes,
profileLastGenerated,
profileStatus,
projectDataProfile,
relatedResources,
resourceLabels,
resourceVisibility,
rowCount,
sampleFindingsTable,
scannedColumnCount,
schemaId,
sensitivityScore,
state,
tableId,
tableSizeBytes,
tags
FROM google.dlp.table_data_profiles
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


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_table_data_profiles_delete"
    values={[
        { label: 'organizations_locations_table_data_profiles_delete', value: 'organizations_locations_table_data_profiles_delete' },
        { label: 'projects_locations_table_data_profiles_delete', value: 'projects_locations_table_data_profiles_delete' }
    ]}
>
<TabItem value="organizations_locations_table_data_profiles_delete">

Delete a TableDataProfile. Will not prevent the profile from being regenerated if the table is still included in a discovery configuration.

```sql
DELETE FROM google.dlp.table_data_profiles
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND table_data_profiles_id = '{{ table_data_profiles_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_table_data_profiles_delete">

Delete a TableDataProfile. Will not prevent the profile from being regenerated if the table is still included in a discovery configuration.

```sql
DELETE FROM google.dlp.table_data_profiles
WHERE locations_id = '{{ locations_id }}' --required
AND table_data_profiles_id = '{{ table_data_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
