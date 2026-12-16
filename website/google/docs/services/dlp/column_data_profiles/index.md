--- 
title: column_data_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - column_data_profiles
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the column_data_profiles resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>column_data_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="column_data_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.column_data_profiles" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_column_data_profiles_get"
    values={[
        { label: 'organizations_locations_column_data_profiles_get', value: 'organizations_locations_column_data_profiles_get' },
        { label: 'projects_locations_column_data_profiles_get', value: 'projects_locations_column_data_profiles_get' },
        { label: 'organizations_locations_column_data_profiles_list', value: 'organizations_locations_column_data_profiles_list' },
        { label: 'projects_locations_column_data_profiles_list', value: 'projects_locations_column_data_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_column_data_profiles_get">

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
    <td><CopyableCode code="column" /></td>
    <td><code>string</code></td>
    <td>The name of the column.</td>
</tr>
<tr>
    <td><CopyableCode code="columnInfoType" /></td>
    <td><code>object</code></td>
    <td>If it's been determined this column can be identified as a single type, this will be set. Otherwise the column either has unidentifiable content or mixed types. (id: GooglePrivacyDlpV2InfoTypeSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="columnType" /></td>
    <td><code>string</code></td>
    <td>The data type of a given column. (COLUMN_DATA_TYPE_UNSPECIFIED, TYPE_INT64, TYPE_BOOL, TYPE_FLOAT64, TYPE_STRING, TYPE_BYTES, TYPE_TIMESTAMP, TYPE_DATE, TYPE_TIME, TYPE_DATETIME, TYPE_GEOGRAPHY, TYPE_NUMERIC, TYPE_RECORD, TYPE_BIGNUMERIC, TYPE_JSON, TYPE_INTERVAL, TYPE_RANGE_DATE, TYPE_RANGE_DATETIME, TYPE_RANGE_TIMESTAMP)</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level for this column. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>The BigQuery dataset ID, if the resource profiled is a BigQuery table.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported BigQuery locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the profiled resource.</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedNullPercentage" /></td>
    <td><code>string</code></td>
    <td>Approximate percentage of entries being null in the column. (NULL_PERCENTAGE_LEVEL_UNSPECIFIED, NULL_PERCENTAGE_VERY_LOW, NULL_PERCENTAGE_LOW, NULL_PERCENTAGE_MEDIUM, NULL_PERCENTAGE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedUniquenessScore" /></td>
    <td><code>string</code></td>
    <td>Approximate uniqueness of the column. (UNIQUENESS_SCORE_LEVEL_UNSPECIFIED, UNIQUENESS_SCORE_LOW, UNIQUENESS_SCORE_MEDIUM, UNIQUENESS_SCORE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTextScore" /></td>
    <td><code>number (double)</code></td>
    <td>The likelihood that this column contains free-form text. A value close to 1 may indicate the column is likely to contain free-form or natural language text. Range in 0-1.</td>
</tr>
<tr>
    <td><CopyableCode code="otherMatches" /></td>
    <td><code>array</code></td>
    <td>Other types found within this column. List will be unordered.</td>
</tr>
<tr>
    <td><CopyableCode code="policyState" /></td>
    <td><code>string</code></td>
    <td>Indicates if a policy tag has been applied to the column. (COLUMN_POLICY_STATE_UNSPECIFIED, COLUMN_POLICY_TAGGED)</td>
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
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity of this column. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the table data profile.</td>
</tr>
<tr>
    <td><CopyableCode code="tableFullResource" /></td>
    <td><code>string</code></td>
    <td>The resource name of the resource this column is within.</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_column_data_profiles_get">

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
    <td><CopyableCode code="column" /></td>
    <td><code>string</code></td>
    <td>The name of the column.</td>
</tr>
<tr>
    <td><CopyableCode code="columnInfoType" /></td>
    <td><code>object</code></td>
    <td>If it's been determined this column can be identified as a single type, this will be set. Otherwise the column either has unidentifiable content or mixed types. (id: GooglePrivacyDlpV2InfoTypeSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="columnType" /></td>
    <td><code>string</code></td>
    <td>The data type of a given column. (COLUMN_DATA_TYPE_UNSPECIFIED, TYPE_INT64, TYPE_BOOL, TYPE_FLOAT64, TYPE_STRING, TYPE_BYTES, TYPE_TIMESTAMP, TYPE_DATE, TYPE_TIME, TYPE_DATETIME, TYPE_GEOGRAPHY, TYPE_NUMERIC, TYPE_RECORD, TYPE_BIGNUMERIC, TYPE_JSON, TYPE_INTERVAL, TYPE_RANGE_DATE, TYPE_RANGE_DATETIME, TYPE_RANGE_TIMESTAMP)</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level for this column. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>The BigQuery dataset ID, if the resource profiled is a BigQuery table.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported BigQuery locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the profiled resource.</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedNullPercentage" /></td>
    <td><code>string</code></td>
    <td>Approximate percentage of entries being null in the column. (NULL_PERCENTAGE_LEVEL_UNSPECIFIED, NULL_PERCENTAGE_VERY_LOW, NULL_PERCENTAGE_LOW, NULL_PERCENTAGE_MEDIUM, NULL_PERCENTAGE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedUniquenessScore" /></td>
    <td><code>string</code></td>
    <td>Approximate uniqueness of the column. (UNIQUENESS_SCORE_LEVEL_UNSPECIFIED, UNIQUENESS_SCORE_LOW, UNIQUENESS_SCORE_MEDIUM, UNIQUENESS_SCORE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTextScore" /></td>
    <td><code>number (double)</code></td>
    <td>The likelihood that this column contains free-form text. A value close to 1 may indicate the column is likely to contain free-form or natural language text. Range in 0-1.</td>
</tr>
<tr>
    <td><CopyableCode code="otherMatches" /></td>
    <td><code>array</code></td>
    <td>Other types found within this column. List will be unordered.</td>
</tr>
<tr>
    <td><CopyableCode code="policyState" /></td>
    <td><code>string</code></td>
    <td>Indicates if a policy tag has been applied to the column. (COLUMN_POLICY_STATE_UNSPECIFIED, COLUMN_POLICY_TAGGED)</td>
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
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity of this column. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the table data profile.</td>
</tr>
<tr>
    <td><CopyableCode code="tableFullResource" /></td>
    <td><code>string</code></td>
    <td>The resource name of the resource this column is within.</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_column_data_profiles_list">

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
    <td><CopyableCode code="column" /></td>
    <td><code>string</code></td>
    <td>The name of the column.</td>
</tr>
<tr>
    <td><CopyableCode code="columnInfoType" /></td>
    <td><code>object</code></td>
    <td>If it's been determined this column can be identified as a single type, this will be set. Otherwise the column either has unidentifiable content or mixed types. (id: GooglePrivacyDlpV2InfoTypeSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="columnType" /></td>
    <td><code>string</code></td>
    <td>The data type of a given column. (COLUMN_DATA_TYPE_UNSPECIFIED, TYPE_INT64, TYPE_BOOL, TYPE_FLOAT64, TYPE_STRING, TYPE_BYTES, TYPE_TIMESTAMP, TYPE_DATE, TYPE_TIME, TYPE_DATETIME, TYPE_GEOGRAPHY, TYPE_NUMERIC, TYPE_RECORD, TYPE_BIGNUMERIC, TYPE_JSON, TYPE_INTERVAL, TYPE_RANGE_DATE, TYPE_RANGE_DATETIME, TYPE_RANGE_TIMESTAMP)</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level for this column. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>The BigQuery dataset ID, if the resource profiled is a BigQuery table.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported BigQuery locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the profiled resource.</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedNullPercentage" /></td>
    <td><code>string</code></td>
    <td>Approximate percentage of entries being null in the column. (NULL_PERCENTAGE_LEVEL_UNSPECIFIED, NULL_PERCENTAGE_VERY_LOW, NULL_PERCENTAGE_LOW, NULL_PERCENTAGE_MEDIUM, NULL_PERCENTAGE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedUniquenessScore" /></td>
    <td><code>string</code></td>
    <td>Approximate uniqueness of the column. (UNIQUENESS_SCORE_LEVEL_UNSPECIFIED, UNIQUENESS_SCORE_LOW, UNIQUENESS_SCORE_MEDIUM, UNIQUENESS_SCORE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTextScore" /></td>
    <td><code>number (double)</code></td>
    <td>The likelihood that this column contains free-form text. A value close to 1 may indicate the column is likely to contain free-form or natural language text. Range in 0-1.</td>
</tr>
<tr>
    <td><CopyableCode code="otherMatches" /></td>
    <td><code>array</code></td>
    <td>Other types found within this column. List will be unordered.</td>
</tr>
<tr>
    <td><CopyableCode code="policyState" /></td>
    <td><code>string</code></td>
    <td>Indicates if a policy tag has been applied to the column. (COLUMN_POLICY_STATE_UNSPECIFIED, COLUMN_POLICY_TAGGED)</td>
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
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity of this column. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the table data profile.</td>
</tr>
<tr>
    <td><CopyableCode code="tableFullResource" /></td>
    <td><code>string</code></td>
    <td>The resource name of the resource this column is within.</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_column_data_profiles_list">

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
    <td><CopyableCode code="column" /></td>
    <td><code>string</code></td>
    <td>The name of the column.</td>
</tr>
<tr>
    <td><CopyableCode code="columnInfoType" /></td>
    <td><code>object</code></td>
    <td>If it's been determined this column can be identified as a single type, this will be set. Otherwise the column either has unidentifiable content or mixed types. (id: GooglePrivacyDlpV2InfoTypeSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="columnType" /></td>
    <td><code>string</code></td>
    <td>The data type of a given column. (COLUMN_DATA_TYPE_UNSPECIFIED, TYPE_INT64, TYPE_BOOL, TYPE_FLOAT64, TYPE_STRING, TYPE_BYTES, TYPE_TIMESTAMP, TYPE_DATE, TYPE_TIME, TYPE_DATETIME, TYPE_GEOGRAPHY, TYPE_NUMERIC, TYPE_RECORD, TYPE_BIGNUMERIC, TYPE_JSON, TYPE_INTERVAL, TYPE_RANGE_DATE, TYPE_RANGE_DATETIME, TYPE_RANGE_TIMESTAMP)</td>
</tr>
<tr>
    <td><CopyableCode code="dataRiskLevel" /></td>
    <td><code>object</code></td>
    <td>The data risk level for this column. (id: GooglePrivacyDlpV2DataRiskLevel)</td>
</tr>
<tr>
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td>The BigQuery dataset ID, if the resource profiled is a BigQuery table.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetLocation" /></td>
    <td><code>string</code></td>
    <td>If supported, the location where the dataset's data is stored. See https://docs.cloud.google.com/bigquery/docs/locations for supported BigQuery locations.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetProjectId" /></td>
    <td><code>string</code></td>
    <td>The Google Cloud project ID that owns the profiled resource.</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedNullPercentage" /></td>
    <td><code>string</code></td>
    <td>Approximate percentage of entries being null in the column. (NULL_PERCENTAGE_LEVEL_UNSPECIFIED, NULL_PERCENTAGE_VERY_LOW, NULL_PERCENTAGE_LOW, NULL_PERCENTAGE_MEDIUM, NULL_PERCENTAGE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="estimatedUniquenessScore" /></td>
    <td><code>string</code></td>
    <td>Approximate uniqueness of the column. (UNIQUENESS_SCORE_LEVEL_UNSPECIFIED, UNIQUENESS_SCORE_LOW, UNIQUENESS_SCORE_MEDIUM, UNIQUENESS_SCORE_HIGH)</td>
</tr>
<tr>
    <td><CopyableCode code="freeTextScore" /></td>
    <td><code>number (double)</code></td>
    <td>The likelihood that this column contains free-form text. A value close to 1 may indicate the column is likely to contain free-form or natural language text. Range in 0-1.</td>
</tr>
<tr>
    <td><CopyableCode code="otherMatches" /></td>
    <td><code>array</code></td>
    <td>Other types found within this column. List will be unordered.</td>
</tr>
<tr>
    <td><CopyableCode code="policyState" /></td>
    <td><code>string</code></td>
    <td>Indicates if a policy tag has been applied to the column. (COLUMN_POLICY_STATE_UNSPECIFIED, COLUMN_POLICY_TAGGED)</td>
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
    <td><CopyableCode code="sensitivityScore" /></td>
    <td><code>object</code></td>
    <td>The sensitivity of this column. (id: GooglePrivacyDlpV2SensitivityScore)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>State of a profile. (STATE_UNSPECIFIED, RUNNING, DONE)</td>
</tr>
<tr>
    <td><CopyableCode code="tableDataProfile" /></td>
    <td><code>string</code></td>
    <td>The resource name of the table data profile.</td>
</tr>
<tr>
    <td><CopyableCode code="tableFullResource" /></td>
    <td><code>string</code></td>
    <td>The resource name of the resource this column is within.</td>
</tr>
<tr>
    <td><CopyableCode code="tableId" /></td>
    <td><code>string</code></td>
    <td>The table ID.</td>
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
    <td><a href="#organizations_locations_column_data_profiles_get"><CopyableCode code="organizations_locations_column_data_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-column_data_profiles_id"><code>column_data_profiles_id</code></a></td>
    <td></td>
    <td>Gets a column data profile.</td>
</tr>
<tr>
    <td><a href="#projects_locations_column_data_profiles_get"><CopyableCode code="projects_locations_column_data_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-column_data_profiles_id"><code>column_data_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a column data profile.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_column_data_profiles_list"><CopyableCode code="organizations_locations_column_data_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists column data profiles for an organization.</td>
</tr>
<tr>
    <td><a href="#projects_locations_column_data_profiles_list"><CopyableCode code="projects_locations_column_data_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists column data profiles for an organization.</td>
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
<tr id="parameter-column_data_profiles_id">
    <td><CopyableCode code="column_data_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: columnDataProfilesId)</td>
</tr>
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
    defaultValue="organizations_locations_column_data_profiles_get"
    values={[
        { label: 'organizations_locations_column_data_profiles_get', value: 'organizations_locations_column_data_profiles_get' },
        { label: 'projects_locations_column_data_profiles_get', value: 'projects_locations_column_data_profiles_get' },
        { label: 'organizations_locations_column_data_profiles_list', value: 'organizations_locations_column_data_profiles_list' },
        { label: 'projects_locations_column_data_profiles_list', value: 'projects_locations_column_data_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_column_data_profiles_get">

Gets a column data profile.

```sql
SELECT
name,
column,
columnInfoType,
columnType,
dataRiskLevel,
datasetId,
datasetLocation,
datasetProjectId,
estimatedNullPercentage,
estimatedUniquenessScore,
freeTextScore,
otherMatches,
policyState,
profileLastGenerated,
profileStatus,
sensitivityScore,
state,
tableDataProfile,
tableFullResource,
tableId
FROM google.dlp.column_data_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND column_data_profiles_id = '{{ column_data_profiles_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_column_data_profiles_get">

Gets a column data profile.

```sql
SELECT
name,
column,
columnInfoType,
columnType,
dataRiskLevel,
datasetId,
datasetLocation,
datasetProjectId,
estimatedNullPercentage,
estimatedUniquenessScore,
freeTextScore,
otherMatches,
policyState,
profileLastGenerated,
profileStatus,
sensitivityScore,
state,
tableDataProfile,
tableFullResource,
tableId
FROM google.dlp.column_data_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND column_data_profiles_id = '{{ column_data_profiles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_column_data_profiles_list">

Lists column data profiles for an organization.

```sql
SELECT
name,
column,
columnInfoType,
columnType,
dataRiskLevel,
datasetId,
datasetLocation,
datasetProjectId,
estimatedNullPercentage,
estimatedUniquenessScore,
freeTextScore,
otherMatches,
policyState,
profileLastGenerated,
profileStatus,
sensitivityScore,
state,
tableDataProfile,
tableFullResource,
tableId
FROM google.dlp.column_data_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_column_data_profiles_list">

Lists column data profiles for an organization.

```sql
SELECT
name,
column,
columnInfoType,
columnType,
dataRiskLevel,
datasetId,
datasetLocation,
datasetProjectId,
estimatedNullPercentage,
estimatedUniquenessScore,
freeTextScore,
otherMatches,
policyState,
profileLastGenerated,
profileStatus,
sensitivityScore,
state,
tableDataProfile,
tableFullResource,
tableId
FROM google.dlp.column_data_profiles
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
