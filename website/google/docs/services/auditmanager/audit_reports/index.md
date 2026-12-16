--- 
title: audit_reports
hide_title: false
hide_table_of_contents: false
keywords:
  - audit_reports
  - auditmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the audit_reports resource in the google auditmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>audit_reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="audit_reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.auditmanager.audit_reports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_audit_reports_get"
    values={[
        { label: 'folders_locations_audit_reports_get', value: 'folders_locations_audit_reports_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_audit_reports_get', value: 'organizations_locations_audit_reports_get' },
        { label: 'folders_locations_audit_reports_list', value: 'folders_locations_audit_reports_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_audit_reports_list', value: 'organizations_locations_audit_reports_list' }
    ]}
>
<TabItem value="folders_locations_audit_reports_get">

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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_audit_reports_get">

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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_audit_reports_list">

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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_audit_reports_list">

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
    <td>Identifier. Name of the audit report, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/auditReports/&#123;audit_report&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="cloudControlParameterStates" /></td>
    <td><code>object</code></td>
    <td>Output only. Parameter values provided by the user and values for tunable parameters, stored in the DB, keyed by control name.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceFramework" /></td>
    <td><code>string</code></td>
    <td>Output only. Compliance framework to use for the audit report. For example, `CIS_GCP_FOUNDATIONS_V1_2_0`.</td>
</tr>
<tr>
    <td><CopyableCode code="complianceStandard" /></td>
    <td><code>string</code></td>
    <td>Output only. Deprecated. Compliance standard to be audited against. Use the `compliance_framework` field instead.</td>
</tr>
<tr>
    <td><CopyableCode code="controlDetails" /></td>
    <td><code>array</code></td>
    <td>Output only. Overall status of the controls.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Creation time of the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Cloud Storage bucket where the audit report is uploaded to. (id: DestinationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="operationId" /></td>
    <td><code>string</code></td>
    <td>Output only. Client operation ID for the audit report.</td>
</tr>
<tr>
    <td><CopyableCode code="reportExportFormats" /></td>
    <td><code>array</code></td>
    <td>Output only. Additional formats in which the audit report was requested to be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="reportGenerationState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of audit report generation. (REPORT_GENERATION_STATE_UNSPECIFIED, IN_PROGRESS, COMPLETED, FAILED, SUMMARY_UNKNOWN, DONE_WITH_ERRORS)</td>
</tr>
<tr>
    <td><CopyableCode code="reportSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Report summary that includes information about compliance and violation counts. (id: ReportSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Output only. Organization, folder, or project that the report is generated for, in one of the following formats: * `projects/&#123;project&#125;/locations/&#123;location&#125;` * `folders/&#123;folder&#125;/locations/&#123;location&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="scopeId" /></td>
    <td><code>string</code></td>
    <td>Output only. Project number, folder ID, or organization ID that the audit report was generated for.</td>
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
    <td><a href="#folders_locations_audit_reports_get"><CopyableCode code="folders_locations_audit_reports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_reports_id"><code>audit_reports_id</code></a></td>
    <td></td>
    <td>Gets the full metadata and findings for an audit report.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_reports_id"><code>audit_reports_id</code></a></td>
    <td></td>
    <td>Gets the full metadata and findings for an audit report.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_reports_get"><CopyableCode code="organizations_locations_audit_reports_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-audit_reports_id"><code>audit_reports_id</code></a></td>
    <td></td>
    <td>Gets the full metadata and findings for an audit report.</td>
</tr>
<tr>
    <td><a href="#folders_locations_audit_reports_list"><CopyableCode code="folders_locations_audit_reports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the audit reports for the organization, folder, or project that you specify as the parent scope.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the audit reports for the organization, folder, or project that you specify as the parent scope.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_reports_list"><CopyableCode code="organizations_locations_audit_reports_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the audit reports for the organization, folder, or project that you specify as the parent scope.</td>
</tr>
<tr>
    <td><a href="#folders_locations_audit_reports_generate"><CopyableCode code="folders_locations_audit_reports_generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.</td>
</tr>
<tr>
    <td><a href="#generate"><CopyableCode code="generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_reports_generate"><CopyableCode code="organizations_locations_audit_reports_generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.</td>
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
<tr id="parameter-audit_reports_id">
    <td><CopyableCode code="audit_reports_id" /></td>
    <td><code>string</code></td>
    <td> (wire: auditReportsId)</td>
</tr>
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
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
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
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
    defaultValue="folders_locations_audit_reports_get"
    values={[
        { label: 'folders_locations_audit_reports_get', value: 'folders_locations_audit_reports_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_audit_reports_get', value: 'organizations_locations_audit_reports_get' },
        { label: 'folders_locations_audit_reports_list', value: 'folders_locations_audit_reports_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_audit_reports_list', value: 'organizations_locations_audit_reports_list' }
    ]}
>
<TabItem value="folders_locations_audit_reports_get">

Gets the full metadata and findings for an audit report.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_reports_id = '{{ audit_reports_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets the full metadata and findings for an audit report.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_reports_id = '{{ audit_reports_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_audit_reports_get">

Gets the full metadata and findings for an audit report.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND audit_reports_id = '{{ audit_reports_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_audit_reports_list">

Lists the audit reports for the organization, folder, or project that you specify as the parent scope.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists the audit reports for the organization, folder, or project that you specify as the parent scope.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_audit_reports_list">

Lists the audit reports for the organization, folder, or project that you specify as the parent scope.

```sql
SELECT
name,
cloudControlParameterStates,
complianceFramework,
complianceStandard,
controlDetails,
createTime,
destinationDetails,
operationId,
reportExportFormats,
reportGenerationState,
reportSummary,
scope,
scopeId
FROM google.auditmanager.audit_reports
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_locations_audit_reports_generate"
    values={[
        { label: 'folders_locations_audit_reports_generate', value: 'folders_locations_audit_reports_generate' },
        { label: 'generate', value: 'generate' },
        { label: 'organizations_locations_audit_reports_generate', value: 'organizations_locations_audit_reports_generate' }
    ]}
>
<TabItem value="folders_locations_audit_reports_generate">

Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.

```sql
EXEC google.auditmanager.audit_reports.folders_locations_audit_reports_generate 
@foldersId='{{ foldersId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"gcsUri": "{{ gcsUri }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportExportFormats": "{{ reportExportFormats }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="generate">

Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.

```sql
EXEC google.auditmanager.audit_reports.generate 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"gcsUri": "{{ gcsUri }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportExportFormats": "{{ reportExportFormats }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="organizations_locations_audit_reports_generate">

Registers audit report generation requests. This method returns the operation identifier that you can use to track the report generation progress.

```sql
EXEC google.auditmanager.audit_reports.organizations_locations_audit_reports_generate 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"gcsUri": "{{ gcsUri }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportExportFormats": "{{ reportExportFormats }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
