--- 
title: buckets
hide_title: false
hide_table_of_contents: false
keywords:
  - buckets
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the buckets resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>buckets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="buckets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.buckets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_buckets_get"
    values={[
        { label: 'billing_accounts_locations_buckets_get', value: 'billing_accounts_locations_buckets_get' },
        { label: 'folders_locations_buckets_get', value: 'folders_locations_buckets_get' },
        { label: 'organizations_locations_buckets_get', value: 'organizations_locations_buckets_get' },
        { label: 'projects_locations_buckets_get', value: 'projects_locations_buckets_get' },
        { label: 'billing_accounts_locations_buckets_list', value: 'billing_accounts_locations_buckets_list' },
        { label: 'folders_locations_buckets_list', value: 'folders_locations_buckets_list' },
        { label: 'locations_buckets_list', value: 'locations_buckets_list' },
        { label: 'organizations_locations_buckets_list', value: 'organizations_locations_buckets_list' },
        { label: 'projects_locations_buckets_list', value: 'projects_locations_buckets_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_get">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_get">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_get">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_get">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_locations_buckets_list">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_list">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_buckets_list">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_list">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_list">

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
    <td>Output only. The resource name of the bucket.For example:projects/my-project/locations/global/buckets/my-bucketFor a list of supported locations, see Supported Regions (https://docs.cloud.google.com/logging/docs/region-support)For the location of global it is unspecified where log entries are actually stored.After a bucket has been created, the location cannot be changed.</td>
</tr>
<tr>
    <td><CopyableCode code="analyticsEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.</td>
</tr>
<tr>
    <td><CopyableCode code="cmekSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed. (id: CmekSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the bucket. This is not set for any of the default buckets.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this bucket.</td>
</tr>
<tr>
    <td><CopyableCode code="indexConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of indexed fields and related configuration data.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The bucket lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="locked" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictedFields" /></td>
    <td><code>array</code></td>
    <td>Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)</td>
</tr>
<tr>
    <td><CopyableCode code="retentionDays" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the bucket.</td>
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
    <td><a href="#billing_accounts_locations_buckets_get"><CopyableCode code="billing_accounts_locations_buckets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Gets a log bucket.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_get"><CopyableCode code="folders_locations_buckets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Gets a log bucket.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_get"><CopyableCode code="organizations_locations_buckets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Gets a log bucket.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_get"><CopyableCode code="projects_locations_buckets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Gets a log bucket.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_list"><CopyableCode code="billing_accounts_locations_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log buckets.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_list"><CopyableCode code="folders_locations_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log buckets.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_list"><CopyableCode code="locations_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log buckets.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_list"><CopyableCode code="organizations_locations_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log buckets.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_list"><CopyableCode code="projects_locations_buckets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists log buckets.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_create"><CopyableCode code="billing_accounts_locations_buckets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_create"><CopyableCode code="folders_locations_buckets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_create"><CopyableCode code="locations_buckets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_create"><CopyableCode code="organizations_locations_buckets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_create"><CopyableCode code="projects_locations_buckets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_patch"><CopyableCode code="billing_accounts_locations_buckets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_patch"><CopyableCode code="folders_locations_buckets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_patch"><CopyableCode code="organizations_locations_buckets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_patch"><CopyableCode code="projects_locations_buckets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_delete"><CopyableCode code="billing_accounts_locations_buckets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_delete"><CopyableCode code="folders_locations_buckets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_delete"><CopyableCode code="organizations_locations_buckets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_delete"><CopyableCode code="projects_locations_buckets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td></td>
    <td>Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_undelete"><CopyableCode code="billing_accounts_locations_buckets_undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-billingAccountsId"><code>billingAccountsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a></td>
    <td></td>
    <td>Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_undelete"><CopyableCode code="folders_locations_buckets_undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a></td>
    <td></td>
    <td>Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_undelete"><CopyableCode code="locations_buckets_undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td></td>
    <td>Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_undelete"><CopyableCode code="organizations_locations_buckets_undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a></td>
    <td></td>
    <td>Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_undelete"><CopyableCode code="projects_locations_buckets_undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-bucketsId"><code>bucketsId</code></a></td>
    <td></td>
    <td>Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.</td>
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
<tr id="parameter-billingAccountsId">
    <td><CopyableCode code="billingAccountsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-billing_accounts_id">
    <td><CopyableCode code="billing_accounts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: billingAccountsId)</td>
</tr>
<tr id="parameter-bucketsId">
    <td><CopyableCode code="bucketsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-buckets_id">
    <td><CopyableCode code="buckets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bucketsId)</td>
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
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-bucket_id">
    <td><CopyableCode code="bucket_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bucketId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_get"
    values={[
        { label: 'billing_accounts_locations_buckets_get', value: 'billing_accounts_locations_buckets_get' },
        { label: 'folders_locations_buckets_get', value: 'folders_locations_buckets_get' },
        { label: 'organizations_locations_buckets_get', value: 'organizations_locations_buckets_get' },
        { label: 'projects_locations_buckets_get', value: 'projects_locations_buckets_get' },
        { label: 'billing_accounts_locations_buckets_list', value: 'billing_accounts_locations_buckets_list' },
        { label: 'folders_locations_buckets_list', value: 'folders_locations_buckets_list' },
        { label: 'locations_buckets_list', value: 'locations_buckets_list' },
        { label: 'organizations_locations_buckets_list', value: 'organizations_locations_buckets_list' },
        { label: 'projects_locations_buckets_list', value: 'projects_locations_buckets_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_get">

Gets a log bucket.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_get">

Gets a log bucket.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_get">

Gets a log bucket.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_get">

Gets a log bucket.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
;
```
</TabItem>
<TabItem value="billing_accounts_locations_buckets_list">

Lists log buckets.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_locations_buckets_list">

Lists log buckets.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="locations_buckets_list">

Lists log buckets.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_list">

Lists log buckets.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_buckets_list">

Lists log buckets.

```sql
SELECT
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
FROM google.logging.buckets
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_create"
    values={[
        { label: 'billing_accounts_locations_buckets_create', value: 'billing_accounts_locations_buckets_create' },
        { label: 'folders_locations_buckets_create', value: 'folders_locations_buckets_create' },
        { label: 'locations_buckets_create', value: 'locations_buckets_create' },
        { label: 'organizations_locations_buckets_create', value: 'organizations_locations_buckets_create' },
        { label: 'projects_locations_buckets_create', value: 'projects_locations_buckets_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_create">

Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets (
data__analyticsEnabled,
data__cmekSettings,
data__description,
data__indexConfigs,
data__locked,
data__restrictedFields,
data__retentionDays,
billing_accounts_id,
locations_id,
bucket_id
)
SELECT 
{{ analyticsEnabled }},
'{{ cmekSettings }}',
'{{ description }}',
'{{ indexConfigs }}',
{{ locked }},
'{{ restrictedFields }}',
{{ retentionDays }},
'{{ billing_accounts_id }}',
'{{ locations_id }}',
'{{ bucket_id }}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
;
```
</TabItem>
<TabItem value="folders_locations_buckets_create">

Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets (
data__analyticsEnabled,
data__cmekSettings,
data__description,
data__indexConfigs,
data__locked,
data__restrictedFields,
data__retentionDays,
folders_id,
locations_id,
bucket_id
)
SELECT 
{{ analyticsEnabled }},
'{{ cmekSettings }}',
'{{ description }}',
'{{ indexConfigs }}',
{{ locked }},
'{{ restrictedFields }}',
{{ retentionDays }},
'{{ folders_id }}',
'{{ locations_id }}',
'{{ bucket_id }}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
;
```
</TabItem>
<TabItem value="locations_buckets_create">

Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets (
data__analyticsEnabled,
data__cmekSettings,
data__description,
data__indexConfigs,
data__locked,
data__restrictedFields,
data__retentionDays,
parent_type,
parent,
bucket_id
)
SELECT 
{{ analyticsEnabled }},
'{{ cmekSettings }}',
'{{ description }}',
'{{ indexConfigs }}',
{{ locked }},
'{{ restrictedFields }}',
{{ retentionDays }},
'{{ parent_type }}',
'{{ parent }}',
'{{ bucket_id }}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_create">

Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets (
data__analyticsEnabled,
data__cmekSettings,
data__description,
data__indexConfigs,
data__locked,
data__restrictedFields,
data__retentionDays,
organizations_id,
locations_id,
bucket_id
)
SELECT 
{{ analyticsEnabled }},
'{{ cmekSettings }}',
'{{ description }}',
'{{ indexConfigs }}',
{{ locked }},
'{{ restrictedFields }}',
{{ retentionDays }},
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ bucket_id }}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_buckets_create">

Creates a log bucket that can be used to store log entries. After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets (
data__analyticsEnabled,
data__cmekSettings,
data__description,
data__indexConfigs,
data__locked,
data__restrictedFields,
data__retentionDays,
projects_id,
locations_id,
bucket_id
)
SELECT 
{{ analyticsEnabled }},
'{{ cmekSettings }}',
'{{ description }}',
'{{ indexConfigs }}',
{{ locked }},
'{{ restrictedFields }}',
{{ retentionDays }},
'{{ projects_id }}',
'{{ locations_id }}',
'{{ bucket_id }}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: buckets
  props:
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the buckets resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the buckets resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the buckets resource.
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the buckets resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the buckets resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the buckets resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the buckets resource.
    - name: analyticsEnabled
      value: {{ analyticsEnabled }}
      description: |
        Optional. Whether log analytics is enabled for this bucket.Once enabled, log analytics features cannot be disabled.
    - name: cmekSettings
      description: |
        Optional. The CMEK settings of the log bucket. If present, new log entries written to this log bucket are encrypted using the CMEK key provided in this configuration. If a log bucket has CMEK settings, the CMEK settings cannot be disabled later by updating the log bucket. Changing the KMS key is allowed.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
        kmsKeyVersionName: "{{ kmsKeyVersionName }}"
        name: "{{ name }}"
        serviceAccountId: "{{ serviceAccountId }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Describes this bucket.
    - name: indexConfigs
      description: |
        Optional. A list of indexed fields and related configuration data.
      value:
        - createTime: "{{ createTime }}"
          fieldPath: "{{ fieldPath }}"
          type: "{{ type }}"
    - name: locked
      value: {{ locked }}
      description: |
        Optional. Whether the bucket is locked.The retention period on a locked bucket cannot be changed. Locked buckets may only be deleted if they are empty.
    - name: restrictedFields
      value:
        - "{{ restrictedFields }}"
      description: |
        Optional. Log entry field paths that are denied access in this bucket.The following fields and their children are eligible: textPayload, jsonPayload, protoPayload, httpRequest, labels, sourceLocation.Restricting a repeated field will restrict all values. Adding a parent will block all child fields. (e.g. foo.bar will block foo.bar.baz)
    - name: retentionDays
      value: {{ retentionDays }}
      description: |
        Optional. Logs will be retained by default for this amount of time, after which they will automatically be deleted. The minimum retention period is 1 day. If this value is set to zero at bucket creation time, the default time of 30 days will be used.
    - name: bucket_id
      value: "{{ bucket_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_patch"
    values={[
        { label: 'billing_accounts_locations_buckets_patch', value: 'billing_accounts_locations_buckets_patch' },
        { label: 'folders_locations_buckets_patch', value: 'folders_locations_buckets_patch' },
        { label: 'organizations_locations_buckets_patch', value: 'organizations_locations_buckets_patch' },
        { label: 'projects_locations_buckets_patch', value: 'projects_locations_buckets_patch' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_patch">

Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets
SET 
data__analyticsEnabled = {{ analyticsEnabled }},
data__cmekSettings = '{{ cmekSettings }}',
data__description = '{{ description }}',
data__indexConfigs = '{{ indexConfigs }}',
data__locked = {{ locked }},
data__restrictedFields = '{{ restrictedFields }}',
data__retentionDays = {{ retentionDays }}
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime;
```
</TabItem>
<TabItem value="folders_locations_buckets_patch">

Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets
SET 
data__analyticsEnabled = {{ analyticsEnabled }},
data__cmekSettings = '{{ cmekSettings }}',
data__description = '{{ description }}',
data__indexConfigs = '{{ indexConfigs }}',
data__locked = {{ locked }},
data__restrictedFields = '{{ restrictedFields }}',
data__retentionDays = {{ retentionDays }}
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime;
```
</TabItem>
<TabItem value="organizations_locations_buckets_patch">

Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets
SET 
data__analyticsEnabled = {{ analyticsEnabled }},
data__cmekSettings = '{{ cmekSettings }}',
data__description = '{{ description }}',
data__indexConfigs = '{{ indexConfigs }}',
data__locked = {{ locked }},
data__restrictedFields = '{{ restrictedFields }}',
data__retentionDays = {{ retentionDays }}
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_buckets_patch">

Updates a log bucket.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets
SET 
data__analyticsEnabled = {{ analyticsEnabled }},
data__cmekSettings = '{{ cmekSettings }}',
data__description = '{{ description }}',
data__indexConfigs = '{{ indexConfigs }}',
data__locked = {{ locked }},
data__restrictedFields = '{{ restrictedFields }}',
data__retentionDays = {{ retentionDays }}
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
analyticsEnabled,
cmekSettings,
createTime,
description,
indexConfigs,
lifecycleState,
locked,
restrictedFields,
retentionDays,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_delete"
    values={[
        { label: 'billing_accounts_locations_buckets_delete', value: 'billing_accounts_locations_buckets_delete' },
        { label: 'folders_locations_buckets_delete', value: 'folders_locations_buckets_delete' },
        { label: 'organizations_locations_buckets_delete', value: 'organizations_locations_buckets_delete' },
        { label: 'projects_locations_buckets_delete', value: 'projects_locations_buckets_delete' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_delete">

Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.

```sql
DELETE FROM google.logging.buckets
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_delete">

Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.

```sql
DELETE FROM google.logging.buckets
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_delete">

Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.

```sql
DELETE FROM google.logging.buckets
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_delete">

Deletes a log bucket.Changes the bucket's lifecycle_state to the DELETE_REQUESTED state. After 7 days, the bucket will be purged and all log entries in the bucket will be permanently deleted.

```sql
DELETE FROM google.logging.buckets
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="billing_accounts_locations_buckets_undelete"
    values={[
        { label: 'billing_accounts_locations_buckets_undelete', value: 'billing_accounts_locations_buckets_undelete' },
        { label: 'folders_locations_buckets_undelete', value: 'folders_locations_buckets_undelete' },
        { label: 'locations_buckets_undelete', value: 'locations_buckets_undelete' },
        { label: 'organizations_locations_buckets_undelete', value: 'organizations_locations_buckets_undelete' },
        { label: 'projects_locations_buckets_undelete', value: 'projects_locations_buckets_undelete' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_undelete">

Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.

```sql
EXEC google.logging.buckets.billing_accounts_locations_buckets_undelete 
@billingAccountsId='{{ billingAccountsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_undelete">

Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.

```sql
EXEC google.logging.buckets.folders_locations_buckets_undelete 
@foldersId='{{ foldersId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required
;
```
</TabItem>
<TabItem value="locations_buckets_undelete">

Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.

```sql
EXEC google.logging.buckets.locations_buckets_undelete 
@name='{{ name }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_undelete">

Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.

```sql
EXEC google.logging.buckets.organizations_locations_buckets_undelete 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_undelete">

Undeletes a log bucket. A bucket that has been deleted can be undeleted within the grace period of 7 days.

```sql
EXEC google.logging.buckets.projects_locations_buckets_undelete 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@bucketsId='{{ bucketsId }}' --required
;
```
</TabItem>
</Tabs>
