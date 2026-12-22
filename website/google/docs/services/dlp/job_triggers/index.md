--- 
title: job_triggers
hide_title: false
hide_table_of_contents: false
keywords:
  - job_triggers
  - dlp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the job_triggers resource in the google dlp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>job_triggers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="job_triggers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dlp.job_triggers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_job_triggers_get"
    values={[
        { label: 'organizations_locations_job_triggers_get', value: 'organizations_locations_job_triggers_get' },
        { label: 'projects_locations_job_triggers_get', value: 'projects_locations_job_triggers_get' },
        { label: 'organizations_locations_job_triggers_list', value: 'organizations_locations_job_triggers_list' },
        { label: 'projects_job_triggers_get', value: 'projects_job_triggers_get' },
        { label: 'projects_locations_job_triggers_list', value: 'projects_locations_job_triggers_list' },
        { label: 'projects_job_triggers_list', value: 'projects_job_triggers_list' }
    ]}
>
<TabItem value="organizations_locations_job_triggers_get">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_job_triggers_get">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_job_triggers_list">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_job_triggers_get">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_job_triggers_list">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_job_triggers_list">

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
    <td>Output only. Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a triggeredJob.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>User provided description (max 256 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display name (max 100 chars)</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.</td>
</tr>
<tr>
    <td><CopyableCode code="inspectJob" /></td>
    <td><code>object</code></td>
    <td>For inspect jobs, a snapshot of the configuration. (id: GooglePrivacyDlpV2InspectJobConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="lastRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp of the last time this trigger executed.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Required. A status for this trigger. (STATUS_UNSPECIFIED, HEALTHY, PAUSED, CANCELLED)</td>
</tr>
<tr>
    <td><CopyableCode code="triggers" /></td>
    <td><code>array</code></td>
    <td>A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a triggeredJob.</td>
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
    <td><a href="#organizations_locations_job_triggers_get"><CopyableCode code="organizations_locations_job_triggers_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a></td>
    <td></td>
    <td>Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_get"><CopyableCode code="projects_locations_job_triggers_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_job_triggers_list"><CopyableCode code="organizations_locations_job_triggers_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_get"><CopyableCode code="projects_job_triggers_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_list"><CopyableCode code="projects_locations_job_triggers_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_list"><CopyableCode code="projects_job_triggers_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-location_id"><code>location_id</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-type"><code>type</code></a></td>
    <td>Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_job_triggers_create"><CopyableCode code="organizations_locations_job_triggers_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_create"><CopyableCode code="projects_locations_job_triggers_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_create"><CopyableCode code="projects_job_triggers_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_job_triggers_patch"><CopyableCode code="organizations_locations_job_triggers_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a></td>
    <td></td>
    <td>Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_patch"><CopyableCode code="projects_locations_job_triggers_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_patch"><CopyableCode code="projects_job_triggers_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_job_triggers_delete"><CopyableCode code="organizations_locations_job_triggers_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a></td>
    <td></td>
    <td>Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_delete"><CopyableCode code="projects_locations_job_triggers_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_delete"><CopyableCode code="projects_job_triggers_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-job_triggers_id"><code>job_triggers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.</td>
</tr>
<tr>
    <td><a href="#projects_job_triggers_activate"><CopyableCode code="projects_job_triggers_activate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-jobTriggersId"><code>jobTriggersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Activate a job trigger. Causes the immediate execute of a trigger instead of waiting on the trigger event to occur.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_activate"><CopyableCode code="projects_locations_job_triggers_activate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-jobTriggersId"><code>jobTriggersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Activate a job trigger. Causes the immediate execute of a trigger instead of waiting on the trigger event to occur.</td>
</tr>
<tr>
    <td><a href="#projects_locations_job_triggers_hybrid_inspect"><CopyableCode code="projects_locations_job_triggers_hybrid_inspect" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-jobTriggersId"><code>jobTriggersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Inspect hybrid content and store findings to a trigger. The inspection will be processed asynchronously. To review the findings monitor the jobs within the trigger.</td>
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
<tr id="parameter-jobTriggersId">
    <td><CopyableCode code="jobTriggersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-job_triggers_id">
    <td><CopyableCode code="job_triggers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobTriggersId)</td>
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
    defaultValue="organizations_locations_job_triggers_get"
    values={[
        { label: 'organizations_locations_job_triggers_get', value: 'organizations_locations_job_triggers_get' },
        { label: 'projects_locations_job_triggers_get', value: 'projects_locations_job_triggers_get' },
        { label: 'organizations_locations_job_triggers_list', value: 'organizations_locations_job_triggers_list' },
        { label: 'projects_job_triggers_get', value: 'projects_job_triggers_get' },
        { label: 'projects_locations_job_triggers_list', value: 'projects_locations_job_triggers_list' },
        { label: 'projects_job_triggers_list', value: 'projects_job_triggers_list' }
    ]}
>
<TabItem value="organizations_locations_job_triggers_get">

Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND job_triggers_id = '{{ job_triggers_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_get">

Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
WHERE locations_id = '{{ locations_id }}' -- required
AND job_triggers_id = '{{ job_triggers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_job_triggers_list">

Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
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
<TabItem value="projects_job_triggers_get">

Gets a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
WHERE job_triggers_id = '{{ job_triggers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_list">

Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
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
<TabItem value="projects_job_triggers_list">

Lists job triggers. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
SELECT
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
FROM google.dlp.job_triggers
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
    defaultValue="organizations_locations_job_triggers_create"
    values={[
        { label: 'organizations_locations_job_triggers_create', value: 'organizations_locations_job_triggers_create' },
        { label: 'projects_locations_job_triggers_create', value: 'projects_locations_job_triggers_create' },
        { label: 'projects_job_triggers_create', value: 'projects_job_triggers_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_job_triggers_create">

Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
INSERT INTO google.dlp.job_triggers (
data__jobTrigger,
data__locationId,
data__triggerId,
organizations_id,
locations_id
)
SELECT 
'{{ jobTrigger }}',
'{{ locationId }}',
'{{ triggerId }}',
'{{ organizations_id }}',
'{{ locations_id }}'
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_create">

Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
INSERT INTO google.dlp.job_triggers (
data__jobTrigger,
data__locationId,
data__triggerId,
locations_id,
projectsId
)
SELECT 
'{{ jobTrigger }}',
'{{ locationId }}',
'{{ triggerId }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
;
```
</TabItem>
<TabItem value="projects_job_triggers_create">

Creates a job trigger to run DLP actions such as scanning storage for sensitive information on a set schedule. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
INSERT INTO google.dlp.job_triggers (
data__jobTrigger,
data__locationId,
data__triggerId,
projectsId
)
SELECT 
'{{ jobTrigger }}',
'{{ locationId }}',
'{{ triggerId }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: job_triggers
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the job_triggers resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the job_triggers resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the job_triggers resource.
    - name: jobTrigger
      description: |
        Required. The JobTrigger to create.
      value:
        createTime: "{{ createTime }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        errors:
          - details:
              code: {{ code }}
              details: "{{ details }}"
              message: "{{ message }}"
            extraInfo: "{{ extraInfo }}"
            timestamps: "{{ timestamps }}"
        inspectJob:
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
                  table: "{{ table }}"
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
                  storagePath: "{{ storagePath }}"
                  table: "{{ table }}"
          inspectConfig:
            contentOptions:
              - "{{ contentOptions }}"
            customInfoTypes:
              - detectionRules: "{{ detectionRules }}"
                dictionary:
                  cloudStoragePath: "{{ cloudStoragePath }}"
                  wordList: "{{ wordList }}"
                exclusionType: "{{ exclusionType }}"
                fileLabelInfoType:
                  googleDriveLabel: "{{ googleDriveLabel }}"
                  sensitivityLabel: "{{ sensitivityLabel }}"
                infoType:
                  name: "{{ name }}"
                  sensitivityScore: "{{ sensitivityScore }}"
                  version: "{{ version }}"
                likelihood: "{{ likelihood }}"
                metadataKeyValueExpression:
                  keyRegex: "{{ keyRegex }}"
                  valueRegex: "{{ valueRegex }}"
                regex:
                  groupIndexes: "{{ groupIndexes }}"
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
                  sensitivityScore: "{{ sensitivityScore }}"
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
                regexFileSet: "{{ regexFileSet }}"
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
                identifyingFields: "{{ identifyingFields }}"
            timespanConfig:
              enableAutoPopulationOfTimespanConfig: {{ enableAutoPopulationOfTimespanConfig }}
              endTime: "{{ endTime }}"
              startTime: "{{ startTime }}"
              timestampField:
                name: "{{ name }}"
        lastRunTime: "{{ lastRunTime }}"
        name: "{{ name }}"
        status: "{{ status }}"
        triggers:
          - manual: "{{ manual }}"
            schedule:
              recurrencePeriodDuration: "{{ recurrencePeriodDuration }}"
        updateTime: "{{ updateTime }}"
    - name: locationId
      value: "{{ locationId }}"
      description: |
        Deprecated. This field has no effect.
    - name: triggerId
      value: "{{ triggerId }}"
      description: |
        The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: \`[a-zA-Zd-_]+\`. The maximum length is 100 characters. Can be empty to allow the system to generate one.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_job_triggers_patch"
    values={[
        { label: 'organizations_locations_job_triggers_patch', value: 'organizations_locations_job_triggers_patch' },
        { label: 'projects_locations_job_triggers_patch', value: 'projects_locations_job_triggers_patch' },
        { label: 'projects_job_triggers_patch', value: 'projects_job_triggers_patch' }
    ]}
>
<TabItem value="organizations_locations_job_triggers_patch">

Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
UPDATE google.dlp.job_triggers
SET 
data__jobTrigger = '{{ jobTrigger }}',
data__updateMask = '{{ updateMask }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND job_triggers_id = '{{ job_triggers_id }}' --required
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_patch">

Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
UPDATE google.dlp.job_triggers
SET 
data__jobTrigger = '{{ jobTrigger }}',
data__updateMask = '{{ updateMask }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND job_triggers_id = '{{ job_triggers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime;
```
</TabItem>
<TabItem value="projects_job_triggers_patch">

Updates a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
UPDATE google.dlp.job_triggers
SET 
data__jobTrigger = '{{ jobTrigger }}',
data__updateMask = '{{ updateMask }}'
WHERE 
job_triggers_id = '{{ job_triggers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
createTime,
description,
displayName,
errors,
inspectJob,
lastRunTime,
status,
triggers,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_locations_job_triggers_delete"
    values={[
        { label: 'organizations_locations_job_triggers_delete', value: 'organizations_locations_job_triggers_delete' },
        { label: 'projects_locations_job_triggers_delete', value: 'projects_locations_job_triggers_delete' },
        { label: 'projects_job_triggers_delete', value: 'projects_job_triggers_delete' }
    ]}
>
<TabItem value="organizations_locations_job_triggers_delete">

Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
DELETE FROM google.dlp.job_triggers
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND job_triggers_id = '{{ job_triggers_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_delete">

Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
DELETE FROM google.dlp.job_triggers
WHERE locations_id = '{{ locations_id }}' --required
AND job_triggers_id = '{{ job_triggers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_job_triggers_delete">

Deletes a job trigger. See https://docs.cloud.google.com/sensitive-data-protection/docs/creating-job-triggers to learn more.

```sql
DELETE FROM google.dlp.job_triggers
WHERE job_triggers_id = '{{ job_triggers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_job_triggers_activate"
    values={[
        { label: 'projects_job_triggers_activate', value: 'projects_job_triggers_activate' },
        { label: 'projects_locations_job_triggers_activate', value: 'projects_locations_job_triggers_activate' },
        { label: 'projects_locations_job_triggers_hybrid_inspect', value: 'projects_locations_job_triggers_hybrid_inspect' }
    ]}
>
<TabItem value="projects_job_triggers_activate">

Activate a job trigger. Causes the immediate execute of a trigger instead of waiting on the trigger event to occur.

```sql
EXEC google.dlp.job_triggers.projects_job_triggers_activate 
@jobTriggersId='{{ jobTriggersId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_activate">

Activate a job trigger. Causes the immediate execute of a trigger instead of waiting on the trigger event to occur.

```sql
EXEC google.dlp.job_triggers.projects_locations_job_triggers_activate 
@locationsId='{{ locationsId }}' --required, 
@jobTriggersId='{{ jobTriggersId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_job_triggers_hybrid_inspect">

Inspect hybrid content and store findings to a trigger. The inspection will be processed asynchronously. To review the findings monitor the jobs within the trigger.

```sql
EXEC google.dlp.job_triggers.projects_locations_job_triggers_hybrid_inspect 
@locationsId='{{ locationsId }}' --required, 
@jobTriggersId='{{ jobTriggersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"hybridItem": "{{ hybridItem }}"
}'
;
```
</TabItem>
</Tabs>
