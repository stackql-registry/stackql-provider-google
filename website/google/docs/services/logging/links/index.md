--- 
title: links
hide_title: false
hide_table_of_contents: false
keywords:
  - links
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the links resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>links</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="links" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.links" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_buckets_links_get"
    values={[
        { label: 'billing_accounts_locations_buckets_links_get', value: 'billing_accounts_locations_buckets_links_get' },
        { label: 'folders_locations_buckets_links_get', value: 'folders_locations_buckets_links_get' },
        { label: 'organizations_locations_buckets_links_get', value: 'organizations_locations_buckets_links_get' },
        { label: 'projects_locations_buckets_links_get', value: 'projects_locations_buckets_links_get' },
        { label: 'billing_accounts_locations_buckets_links_list', value: 'billing_accounts_locations_buckets_links_list' },
        { label: 'folders_locations_buckets_links_list', value: 'folders_locations_buckets_links_list' },
        { label: 'organizations_locations_buckets_links_list', value: 'organizations_locations_buckets_links_list' },
        { label: 'projects_locations_buckets_links_list', value: 'projects_locations_buckets_links_list' },
        { label: 'locations_buckets_links_list', value: 'locations_buckets_links_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_links_get">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_links_get">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_links_get">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_links_get">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_locations_buckets_links_list">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_links_list">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_links_list">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_links_list">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_buckets_links_list">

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
    <td>Output only. The resource name of the link. The name can have up to 100 characters. A valid link id (at the end of the link name) must only have alphanumeric characters and underscores within it. "projects/[PROJECT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "organizations/[ORGANIZATION_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "billingAccounts/[BILLING_ACCOUNT_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" "folders/[FOLDER_ID]/locations/[LOCATION_ID]/buckets/[BUCKET_ID]/links/[LINK_ID]" For example:`projects/my-project/locations/global/buckets/my-bucket/links/my_link</td>
</tr>
<tr>
    <td><CopyableCode code="bigqueryDataset" /></td>
    <td><code>object</code></td>
    <td>Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket. (id: BigQueryDataset)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the link.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this link.The maximum length of the description is 8000 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource lifecycle state. (LIFECYCLE_STATE_UNSPECIFIED, ACTIVE, DELETE_REQUESTED, UPDATING, CREATING, FAILED)</td>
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
    <td><a href="#billing_accounts_locations_buckets_links_get"><CopyableCode code="billing_accounts_locations_buckets_links_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Gets a link.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_links_get"><CopyableCode code="folders_locations_buckets_links_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Gets a link.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_links_get"><CopyableCode code="organizations_locations_buckets_links_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Gets a link.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_links_get"><CopyableCode code="projects_locations_buckets_links_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Gets a link.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_links_list"><CopyableCode code="billing_accounts_locations_buckets_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists links.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_links_list"><CopyableCode code="folders_locations_buckets_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists links.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_links_list"><CopyableCode code="organizations_locations_buckets_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists links.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_links_list"><CopyableCode code="projects_locations_buckets_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists links.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_links_list"><CopyableCode code="locations_buckets_links_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists links.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_links_create"><CopyableCode code="billing_accounts_locations_buckets_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-link_id"><code>link_id</code></a></td>
    <td>Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_links_create"><CopyableCode code="folders_locations_buckets_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-link_id"><code>link_id</code></a></td>
    <td>Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_links_create"><CopyableCode code="organizations_locations_buckets_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-link_id"><code>link_id</code></a></td>
    <td>Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_links_create"><CopyableCode code="projects_locations_buckets_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-link_id"><code>link_id</code></a></td>
    <td>Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_links_create"><CopyableCode code="locations_buckets_links_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-link_id"><code>link_id</code></a></td>
    <td>Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_links_delete"><CopyableCode code="billing_accounts_locations_buckets_links_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Deletes a link. This will also delete the corresponding BigQuery linked dataset.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_links_delete"><CopyableCode code="folders_locations_buckets_links_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Deletes a link. This will also delete the corresponding BigQuery linked dataset.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_links_delete"><CopyableCode code="organizations_locations_buckets_links_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Deletes a link. This will also delete the corresponding BigQuery linked dataset.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_links_delete"><CopyableCode code="projects_locations_buckets_links_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-links_id"><code>links_id</code></a></td>
    <td></td>
    <td>Deletes a link. This will also delete the corresponding BigQuery linked dataset.</td>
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
<tr id="parameter-buckets_id">
    <td><CopyableCode code="buckets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bucketsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-links_id">
    <td><CopyableCode code="links_id" /></td>
    <td><code>string</code></td>
    <td> (wire: linksId)</td>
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
<tr id="parameter-link_id">
    <td><CopyableCode code="link_id" /></td>
    <td><code>string</code></td>
    <td> (wire: linkId)</td>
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
    defaultValue="billing_accounts_locations_buckets_links_get"
    values={[
        { label: 'billing_accounts_locations_buckets_links_get', value: 'billing_accounts_locations_buckets_links_get' },
        { label: 'folders_locations_buckets_links_get', value: 'folders_locations_buckets_links_get' },
        { label: 'organizations_locations_buckets_links_get', value: 'organizations_locations_buckets_links_get' },
        { label: 'projects_locations_buckets_links_get', value: 'projects_locations_buckets_links_get' },
        { label: 'billing_accounts_locations_buckets_links_list', value: 'billing_accounts_locations_buckets_links_list' },
        { label: 'folders_locations_buckets_links_list', value: 'folders_locations_buckets_links_list' },
        { label: 'organizations_locations_buckets_links_list', value: 'organizations_locations_buckets_links_list' },
        { label: 'projects_locations_buckets_links_list', value: 'projects_locations_buckets_links_list' },
        { label: 'locations_buckets_links_list', value: 'locations_buckets_links_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_links_get">

Gets a link.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND links_id = '{{ links_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_links_get">

Gets a link.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND links_id = '{{ links_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_links_get">

Gets a link.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND links_id = '{{ links_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_links_get">

Gets a link.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND links_id = '{{ links_id }}' -- required
;
```
</TabItem>
<TabItem value="billing_accounts_locations_buckets_links_list">

Lists links.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_locations_buckets_links_list">

Lists links.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_links_list">

Lists links.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_buckets_links_list">

Lists links.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="locations_buckets_links_list">

Lists links.

```sql
SELECT
name,
bigqueryDataset,
createTime,
description,
lifecycleState
FROM google.logging.links
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_links_create"
    values={[
        { label: 'billing_accounts_locations_buckets_links_create', value: 'billing_accounts_locations_buckets_links_create' },
        { label: 'folders_locations_buckets_links_create', value: 'folders_locations_buckets_links_create' },
        { label: 'organizations_locations_buckets_links_create', value: 'organizations_locations_buckets_links_create' },
        { label: 'projects_locations_buckets_links_create', value: 'projects_locations_buckets_links_create' },
        { label: 'locations_buckets_links_create', value: 'locations_buckets_links_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_links_create">

Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.

```sql
INSERT INTO google.logging.links (
data__bigqueryDataset,
data__description,
billing_accounts_id,
locations_id,
buckets_id,
link_id
)
SELECT 
'{{ bigqueryDataset }}',
'{{ description }}',
'{{ billing_accounts_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ link_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="folders_locations_buckets_links_create">

Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.

```sql
INSERT INTO google.logging.links (
data__bigqueryDataset,
data__description,
folders_id,
locations_id,
buckets_id,
link_id
)
SELECT 
'{{ bigqueryDataset }}',
'{{ description }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ link_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_links_create">

Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.

```sql
INSERT INTO google.logging.links (
data__bigqueryDataset,
data__description,
organizations_id,
locations_id,
buckets_id,
link_id
)
SELECT 
'{{ bigqueryDataset }}',
'{{ description }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ link_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_buckets_links_create">

Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.

```sql
INSERT INTO google.logging.links (
data__bigqueryDataset,
data__description,
projects_id,
locations_id,
buckets_id,
link_id
)
SELECT 
'{{ bigqueryDataset }}',
'{{ description }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ link_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="locations_buckets_links_create">

Asynchronously creates a linked dataset in BigQuery which makes it possible to use BigQuery to read the logs stored in the log bucket. A log bucket may currently only contain one link.

```sql
INSERT INTO google.logging.links (
data__bigqueryDataset,
data__description,
parent_type,
parent,
link_id
)
SELECT 
'{{ bigqueryDataset }}',
'{{ description }}',
'{{ parent_type }}',
'{{ parent }}',
'{{ link_id }}'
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
- name: links
  props:
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the links resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the links resource.
    - name: buckets_id
      value: "{{ buckets_id }}"
      description: Required parameter for the links resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the links resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the links resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the links resource.
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the links resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the links resource.
    - name: bigqueryDataset
      description: |
        Optional. The information of a BigQuery Dataset. When a link is created, a BigQuery dataset is created along with it, in the same project as the LogBucket it's linked to. This dataset will also have BigQuery Views corresponding to the LogViews in the bucket.
      value:
        datasetId: "{{ datasetId }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Describes this link.The maximum length of the description is 8000 characters.
    - name: link_id
      value: "{{ link_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_links_delete"
    values={[
        { label: 'billing_accounts_locations_buckets_links_delete', value: 'billing_accounts_locations_buckets_links_delete' },
        { label: 'folders_locations_buckets_links_delete', value: 'folders_locations_buckets_links_delete' },
        { label: 'organizations_locations_buckets_links_delete', value: 'organizations_locations_buckets_links_delete' },
        { label: 'projects_locations_buckets_links_delete', value: 'projects_locations_buckets_links_delete' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_links_delete">

Deletes a link. This will also delete the corresponding BigQuery linked dataset.

```sql
DELETE FROM google.logging.links
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND links_id = '{{ links_id }}' --required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_links_delete">

Deletes a link. This will also delete the corresponding BigQuery linked dataset.

```sql
DELETE FROM google.logging.links
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND links_id = '{{ links_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_links_delete">

Deletes a link. This will also delete the corresponding BigQuery linked dataset.

```sql
DELETE FROM google.logging.links
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND links_id = '{{ links_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_links_delete">

Deletes a link. This will also delete the corresponding BigQuery linked dataset.

```sql
DELETE FROM google.logging.links
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND links_id = '{{ links_id }}' --required
;
```
</TabItem>
</Tabs>
