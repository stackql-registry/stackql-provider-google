--- 
title: sinks
hide_title: false
hide_table_of_contents: false
keywords:
  - sinks
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sinks resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sinks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sinks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.sinks" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_sinks_get"
    values={[
        { label: 'billing_accounts_sinks_get', value: 'billing_accounts_sinks_get' },
        { label: 'folders_sinks_get', value: 'folders_sinks_get' },
        { label: 'organizations_sinks_get', value: 'organizations_sinks_get' },
        { label: 'projects_sinks_get', value: 'projects_sinks_get' },
        { label: 'sinks_list', value: 'sinks_list' },
        { label: 'billing_accounts_sinks_list', value: 'billing_accounts_sinks_list' },
        { label: 'folders_sinks_list', value: 'folders_sinks_list' },
        { label: 'organizations_sinks_list', value: 'organizations_sinks_list' },
        { label: 'projects_sinks_list', value: 'projects_sinks_list' },
        { label: 'sinks_get', value: 'sinks_get' }
    ]}
>
<TabItem value="billing_accounts_sinks_get">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_sinks_get">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_sinks_get">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_sinks_get">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="sinks_list">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_sinks_list">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_sinks_list">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_sinks_list">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_sinks_list">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="sinks_get">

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
    <td>Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options that affect sinks exporting data to BigQuery. (id: BigQueryOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this sink.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="destination" /></td>
    <td><code>string</code></td>
    <td>Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to true, then this sink is disabled and it does not export any log entries.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusions" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity&gt;=ERROR</td>
</tr>
<tr>
    <td><CopyableCode code="includeChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance</td>
</tr>
<tr>
    <td><CopyableCode code="interceptChildren" /></td>
    <td><code>boolean</code></td>
    <td>Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.</td>
</tr>
<tr>
    <td><CopyableCode code="outputVersionFormat" /></td>
    <td><code>string</code></td>
    <td>Deprecated. This field is unused. (VERSION_FORMAT_UNSPECIFIED, V2, V1)</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the sink. "projects/[PROJECT_ID]/sinks/[SINK_NAME] "organizations/[ORGANIZATION_ID]/sinks/[SINK_NAME] "billingAccounts/[BILLING_ACCOUNT_ID]/sinks/[SINK_NAME] "folders/[FOLDER_ID]/sinks/[SINK_NAME] For example: projects/my_project/sinks/SINK_NAME</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the sink.This field may not be present for older sinks.</td>
</tr>
<tr>
    <td><CopyableCode code="writerIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. An IAM identity—a service account or group—under which Cloud Logging writes the exported log entries to the sink's destination. This field is either set by specifying custom_writer_identity or set automatically by sinks.create and sinks.update based on the value of unique_writer_identity in those methods.Until you grant this identity write-access to the destination, log entry exports from this sink will fail. For more information, see Manage access to projects, folders, and organizations (https://docs.cloud.google.com/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). Consult the destination service's documentation to determine the appropriate IAM roles to assign to the identity.Sinks that have a destination that is a log bucket in the same project as the sink cannot have a writer_identity and no additional permissions are required.</td>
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
    <td><a href="#billing_accounts_sinks_get"><CopyableCode code="billing_accounts_sinks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Gets a sink.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_get"><CopyableCode code="folders_sinks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Gets a sink.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_get"><CopyableCode code="organizations_sinks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Gets a sink.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_get"><CopyableCode code="projects_sinks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Gets a sink.</td>
</tr>
<tr>
    <td><a href="#sinks_list"><CopyableCode code="sinks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists sinks.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_sinks_list"><CopyableCode code="billing_accounts_sinks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists sinks.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_list"><CopyableCode code="folders_sinks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists sinks.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_list"><CopyableCode code="organizations_sinks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists sinks.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_list"><CopyableCode code="projects_sinks_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists sinks.</td>
</tr>
<tr>
    <td><a href="#sinks_get"><CopyableCode code="sinks_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-sink_name"><code>sink_name</code></a></td>
    <td></td>
    <td>Gets a sink.</td>
</tr>
<tr>
    <td><a href="#sinks_create"><CopyableCode code="sinks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a></td>
    <td>Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_sinks_create"><CopyableCode code="billing_accounts_sinks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a></td>
    <td>Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_create"><CopyableCode code="folders_sinks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a></td>
    <td>Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_create"><CopyableCode code="organizations_sinks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a></td>
    <td>Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_create"><CopyableCode code="projects_sinks_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a></td>
    <td>Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_sinks_patch"><CopyableCode code="billing_accounts_sinks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_patch"><CopyableCode code="folders_sinks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_patch"><CopyableCode code="organizations_sinks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_patch"><CopyableCode code="projects_sinks_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_sinks_update"><CopyableCode code="billing_accounts_sinks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_update"><CopyableCode code="folders_sinks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_update"><CopyableCode code="organizations_sinks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_update"><CopyableCode code="projects_sinks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#sinks_update"><CopyableCode code="sinks_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-sink_name"><code>sink_name</code></a></td>
    <td><a href="#parameter-custom_writer_identity"><code>custom_writer_identity</code></a>, <a href="#parameter-unique_writer_identity"><code>unique_writer_identity</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_sinks_delete"><CopyableCode code="billing_accounts_sinks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.</td>
</tr>
<tr>
    <td><a href="#folders_sinks_delete"><CopyableCode code="folders_sinks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.</td>
</tr>
<tr>
    <td><a href="#organizations_sinks_delete"><CopyableCode code="organizations_sinks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.</td>
</tr>
<tr>
    <td><a href="#projects_sinks_delete"><CopyableCode code="projects_sinks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-sinks_id"><code>sinks_id</code></a></td>
    <td></td>
    <td>Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.</td>
</tr>
<tr>
    <td><a href="#sinks_delete"><CopyableCode code="sinks_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-sink_name"><code>sink_name</code></a></td>
    <td></td>
    <td>Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.</td>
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
<tr id="parameter-billing_accounts_id">
    <td><CopyableCode code="billing_accounts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: billingAccountsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-parent_type">
    <td><CopyableCode code="parent_type" /></td>
    <td><code>string</code></td>
    <td> (wire: parentType)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
</tr>
<tr id="parameter-sink_name">
    <td><CopyableCode code="sink_name" /></td>
    <td><code>string</code></td>
    <td> (wire: sinkName)</td>
</tr>
<tr id="parameter-sinks_id">
    <td><CopyableCode code="sinks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sinksId)</td>
</tr>
<tr id="parameter-custom_writer_identity">
    <td><CopyableCode code="custom_writer_identity" /></td>
    <td><code>string</code></td>
    <td> (wire: customWriterIdentity)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-unique_writer_identity">
    <td><CopyableCode code="unique_writer_identity" /></td>
    <td><code>boolean</code></td>
    <td> (wire: uniqueWriterIdentity)</td>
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
    defaultValue="billing_accounts_sinks_get"
    values={[
        { label: 'billing_accounts_sinks_get', value: 'billing_accounts_sinks_get' },
        { label: 'folders_sinks_get', value: 'folders_sinks_get' },
        { label: 'organizations_sinks_get', value: 'organizations_sinks_get' },
        { label: 'projects_sinks_get', value: 'projects_sinks_get' },
        { label: 'sinks_list', value: 'sinks_list' },
        { label: 'billing_accounts_sinks_list', value: 'billing_accounts_sinks_list' },
        { label: 'folders_sinks_list', value: 'folders_sinks_list' },
        { label: 'organizations_sinks_list', value: 'organizations_sinks_list' },
        { label: 'projects_sinks_list', value: 'projects_sinks_list' },
        { label: 'sinks_get', value: 'sinks_get' }
    ]}
>
<TabItem value="billing_accounts_sinks_get">

Gets a sink.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND sinks_id = '{{ sinks_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_sinks_get">

Gets a sink.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE folders_id = '{{ folders_id }}' -- required
AND sinks_id = '{{ sinks_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_sinks_get">

Gets a sink.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE organizations_id = '{{ organizations_id }}' -- required
AND sinks_id = '{{ sinks_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_sinks_get">

Gets a sink.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE projects_id = '{{ projects_id }}' -- required
AND sinks_id = '{{ sinks_id }}' -- required
;
```
</TabItem>
<TabItem value="sinks_list">

Lists sinks.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="billing_accounts_sinks_list">

Lists sinks.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_sinks_list">

Lists sinks.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE folders_id = '{{ folders_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_sinks_list">

Lists sinks.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_sinks_list">

Lists sinks.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE projects_id = '{{ projects_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="sinks_get">

Gets a sink.

```sql
SELECT
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
FROM google.logging.sinks
WHERE sink_name = '{{ sink_name }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="sinks_create"
    values={[
        { label: 'sinks_create', value: 'sinks_create' },
        { label: 'billing_accounts_sinks_create', value: 'billing_accounts_sinks_create' },
        { label: 'folders_sinks_create', value: 'folders_sinks_create' },
        { label: 'organizations_sinks_create', value: 'organizations_sinks_create' },
        { label: 'projects_sinks_create', value: 'projects_sinks_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="sinks_create">

Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.

```sql
INSERT INTO google.logging.sinks (
data__bigqueryOptions,
data__description,
data__destination,
data__disabled,
data__exclusions,
data__filter,
data__includeChildren,
data__interceptChildren,
data__name,
data__outputVersionFormat,
parent_type,
parent,
custom_writer_identity,
unique_writer_identity
)
SELECT 
'{{ bigqueryOptions }}',
'{{ description }}',
'{{ destination }}',
{{ disabled }},
'{{ exclusions }}',
'{{ filter }}',
{{ includeChildren }},
{{ interceptChildren }},
'{{ name }}',
'{{ outputVersionFormat }}',
'{{ parent_type }}',
'{{ parent }}',
'{{ custom_writer_identity }}',
'{{ unique_writer_identity }}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
;
```
</TabItem>
<TabItem value="billing_accounts_sinks_create">

Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.

```sql
INSERT INTO google.logging.sinks (
data__bigqueryOptions,
data__description,
data__destination,
data__disabled,
data__exclusions,
data__filter,
data__includeChildren,
data__interceptChildren,
data__name,
data__outputVersionFormat,
billing_accounts_id,
custom_writer_identity,
unique_writer_identity
)
SELECT 
'{{ bigqueryOptions }}',
'{{ description }}',
'{{ destination }}',
{{ disabled }},
'{{ exclusions }}',
'{{ filter }}',
{{ includeChildren }},
{{ interceptChildren }},
'{{ name }}',
'{{ outputVersionFormat }}',
'{{ billing_accounts_id }}',
'{{ custom_writer_identity }}',
'{{ unique_writer_identity }}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
;
```
</TabItem>
<TabItem value="folders_sinks_create">

Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.

```sql
INSERT INTO google.logging.sinks (
data__bigqueryOptions,
data__description,
data__destination,
data__disabled,
data__exclusions,
data__filter,
data__includeChildren,
data__interceptChildren,
data__name,
data__outputVersionFormat,
folders_id,
custom_writer_identity,
unique_writer_identity
)
SELECT 
'{{ bigqueryOptions }}',
'{{ description }}',
'{{ destination }}',
{{ disabled }},
'{{ exclusions }}',
'{{ filter }}',
{{ includeChildren }},
{{ interceptChildren }},
'{{ name }}',
'{{ outputVersionFormat }}',
'{{ folders_id }}',
'{{ custom_writer_identity }}',
'{{ unique_writer_identity }}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
;
```
</TabItem>
<TabItem value="organizations_sinks_create">

Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.

```sql
INSERT INTO google.logging.sinks (
data__bigqueryOptions,
data__description,
data__destination,
data__disabled,
data__exclusions,
data__filter,
data__includeChildren,
data__interceptChildren,
data__name,
data__outputVersionFormat,
organizations_id,
custom_writer_identity,
unique_writer_identity
)
SELECT 
'{{ bigqueryOptions }}',
'{{ description }}',
'{{ destination }}',
{{ disabled }},
'{{ exclusions }}',
'{{ filter }}',
{{ includeChildren }},
{{ interceptChildren }},
'{{ name }}',
'{{ outputVersionFormat }}',
'{{ organizations_id }}',
'{{ custom_writer_identity }}',
'{{ unique_writer_identity }}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
;
```
</TabItem>
<TabItem value="projects_sinks_create">

Creates a sink that exports specified log entries to a destination. The export begins upon ingress, unless the sink's writer_identity is not permitted to write to the destination. A sink can export log entries only from the resource owning the sink.

```sql
INSERT INTO google.logging.sinks (
data__bigqueryOptions,
data__description,
data__destination,
data__disabled,
data__exclusions,
data__filter,
data__includeChildren,
data__interceptChildren,
data__name,
data__outputVersionFormat,
projects_id,
custom_writer_identity,
unique_writer_identity
)
SELECT 
'{{ bigqueryOptions }}',
'{{ description }}',
'{{ destination }}',
{{ disabled }},
'{{ exclusions }}',
'{{ filter }}',
{{ includeChildren }},
{{ interceptChildren }},
'{{ name }}',
'{{ outputVersionFormat }}',
'{{ projects_id }}',
'{{ custom_writer_identity }}',
'{{ unique_writer_identity }}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: sinks
  props:
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the sinks resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the sinks resource.
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the sinks resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the sinks resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the sinks resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the sinks resource.
    - name: bigqueryOptions
      description: |
        Optional. Options that affect sinks exporting data to BigQuery.
      value:
        usePartitionedTables: {{ usePartitionedTables }}
        usesTimestampColumnPartitioning: {{ usesTimestampColumnPartitioning }}
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of this sink.The maximum length of the description is 8000 characters.
    - name: destination
      value: "{{ destination }}"
      description: |
        Required. The export destination: "storage.googleapis.com/[GCS_BUCKET]" "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]" "pubsub.googleapis.com/projects/[PROJECT_ID]/topics/[TOPIC_ID]" "logging.googleapis.com/projects/[PROJECT_ID]" "logging.googleapis.com/projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]" The sink's writer_identity, set when the sink is created, must have permission to write to the destination or else the log entries are not exported. For more information, see Route logs to supported destinations (https://docs.cloud.google.com/logging/docs/export/configure_export_v2).
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. If set to true, then this sink is disabled and it does not export any log entries.
    - name: exclusions
      description: |
        Optional. Log entries that match any of these exclusion filters will not be exported.If a log entry is matched by both filter and one of exclusions it will not be exported.
      value:
        - createTime: "{{ createTime }}"
          description: "{{ description }}"
          disabled: {{ disabled }}
          filter: "{{ filter }}"
          name: "{{ name }}"
          updateTime: "{{ updateTime }}"
    - name: filter
      value: "{{ filter }}"
      description: |
        Optional. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression). The only exported log entries are those that are in the resource owning the sink and that match the filter.For example:logName="projects/[PROJECT_ID]/logs/[LOG_ID]" AND severity>=ERROR
    - name: includeChildren
      value: {{ includeChildren }}
      description: |
        Optional. This field applies only to sinks owned by organizations and folders. If the field is false, the default, only the logs owned by the sink's parent resource are available for export. If the field is true, then log entries from all the projects, folders, and billing accounts contained in the sink's parent resource are also available for export. Whether a particular log entry from the children is exported depends on the sink's filter expression.For example, if this field is true, then the filter resource.type=gce_instance would export all Compute Engine VM instance log entries from all projects in the sink's parent.To only export entries from certain child projects, filter on the project part of the log name:logName:("projects/test-project1/" OR "projects/test-project2/") AND resource.type=gce_instance
    - name: interceptChildren
      value: {{ interceptChildren }}
      description: |
        Optional. This field applies only to sinks owned by organizations and folders.When the value of 'intercept_children' is true, the following restrictions apply: The sink must have the include_children flag set to true. The sink destination must be a Cloud project.Also, the following behaviors apply: Any logs matched by the sink won't be included by non-_Required sinks owned by child resources. The sink appears in the results of a ListSinks call from a child resource if the value of the filter field in its request is either 'in_scope("ALL")' or 'in_scope("ANCESTOR")'.
    - name: name
      value: "{{ name }}"
      description: |
        Optional. The client-assigned sink identifier, unique within the project.For example: "my-syslog-errors-to-pubsub".Sink identifiers are limited to 100 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, periods.First character has to be alphanumeric.
    - name: outputVersionFormat
      value: "{{ outputVersionFormat }}"
      description: |
        Deprecated. This field is unused.
      valid_values: ['VERSION_FORMAT_UNSPECIFIED', 'V2', 'V1']
    - name: custom_writer_identity
      value: "{{ custom_writer_identity }}"
    - name: unique_writer_identity
      value: {{ unique_writer_identity }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="billing_accounts_sinks_patch"
    values={[
        { label: 'billing_accounts_sinks_patch', value: 'billing_accounts_sinks_patch' },
        { label: 'folders_sinks_patch', value: 'folders_sinks_patch' },
        { label: 'organizations_sinks_patch', value: 'organizations_sinks_patch' },
        { label: 'projects_sinks_patch', value: 'projects_sinks_patch' }
    ]}
>
<TabItem value="billing_accounts_sinks_patch">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
UPDATE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="folders_sinks_patch">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
UPDATE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="organizations_sinks_patch">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
UPDATE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="projects_sinks_patch">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
UPDATE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="billing_accounts_sinks_update"
    values={[
        { label: 'billing_accounts_sinks_update', value: 'billing_accounts_sinks_update' },
        { label: 'folders_sinks_update', value: 'folders_sinks_update' },
        { label: 'organizations_sinks_update', value: 'organizations_sinks_update' },
        { label: 'projects_sinks_update', value: 'projects_sinks_update' },
        { label: 'sinks_update', value: 'sinks_update' }
    ]}
>
<TabItem value="billing_accounts_sinks_update">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
REPLACE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="folders_sinks_update">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
REPLACE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="organizations_sinks_update">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
REPLACE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="projects_sinks_update">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
REPLACE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
<TabItem value="sinks_update">

Updates a sink. This method replaces the values of the destination and filter fields of the existing sink with the corresponding values from the new sink.The updated sink might also have a new writer_identity; see the unique_writer_identity field.

```sql
REPLACE google.logging.sinks
SET 
data__bigqueryOptions = '{{ bigqueryOptions }}',
data__description = '{{ description }}',
data__destination = '{{ destination }}',
data__disabled = {{ disabled }},
data__exclusions = '{{ exclusions }}',
data__filter = '{{ filter }}',
data__includeChildren = {{ includeChildren }},
data__interceptChildren = {{ interceptChildren }},
data__name = '{{ name }}',
data__outputVersionFormat = '{{ outputVersionFormat }}'
WHERE 
sink_name = '{{ sink_name }}' --required
AND custom_writer_identity = '{{ custom_writer_identity}}'
AND unique_writer_identity = {{ unique_writer_identity}}
AND update_mask = '{{ update_mask}}'
RETURNING
name,
bigqueryOptions,
createTime,
description,
destination,
disabled,
exclusions,
filter,
includeChildren,
interceptChildren,
outputVersionFormat,
resourceName,
updateTime,
writerIdentity;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_sinks_delete"
    values={[
        { label: 'billing_accounts_sinks_delete', value: 'billing_accounts_sinks_delete' },
        { label: 'folders_sinks_delete', value: 'folders_sinks_delete' },
        { label: 'organizations_sinks_delete', value: 'organizations_sinks_delete' },
        { label: 'projects_sinks_delete', value: 'projects_sinks_delete' },
        { label: 'sinks_delete', value: 'sinks_delete' }
    ]}
>
<TabItem value="billing_accounts_sinks_delete">

Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.

```sql
DELETE FROM google.logging.sinks
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
;
```
</TabItem>
<TabItem value="folders_sinks_delete">

Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.

```sql
DELETE FROM google.logging.sinks
WHERE folders_id = '{{ folders_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_sinks_delete">

Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.

```sql
DELETE FROM google.logging.sinks
WHERE organizations_id = '{{ organizations_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
;
```
</TabItem>
<TabItem value="projects_sinks_delete">

Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.

```sql
DELETE FROM google.logging.sinks
WHERE projects_id = '{{ projects_id }}' --required
AND sinks_id = '{{ sinks_id }}' --required
;
```
</TabItem>
<TabItem value="sinks_delete">

Deletes a sink. If the sink has a unique writer_identity, then that service account is also deleted.

```sql
DELETE FROM google.logging.sinks
WHERE sink_name = '{{ sink_name }}' --required
;
```
</TabItem>
</Tabs>
