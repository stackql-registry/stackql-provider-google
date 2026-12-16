--- 
title: audit_schedules
hide_title: false
hide_table_of_contents: false
keywords:
  - audit_schedules
  - auditmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the audit_schedules resource in the google auditmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>audit_schedules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="audit_schedules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.auditmanager.audit_schedules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_audit_schedules_get"
    values={[
        { label: 'folders_locations_audit_schedules_get', value: 'folders_locations_audit_schedules_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_audit_schedules_get', value: 'organizations_locations_audit_schedules_get' },
        { label: 'folders_locations_audit_schedules_list', value: 'folders_locations_audit_schedules_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_audit_schedules_list', value: 'organizations_locations_audit_schedules_list' }
    ]}
>
<TabItem value="folders_locations_audit_schedules_get">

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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_audit_schedules_get">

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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_audit_schedules_list">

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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_audit_schedules_list">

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
    <td>Identifier. Unique identifier for the audit schedule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; folders/&#123;folder&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125; organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditSchedules/&#123;audit_schedule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Required. Framework (set of controls) that the audit scope report is generated against. For example, `NIST_800_53`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name for the audit schedule.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Describes the error if the schedule is in an error state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsUri" /></td>
    <td><code>string</code></td>
    <td>Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is `gs://&#123;bucket_name&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="lastTriggerTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the audit run was last triggered.</td>
</tr>
<tr>
    <td><CopyableCode code="nextRunTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Calculated timestamp for the next scheduled run.</td>
</tr>
<tr>
    <td><CopyableCode code="parameterOverrides" /></td>
    <td><code>object</code></td>
    <td>Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, `&#123;"organizations/123/locations/global/cloudControls/control-1": &#123;parameters: [...]&#125;&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.</td>
</tr>
<tr>
    <td><CopyableCode code="reportFormat" /></td>
    <td><code>string</code></td>
    <td>Required. Format for the audit report. (AUDIT_REPORT_FORMAT_UNSPECIFIED, AUDIT_REPORT_FORMAT_ODF)</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule. (id: ScheduleConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule. (SCHEDULE_STATE_UNSPECIFIED, SCHEDULE_STATE_ACTIVE, SCHEDULE_STATE_PAUSED, SCHEDULE_STATE_COMPLETED, SCHEDULE_STATE_FAILED_SETUP, SCHEDULE_STATE_ERROR, SCHEDULE_STATE_DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the schedule was last updated.</td>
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
    <td><a href="#folders_locations_audit_schedules_get"><CopyableCode code="folders_locations_audit_schedules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td></td>
    <td>Gets details of a single audit schedule.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td></td>
    <td>Gets details of a single audit schedule.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_schedules_get"><CopyableCode code="organizations_locations_audit_schedules_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td></td>
    <td>Gets details of a single audit schedule.</td>
</tr>
<tr>
    <td><a href="#folders_locations_audit_schedules_list"><CopyableCode code="folders_locations_audit_schedules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists audit schedules in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists audit schedules in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_schedules_list"><CopyableCode code="organizations_locations_audit_schedules_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists audit schedules in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-audit_schedule_id"><code>audit_schedule_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new audit schedule in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#folders_locations_audit_schedules_create"><CopyableCode code="folders_locations_audit_schedules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-audit_schedule_id"><code>audit_schedule_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new audit schedule in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_schedules_create"><CopyableCode code="organizations_locations_audit_schedules_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-audit_schedule_id"><code>audit_schedule_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new audit schedule in a given location for an organization, folder, or project.</td>
</tr>
<tr>
    <td><a href="#folders_locations_audit_schedules_patch"><CopyableCode code="folders_locations_audit_schedules_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing audit schedule.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_schedules_patch"><CopyableCode code="organizations_locations_audit_schedules_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing audit schedule.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_schedules_id"><code>audit_schedules_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates an existing audit schedule.</td>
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
<tr id="parameter-audit_schedules_id">
    <td><CopyableCode code="audit_schedules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: auditSchedulesId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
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
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-audit_schedule_id">
    <td><CopyableCode code="audit_schedule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: auditScheduleId)</td>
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
    defaultValue="folders_locations_audit_schedules_get"
    values={[
        { label: 'folders_locations_audit_schedules_get', value: 'folders_locations_audit_schedules_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_audit_schedules_get', value: 'organizations_locations_audit_schedules_get' },
        { label: 'folders_locations_audit_schedules_list', value: 'folders_locations_audit_schedules_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_audit_schedules_list', value: 'organizations_locations_audit_schedules_list' }
    ]}
>
<TabItem value="folders_locations_audit_schedules_get">

Gets details of a single audit schedule.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_schedules_id = '{{ audit_schedules_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets details of a single audit schedule.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_schedules_id = '{{ audit_schedules_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_audit_schedules_get">

Gets details of a single audit schedule.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_schedules_id = '{{ audit_schedules_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_audit_schedules_list">

Lists audit schedules in a given location for an organization, folder, or project.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists audit schedules in a given location for an organization, folder, or project.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_audit_schedules_list">

Lists audit schedules in a given location for an organization, folder, or project.

```sql
SELECT
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
FROM google.auditmanager.audit_schedules
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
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
        { label: 'folders_locations_audit_schedules_create', value: 'folders_locations_audit_schedules_create' },
        { label: 'organizations_locations_audit_schedules_create', value: 'organizations_locations_audit_schedules_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new audit schedule in a given location for an organization, folder, or project.

```sql
INSERT INTO google.auditmanager.audit_schedules (
data__complianceFramework,
data__displayName,
data__gcsUri,
data__name,
data__parameterOverrides,
data__reportExportFormats,
data__reportFormat,
data__scheduleConfig,
data__state,
projects_id,
locations_id,
audit_schedule_id,
validate_only
)
SELECT 
'{{ complianceFramework }}',
'{{ displayName }}',
'{{ gcsUri }}',
'{{ name }}',
'{{ parameterOverrides }}',
'{{ reportExportFormats }}',
'{{ reportFormat }}',
'{{ scheduleConfig }}',
'{{ state }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ audit_schedule_id }}',
'{{ validate_only }}'
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
;
```
</TabItem>
<TabItem value="folders_locations_audit_schedules_create">

Creates a new audit schedule in a given location for an organization, folder, or project.

```sql
INSERT INTO google.auditmanager.audit_schedules (
data__complianceFramework,
data__displayName,
data__gcsUri,
data__name,
data__parameterOverrides,
data__reportExportFormats,
data__reportFormat,
data__scheduleConfig,
data__state,
folders_id,
locations_id,
audit_schedule_id,
validate_only
)
SELECT 
'{{ complianceFramework }}',
'{{ displayName }}',
'{{ gcsUri }}',
'{{ name }}',
'{{ parameterOverrides }}',
'{{ reportExportFormats }}',
'{{ reportFormat }}',
'{{ scheduleConfig }}',
'{{ state }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ audit_schedule_id }}',
'{{ validate_only }}'
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
;
```
</TabItem>
<TabItem value="organizations_locations_audit_schedules_create">

Creates a new audit schedule in a given location for an organization, folder, or project.

```sql
INSERT INTO google.auditmanager.audit_schedules (
data__complianceFramework,
data__displayName,
data__gcsUri,
data__name,
data__parameterOverrides,
data__reportExportFormats,
data__reportFormat,
data__scheduleConfig,
data__state,
organizations_id,
locations_id,
audit_schedule_id,
validate_only
)
SELECT 
'{{ complianceFramework }}',
'{{ displayName }}',
'{{ gcsUri }}',
'{{ name }}',
'{{ parameterOverrides }}',
'{{ reportExportFormats }}',
'{{ reportFormat }}',
'{{ scheduleConfig }}',
'{{ state }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ audit_schedule_id }}',
'{{ validate_only }}'
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: audit_schedules
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the audit_schedules resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the audit_schedules resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the audit_schedules resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the audit_schedules resource.
    - name: complianceFramework
      value: "{{ complianceFramework }}"
      description: |
        Required. Framework (set of controls) that the audit scope report is generated against. For example, \`NIST_800_53\`.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Display name for the audit schedule.
    - name: gcsUri
      value: "{{ gcsUri }}"
      description: |
        Required. Cloud Storage bucket where Audit Manager can upload the audit report and evidence. The format is \`gs://{bucket_name}\`.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Unique identifier for the audit schedule. Format: projects/{project}/locations/{location}/auditSchedules/{audit_schedule} folders/{folder}/locations/{location}/auditSchedules/{audit_schedule} organizations/{organization}/locations/{location}/auditSchedules/{audit_schedule}
    - name: parameterOverrides
      value: "{{ parameterOverrides }}"
      description: |
        Optional. Maps dynamic parameter overrides by Cloud Control resource name at execution time. For example, \`{"organizations/123/locations/global/cloudControls/control-1": {parameters: [...]}}\`
    - name: reportExportFormats
      value:
        - "{{ reportExportFormats }}"
      description: |
        Optional. Formats in which to export each scheduled audit report, in addition to the ODF report. Each format can be listed only once.
    - name: reportFormat
      value: "{{ reportFormat }}"
      description: |
        Required. Format for the audit report.
      valid_values: ['AUDIT_REPORT_FORMAT_UNSPECIFIED', 'AUDIT_REPORT_FORMAT_ODF']
    - name: scheduleConfig
      description: |
        Required. Configuration that defines when and how often audit runs are automatically triggered for this schedule.
      value:
        endTime: "{{ endTime }}"
        frequency: "{{ frequency }}"
        startTime: "{{ startTime }}"
        timeZone: "{{ timeZone }}"
    - name: state
      value: "{{ state }}"
      description: |
        Optional. State of the audit schedule. While most states are managed by the system, you can use UpdateAuditSchedule to start, pause, or delete the schedule.
      valid_values: ['SCHEDULE_STATE_UNSPECIFIED', 'SCHEDULE_STATE_ACTIVE', 'SCHEDULE_STATE_PAUSED', 'SCHEDULE_STATE_COMPLETED', 'SCHEDULE_STATE_FAILED_SETUP', 'SCHEDULE_STATE_ERROR', 'SCHEDULE_STATE_DELETED']
    - name: audit_schedule_id
      value: "{{ audit_schedule_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_locations_audit_schedules_patch"
    values={[
        { label: 'folders_locations_audit_schedules_patch', value: 'folders_locations_audit_schedules_patch' },
        { label: 'organizations_locations_audit_schedules_patch', value: 'organizations_locations_audit_schedules_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="folders_locations_audit_schedules_patch">

Updates an existing audit schedule.

```sql
UPDATE google.auditmanager.audit_schedules
SET 
data__complianceFramework = '{{ complianceFramework }}',
data__displayName = '{{ displayName }}',
data__gcsUri = '{{ gcsUri }}',
data__name = '{{ name }}',
data__parameterOverrides = '{{ parameterOverrides }}',
data__reportExportFormats = '{{ reportExportFormats }}',
data__reportFormat = '{{ reportFormat }}',
data__scheduleConfig = '{{ scheduleConfig }}',
data__state = '{{ state }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND audit_schedules_id = '{{ audit_schedules_id }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime;
```
</TabItem>
<TabItem value="organizations_locations_audit_schedules_patch">

Updates an existing audit schedule.

```sql
UPDATE google.auditmanager.audit_schedules
SET 
data__complianceFramework = '{{ complianceFramework }}',
data__displayName = '{{ displayName }}',
data__gcsUri = '{{ gcsUri }}',
data__name = '{{ name }}',
data__parameterOverrides = '{{ parameterOverrides }}',
data__reportExportFormats = '{{ reportExportFormats }}',
data__reportFormat = '{{ reportFormat }}',
data__scheduleConfig = '{{ scheduleConfig }}',
data__state = '{{ state }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND audit_schedules_id = '{{ audit_schedules_id }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime;
```
</TabItem>
<TabItem value="patch">

Updates an existing audit schedule.

```sql
UPDATE google.auditmanager.audit_schedules
SET 
data__complianceFramework = '{{ complianceFramework }}',
data__displayName = '{{ displayName }}',
data__gcsUri = '{{ gcsUri }}',
data__name = '{{ name }}',
data__parameterOverrides = '{{ parameterOverrides }}',
data__reportExportFormats = '{{ reportExportFormats }}',
data__reportFormat = '{{ reportFormat }}',
data__scheduleConfig = '{{ scheduleConfig }}',
data__state = '{{ state }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND audit_schedules_id = '{{ audit_schedules_id }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
complianceFramework,
createTime,
displayName,
errorMessage,
gcsUri,
lastTriggerTime,
nextRunTime,
parameterOverrides,
reportExportFormats,
reportFormat,
scheduleConfig,
state,
updateTime;
```
</TabItem>
</Tabs>
