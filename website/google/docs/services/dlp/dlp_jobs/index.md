--- 
title: dlp_jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - dlp_jobs
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dlp_jobs resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dlp_jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dlp_jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.dlp_jobs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_dlp_jobs_get"
    values={[
        { label: 'projects_locations_dlp_jobs_get', value: 'projects_locations_dlp_jobs_get' },
        { label: 'organizations_locations_dlp_jobs_list', value: 'organizations_locations_dlp_jobs_list' },
        { label: 'projects_dlp_jobs_get', value: 'projects_dlp_jobs_get' },
        { label: 'projects_locations_dlp_jobs_list', value: 'projects_locations_dlp_jobs_list' },
        { label: 'projects_dlp_jobs_list', value: 'projects_dlp_jobs_list' }
    ]}
>
<TabItem value="projects_locations_dlp_jobs_get">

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
    <td>Output only. The server-assigned name.</td>
</tr>
<tr>
    <td><CopyableCode code="actionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Events that should occur after the job has completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job finished.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered running the job.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectDetails" /></td>
    <td><code>object</code></td>
    <td>Results from inspecting a data source. (id: GooglePrivacyDlpV2InspectDataSourceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="jobTriggerName" /></td>
    <td><code>string</code></td>
    <td>Output only. If created by a job trigger, the resource name of the trigger that instantiated the job.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModified" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was last modified by the system.</td>
</tr>
<tr>
    <td><CopyableCode code="riskDetails" /></td>
    <td><code>object</code></td>
    <td>Results from analyzing risk of a data source. (id: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of a job. (JOB_STATE_UNSPECIFIED, PENDING, RUNNING, DONE, CANCELED, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of job. (DLP_JOB_TYPE_UNSPECIFIED, INSPECT_JOB, RISK_ANALYSIS_JOB)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_dlp_jobs_list">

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
    <td>Output only. The server-assigned name.</td>
</tr>
<tr>
    <td><CopyableCode code="actionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Events that should occur after the job has completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job finished.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered running the job.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectDetails" /></td>
    <td><code>object</code></td>
    <td>Results from inspecting a data source. (id: GooglePrivacyDlpV2InspectDataSourceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="jobTriggerName" /></td>
    <td><code>string</code></td>
    <td>Output only. If created by a job trigger, the resource name of the trigger that instantiated the job.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModified" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was last modified by the system.</td>
</tr>
<tr>
    <td><CopyableCode code="riskDetails" /></td>
    <td><code>object</code></td>
    <td>Results from analyzing risk of a data source. (id: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of a job. (JOB_STATE_UNSPECIFIED, PENDING, RUNNING, DONE, CANCELED, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of job. (DLP_JOB_TYPE_UNSPECIFIED, INSPECT_JOB, RISK_ANALYSIS_JOB)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_dlp_jobs_get">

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
    <td>Output only. The server-assigned name.</td>
</tr>
<tr>
    <td><CopyableCode code="actionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Events that should occur after the job has completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job finished.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered running the job.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectDetails" /></td>
    <td><code>object</code></td>
    <td>Results from inspecting a data source. (id: GooglePrivacyDlpV2InspectDataSourceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="jobTriggerName" /></td>
    <td><code>string</code></td>
    <td>Output only. If created by a job trigger, the resource name of the trigger that instantiated the job.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModified" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was last modified by the system.</td>
</tr>
<tr>
    <td><CopyableCode code="riskDetails" /></td>
    <td><code>object</code></td>
    <td>Results from analyzing risk of a data source. (id: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of a job. (JOB_STATE_UNSPECIFIED, PENDING, RUNNING, DONE, CANCELED, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of job. (DLP_JOB_TYPE_UNSPECIFIED, INSPECT_JOB, RISK_ANALYSIS_JOB)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_dlp_jobs_list">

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
    <td>Output only. The server-assigned name.</td>
</tr>
<tr>
    <td><CopyableCode code="actionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Events that should occur after the job has completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job finished.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered running the job.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectDetails" /></td>
    <td><code>object</code></td>
    <td>Results from inspecting a data source. (id: GooglePrivacyDlpV2InspectDataSourceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="jobTriggerName" /></td>
    <td><code>string</code></td>
    <td>Output only. If created by a job trigger, the resource name of the trigger that instantiated the job.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModified" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was last modified by the system.</td>
</tr>
<tr>
    <td><CopyableCode code="riskDetails" /></td>
    <td><code>object</code></td>
    <td>Results from analyzing risk of a data source. (id: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of a job. (JOB_STATE_UNSPECIFIED, PENDING, RUNNING, DONE, CANCELED, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of job. (DLP_JOB_TYPE_UNSPECIFIED, INSPECT_JOB, RISK_ANALYSIS_JOB)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_dlp_jobs_list">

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
    <td>Output only. The server-assigned name.</td>
</tr>
<tr>
    <td><CopyableCode code="actionDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Events that should occur after the job has completed.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="endTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job finished.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered running the job.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectDetails" /></td>
    <td><code>object</code></td>
    <td>Results from inspecting a data source. (id: GooglePrivacyDlpV2InspectDataSourceDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="jobTriggerName" /></td>
    <td><code>string</code></td>
    <td>Output only. If created by a job trigger, the resource name of the trigger that instantiated the job.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModified" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job was last modified by the system.</td>
</tr>
<tr>
    <td><CopyableCode code="riskDetails" /></td>
    <td><code>object</code></td>
    <td>Results from analyzing risk of a data source. (id: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="startTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the job started.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of a job. (JOB_STATE_UNSPECIFIED, PENDING, RUNNING, DONE, CANCELED, FAILED, ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of job. (DLP_JOB_TYPE_UNSPECIFIED, INSPECT_JOB, RISK_ANALYSIS_JOB)</td>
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
    <td><a href="#projects_locations_dlp_jobs_get"><CopyableCode code="projects_locations_dlp_jobs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-dlp_jobs_id"><code>dlp_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running DlpJob. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_dlp_jobs_list"><CopyableCode code="organizations_locations_dlp_jobs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_dlp_jobs_get"><CopyableCode code="projects_dlp_jobs_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-dlp_jobs_id"><code>dlp_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the latest state of a long-running DlpJob. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_list"><CopyableCode code="projects_locations_dlp_jobs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_dlp_jobs_list"><CopyableCode code="projects_dlp_jobs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_create"><CopyableCode code="projects_locations_dlp_jobs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new job to inspect storage or calculate risk metrics. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more. When no InfoTypes or CustomInfoTypes are specified in inspect jobs, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.</td>
</tr>
<tr>
    <td><a href="#projects_dlp_jobs_create"><CopyableCode code="projects_dlp_jobs_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new job to inspect storage or calculate risk metrics. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more. When no InfoTypes or CustomInfoTypes are specified in inspect jobs, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_delete"><CopyableCode code="projects_locations_dlp_jobs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-dlp_jobs_id"><code>dlp_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running DlpJob. This method indicates that the client is no longer interested in the DlpJob result. The job will be canceled if possible. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_dlp_jobs_delete"><CopyableCode code="projects_dlp_jobs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-dlp_jobs_id"><code>dlp_jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a long-running DlpJob. This method indicates that the client is no longer interested in the DlpJob result. The job will be canceled if possible. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_dlp_jobs_cancel"><CopyableCode code="projects_dlp_jobs_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-dlpJobsId"><code>dlpJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running DlpJob. The server makes a best effort to cancel the DlpJob, but success is not guaranteed. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_cancel"><CopyableCode code="projects_locations_dlp_jobs_cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dlpJobsId"><code>dlpJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Starts asynchronous cancellation on a long-running DlpJob. The server makes a best effort to cancel the DlpJob, but success is not guaranteed. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_finish"><CopyableCode code="projects_locations_dlp_jobs_finish" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dlpJobsId"><code>dlpJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Finish a running hybrid DlpJob. Triggers the finalization steps and running of any enabled actions that have not yet run.</td>
</tr>
<tr>
    <td><a href="#projects_locations_dlp_jobs_hybrid_inspect"><CopyableCode code="projects_locations_dlp_jobs_hybrid_inspect" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dlpJobsId"><code>dlpJobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Inspect hybrid content and store findings to a job. To review the findings, inspect the job. Inspection will occur asynchronously.</td>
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
<tr id="parameter-dlpJobsId">
    <td><CopyableCode code="dlpJobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-dlp_jobs_id">
    <td><CopyableCode code="dlp_jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dlpJobsId)</td>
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
<tr id="parameter-location_id">
    <td><CopyableCode code="location_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationId)</td>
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
<tr id="parameter-type">
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_dlp_jobs_get"
    values={[
        { label: 'projects_locations_dlp_jobs_get', value: 'projects_locations_dlp_jobs_get' },
        { label: 'organizations_locations_dlp_jobs_list', value: 'organizations_locations_dlp_jobs_list' },
        { label: 'projects_dlp_jobs_get', value: 'projects_dlp_jobs_get' },
        { label: 'projects_locations_dlp_jobs_list', value: 'projects_locations_dlp_jobs_list' },
        { label: 'projects_dlp_jobs_list', value: 'projects_dlp_jobs_list' }
    ]}
>
<TabItem value="projects_locations_dlp_jobs_get">

Gets the latest state of a long-running DlpJob. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
SELECT
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
FROM google.dlp.dlp_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND dlp_jobs_id = '{{ dlp_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_dlp_jobs_list">

Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
SELECT
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
FROM google.dlp.dlp_jobs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND filter = '{{ filter }}'
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND type = '{{ type }}'
;
```
</TabItem>
<TabItem value="projects_dlp_jobs_get">

Gets the latest state of a long-running DlpJob. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
SELECT
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
FROM google.dlp.dlp_jobs
WHERE dlp_jobs_id = '{{ dlp_jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_dlp_jobs_list">

Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
SELECT
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
FROM google.dlp.dlp_jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND type = '{{ type }}'
;
```
</TabItem>
<TabItem value="projects_dlp_jobs_list">

Lists DlpJobs that match the specified filter in the request. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
SELECT
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
FROM google.dlp.dlp_jobs
WHERE projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND location_id = '{{ location_id }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND type = '{{ type }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_dlp_jobs_create"
    values={[
        { label: 'projects_locations_dlp_jobs_create', value: 'projects_locations_dlp_jobs_create' },
        { label: 'projects_dlp_jobs_create', value: 'projects_dlp_jobs_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_dlp_jobs_create">

Creates a new job to inspect storage or calculate risk metrics. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more. When no InfoTypes or CustomInfoTypes are specified in inspect jobs, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.

```sql
INSERT INTO google.dlp.dlp_jobs (
data__inspectJob,
data__jobId,
data__locationId,
data__riskJob,
locations_id,
projectsId
)
SELECT 
'{{ inspectJob }}',
'{{ jobId }}',
'{{ locationId }}',
'{{ riskJob }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
;
```
</TabItem>
<TabItem value="projects_dlp_jobs_create">

Creates a new job to inspect storage or calculate risk metrics. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more. When no InfoTypes or CustomInfoTypes are specified in inspect jobs, the system will automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated.

```sql
INSERT INTO google.dlp.dlp_jobs (
data__inspectJob,
data__jobId,
data__locationId,
data__riskJob,
projectsId
)
SELECT 
'{{ inspectJob }}',
'{{ jobId }}',
'{{ locationId }}',
'{{ riskJob }}',
'{{ projectsId }}'
RETURNING
name,
actionDetails,
createTime,
endTime,
errors,
inspectDetails,
jobTriggerName,
lastModified,
riskDetails,
startTime,
state,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: dlp_jobs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the dlp_jobs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the dlp_jobs resource.
    - name: inspectJob
      description: |
        An inspection job scans a storage repository for InfoTypes.
      value:
        actions:
          - deidentify:
              cloudStorageOutput: "{{ cloudStorageOutput }}"
              fileTypesToTransform:
                - "{{ fileTypesToTransform }}"
              transformationConfig:
                deidentifyTemplate: "{{ deidentifyTemplate }}"
                imageRedactTemplate: "{{ imageRedactTemplate }}"
                structuredDeidentifyTemplate: "{{ structuredDeidentifyTemplate }}"
              transformationDetailsStorageConfig:
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
            jobNotificationEmails: "{{ jobNotificationEmails }}"
            pubSub:
              topic: "{{ topic }}"
            publishFindingsToCloudDataCatalog: "{{ publishFindingsToCloudDataCatalog }}"
            publishFindingsToDataplexCatalog: "{{ publishFindingsToDataplexCatalog }}"
            publishSummaryToCscc: "{{ publishSummaryToCscc }}"
            publishToStackdriver: "{{ publishToStackdriver }}"
            saveFindings:
              outputConfig:
                outputSchema: "{{ outputSchema }}"
                storagePath:
                  path: "{{ path }}"
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
        inspectConfig:
          contentOptions:
            - "{{ contentOptions }}"
          customInfoTypes:
            - detectionRules: "{{ detectionRules }}"
              dictionary:
                cloudStoragePath:
                  path: "{{ path }}"
                wordList:
                  words: "{{ words }}"
              exclusionType: "{{ exclusionType }}"
              fileLabelInfoType:
                googleDriveLabel:
                  labelFieldsToMatch: "{{ labelFieldsToMatch }}"
                  labelId: "{{ labelId }}"
                sensitivityLabel:
                  guid: "{{ guid }}"
              infoType:
                name: "{{ name }}"
                sensitivityScore:
                  score: "{{ score }}"
                version: "{{ version }}"
              likelihood: "{{ likelihood }}"
              metadataKeyValueExpression:
                keyRegex: "{{ keyRegex }}"
                valueRegex: "{{ valueRegex }}"
              regex:
                groupIndexes:
                  - {{ groupIndexes }}
                pattern: "{{ pattern }}"
              sensitivityScore:
                score: "{{ score }}"
              storedType:
                createTime: "{{ createTime }}"
                name: "{{ name }}"
              surrogateType: "{{ surrogateType }}"
          excludeInfoTypes: {{ excludeInfoTypes }}
          includeQuote: {{ includeQuote }}
          infoTypes:
            - name: "{{ name }}"
              sensitivityScore:
                score: "{{ score }}"
              version: "{{ version }}"
          limits:
            maxFindingsPerInfoType:
              - infoType:
                  name: "{{ name }}"
                  sensitivityScore: "{{ sensitivityScore }}"
                  version: "{{ version }}"
                maxFindings: {{ maxFindings }}
            maxFindingsPerItem: {{ maxFindingsPerItem }}
            maxFindingsPerRequest: {{ maxFindingsPerRequest }}
          minLikelihood: "{{ minLikelihood }}"
          minLikelihoodPerInfoType:
            - infoType:
                name: "{{ name }}"
                sensitivityScore:
                  score: "{{ score }}"
                version: "{{ version }}"
              minLikelihood: "{{ minLikelihood }}"
          ruleSet:
            - infoTypes: "{{ infoTypes }}"
              rules: "{{ rules }}"
        inspectTemplateName: "{{ inspectTemplateName }}"
        storageConfig:
          bigQueryOptions:
            excludedFields:
              - name: "{{ name }}"
            identifyingFields:
              - name: "{{ name }}"
            includedFields:
              - name: "{{ name }}"
            rowsLimit: "{{ rowsLimit }}"
            rowsLimitPercent: {{ rowsLimitPercent }}
            sampleMethod: "{{ sampleMethod }}"
            tableReference:
              datasetId: "{{ datasetId }}"
              projectId: "{{ projectId }}"
              tableId: "{{ tableId }}"
          cloudStorageOptions:
            bytesLimitPerFile: "{{ bytesLimitPerFile }}"
            bytesLimitPerFilePercent: {{ bytesLimitPerFilePercent }}
            fileSet:
              regexFileSet:
                bucketName: "{{ bucketName }}"
                excludeRegex: "{{ excludeRegex }}"
                includeRegex: "{{ includeRegex }}"
              url: "{{ url }}"
            fileTypes:
              - "{{ fileTypes }}"
            filesLimitPercent: {{ filesLimitPercent }}
            sampleMethod: "{{ sampleMethod }}"
          datastoreOptions:
            kind:
              name: "{{ name }}"
            partitionId:
              namespaceId: "{{ namespaceId }}"
              projectId: "{{ projectId }}"
          hybridOptions:
            description: "{{ description }}"
            labels: "{{ labels }}"
            requiredFindingLabelKeys:
              - "{{ requiredFindingLabelKeys }}"
            tableOptions:
              identifyingFields:
                - name: "{{ name }}"
          timespanConfig:
            enableAutoPopulationOfTimespanConfig: {{ enableAutoPopulationOfTimespanConfig }}
            endTime: "{{ endTime }}"
            startTime: "{{ startTime }}"
            timestampField:
              name: "{{ name }}"
    - name: jobId
      value: "{{ jobId }}"
      description: |
        The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: \`[a-zA-Zd-_]+\`. The maximum length is 100 characters. Can be empty to allow the system to generate one.
    - name: locationId
      value: "{{ locationId }}"
      description: |
        Deprecated. This field has no effect.
    - name: riskJob
      description: |
        A risk analysis job calculates re-identification risk metrics for a BigQuery table.
      value:
        actions:
          - deidentify:
              cloudStorageOutput: "{{ cloudStorageOutput }}"
              fileTypesToTransform:
                - "{{ fileTypesToTransform }}"
              transformationConfig:
                deidentifyTemplate: "{{ deidentifyTemplate }}"
                imageRedactTemplate: "{{ imageRedactTemplate }}"
                structuredDeidentifyTemplate: "{{ structuredDeidentifyTemplate }}"
              transformationDetailsStorageConfig:
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
            jobNotificationEmails: "{{ jobNotificationEmails }}"
            pubSub:
              topic: "{{ topic }}"
            publishFindingsToCloudDataCatalog: "{{ publishFindingsToCloudDataCatalog }}"
            publishFindingsToDataplexCatalog: "{{ publishFindingsToDataplexCatalog }}"
            publishSummaryToCscc: "{{ publishSummaryToCscc }}"
            publishToStackdriver: "{{ publishToStackdriver }}"
            saveFindings:
              outputConfig:
                outputSchema: "{{ outputSchema }}"
                storagePath:
                  path: "{{ path }}"
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
        privacyMetric:
          categoricalStatsConfig:
            field:
              name: "{{ name }}"
          deltaPresenceEstimationConfig:
            auxiliaryTables:
              - quasiIds: "{{ quasiIds }}"
                relativeFrequency:
                  name: "{{ name }}"
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
            quasiIds:
              - customTag: "{{ customTag }}"
                field:
                  name: "{{ name }}"
                inferred: "{{ inferred }}"
                infoType:
                  name: "{{ name }}"
                  sensitivityScore: "{{ sensitivityScore }}"
                  version: "{{ version }}"
            regionCode: "{{ regionCode }}"
          kAnonymityConfig:
            entityId:
              field:
                name: "{{ name }}"
            quasiIds:
              - name: "{{ name }}"
          kMapEstimationConfig:
            auxiliaryTables:
              - quasiIds: "{{ quasiIds }}"
                relativeFrequency:
                  name: "{{ name }}"
                table:
                  datasetId: "{{ datasetId }}"
                  projectId: "{{ projectId }}"
                  tableId: "{{ tableId }}"
            quasiIds:
              - customTag: "{{ customTag }}"
                field:
                  name: "{{ name }}"
                inferred: "{{ inferred }}"
                infoType:
                  name: "{{ name }}"
                  sensitivityScore: "{{ sensitivityScore }}"
                  version: "{{ version }}"
            regionCode: "{{ regionCode }}"
          lDiversityConfig:
            quasiIds:
              - name: "{{ name }}"
            sensitiveAttribute:
              name: "{{ name }}"
          numericalStatsConfig:
            field:
              name: "{{ name }}"
        sourceTable:
          datasetId: "{{ datasetId }}"
          projectId: "{{ projectId }}"
          tableId: "{{ tableId }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_dlp_jobs_delete"
    values={[
        { label: 'projects_locations_dlp_jobs_delete', value: 'projects_locations_dlp_jobs_delete' },
        { label: 'projects_dlp_jobs_delete', value: 'projects_dlp_jobs_delete' }
    ]}
>
<TabItem value="projects_locations_dlp_jobs_delete">

Deletes a long-running DlpJob. This method indicates that the client is no longer interested in the DlpJob result. The job will be canceled if possible. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
DELETE FROM google.dlp.dlp_jobs
WHERE locations_id = '{{ locations_id }}' --required
AND dlp_jobs_id = '{{ dlp_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_dlp_jobs_delete">

Deletes a long-running DlpJob. This method indicates that the client is no longer interested in the DlpJob result. The job will be canceled if possible. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
DELETE FROM google.dlp.dlp_jobs
WHERE dlp_jobs_id = '{{ dlp_jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_dlp_jobs_cancel"
    values={[
        { label: 'projects_dlp_jobs_cancel', value: 'projects_dlp_jobs_cancel' },
        { label: 'projects_locations_dlp_jobs_cancel', value: 'projects_locations_dlp_jobs_cancel' },
        { label: 'projects_locations_dlp_jobs_finish', value: 'projects_locations_dlp_jobs_finish' },
        { label: 'projects_locations_dlp_jobs_hybrid_inspect', value: 'projects_locations_dlp_jobs_hybrid_inspect' }
    ]}
>
<TabItem value="projects_dlp_jobs_cancel">

Starts asynchronous cancellation on a long-running DlpJob. The server makes a best effort to cancel the DlpJob, but success is not guaranteed. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
EXEC google.dlp.dlp_jobs.projects_dlp_jobs_cancel 
@dlpJobsId='{{ dlpJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_dlp_jobs_cancel">

Starts asynchronous cancellation on a long-running DlpJob. The server makes a best effort to cancel the DlpJob, but success is not guaranteed. See https://docs.cloud.google.com/sensitive-data-protection/docs/inspecting-storage and https://docs.cloud.google.com/sensitive-data-protection/docs/compute-risk-analysis to learn more.

```sql
EXEC google.dlp.dlp_jobs.projects_locations_dlp_jobs_cancel 
@locationsId='{{ locationsId }}' --required, 
@dlpJobsId='{{ dlpJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_dlp_jobs_finish">

Finish a running hybrid DlpJob. Triggers the finalization steps and running of any enabled actions that have not yet run.

```sql
EXEC google.dlp.dlp_jobs.projects_locations_dlp_jobs_finish 
@locationsId='{{ locationsId }}' --required, 
@dlpJobsId='{{ dlpJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_dlp_jobs_hybrid_inspect">

Inspect hybrid content and store findings to a job. To review the findings, inspect the job. Inspection will occur asynchronously.

```sql
EXEC google.dlp.dlp_jobs.projects_locations_dlp_jobs_hybrid_inspect 
@locationsId='{{ locationsId }}' --required, 
@dlpJobsId='{{ dlpJobsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"hybridItem": "{{ hybridItem }}"
}'
;
```
</TabItem>
</Tabs>
