--- 
title: views
hide_title: false
hide_table_of_contents: false
keywords:
  - views
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the views resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>views</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="views" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.views" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_get"
    values={[
        { label: 'billing_accounts_locations_buckets_views_get', value: 'billing_accounts_locations_buckets_views_get' },
        { label: 'folders_locations_buckets_views_get', value: 'folders_locations_buckets_views_get' },
        { label: 'organizations_locations_buckets_views_get', value: 'organizations_locations_buckets_views_get' },
        { label: 'projects_locations_buckets_views_get', value: 'projects_locations_buckets_views_get' },
        { label: 'billing_accounts_locations_buckets_views_list', value: 'billing_accounts_locations_buckets_views_list' },
        { label: 'folders_locations_buckets_views_list', value: 'folders_locations_buckets_views_list' },
        { label: 'organizations_locations_buckets_views_list', value: 'organizations_locations_buckets_views_list' },
        { label: 'projects_locations_buckets_views_list', value: 'projects_locations_buckets_views_list' },
        { label: 'locations_buckets_views_list', value: 'locations_buckets_views_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_get">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_views_get">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_views_get">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_views_get">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_locations_buckets_views_list">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_views_list">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_views_list">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_views_list">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="locations_buckets_views_list">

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
    <td>Output only. The resource name of the view.For example:projects/my-project/locations/global/buckets/my-bucket/views/my-view</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the view.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Describes this view.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the view.</td>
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
    <td><a href="#billing_accounts_locations_buckets_views_get"><CopyableCode code="billing_accounts_locations_buckets_views_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets a view on a log bucket.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_get"><CopyableCode code="folders_locations_buckets_views_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets a view on a log bucket.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_get"><CopyableCode code="organizations_locations_buckets_views_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets a view on a log bucket.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_get"><CopyableCode code="projects_locations_buckets_views_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Gets a view on a log bucket.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_views_list"><CopyableCode code="billing_accounts_locations_buckets_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists views on a log bucket.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_list"><CopyableCode code="folders_locations_buckets_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists views on a log bucket.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_list"><CopyableCode code="organizations_locations_buckets_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists views on a log bucket.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_list"><CopyableCode code="projects_locations_buckets_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists views on a log bucket.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_views_list"><CopyableCode code="locations_buckets_views_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists views on a log bucket.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_views_create"><CopyableCode code="billing_accounts_locations_buckets_views_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-view_id"><code>view_id</code></a></td>
    <td>Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_create"><CopyableCode code="folders_locations_buckets_views_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-view_id"><code>view_id</code></a></td>
    <td>Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_create"><CopyableCode code="organizations_locations_buckets_views_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-view_id"><code>view_id</code></a></td>
    <td>Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_create"><CopyableCode code="projects_locations_buckets_views_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-view_id"><code>view_id</code></a></td>
    <td>Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_views_create"><CopyableCode code="locations_buckets_views_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-view_id"><code>view_id</code></a></td>
    <td>Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_views_patch"><CopyableCode code="billing_accounts_locations_buckets_views_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_patch"><CopyableCode code="folders_locations_buckets_views_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_patch"><CopyableCode code="organizations_locations_buckets_views_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_patch"><CopyableCode code="projects_locations_buckets_views_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_views_delete"><CopyableCode code="billing_accounts_locations_buckets_views_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_delete"><CopyableCode code="folders_locations_buckets_views_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_delete"><CopyableCode code="organizations_locations_buckets_views_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_delete"><CopyableCode code="projects_locations_buckets_views_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td></td>
    <td>Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.</td>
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
<tr id="parameter-views_id">
    <td><CopyableCode code="views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: viewsId)</td>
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
<tr id="parameter-view_id">
    <td><CopyableCode code="view_id" /></td>
    <td><code>string</code></td>
    <td> (wire: viewId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_get"
    values={[
        { label: 'billing_accounts_locations_buckets_views_get', value: 'billing_accounts_locations_buckets_views_get' },
        { label: 'folders_locations_buckets_views_get', value: 'folders_locations_buckets_views_get' },
        { label: 'organizations_locations_buckets_views_get', value: 'organizations_locations_buckets_views_get' },
        { label: 'projects_locations_buckets_views_get', value: 'projects_locations_buckets_views_get' },
        { label: 'billing_accounts_locations_buckets_views_list', value: 'billing_accounts_locations_buckets_views_list' },
        { label: 'folders_locations_buckets_views_list', value: 'folders_locations_buckets_views_list' },
        { label: 'organizations_locations_buckets_views_list', value: 'organizations_locations_buckets_views_list' },
        { label: 'projects_locations_buckets_views_list', value: 'projects_locations_buckets_views_list' },
        { label: 'locations_buckets_views_list', value: 'locations_buckets_views_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_get">

Gets a view on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_get">

Gets a view on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_get">

Gets a view on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_get">

Gets a view on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
;
```
</TabItem>
<TabItem value="billing_accounts_locations_buckets_views_list">

Lists views on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_list">

Lists views on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_list">

Lists views on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_list">

Lists views on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="locations_buckets_views_list">

Lists views on a log bucket.

```sql
SELECT
name,
createTime,
description,
filter,
updateTime
FROM google.logging.views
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
    defaultValue="billing_accounts_locations_buckets_views_create"
    values={[
        { label: 'billing_accounts_locations_buckets_views_create', value: 'billing_accounts_locations_buckets_views_create' },
        { label: 'folders_locations_buckets_views_create', value: 'folders_locations_buckets_views_create' },
        { label: 'organizations_locations_buckets_views_create', value: 'organizations_locations_buckets_views_create' },
        { label: 'projects_locations_buckets_views_create', value: 'projects_locations_buckets_views_create' },
        { label: 'locations_buckets_views_create', value: 'locations_buckets_views_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_create">

Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.

```sql
INSERT INTO google.logging.views (
data__description,
data__filter,
billing_accounts_id,
locations_id,
buckets_id,
view_id
)
SELECT 
'{{ description }}',
'{{ filter }}',
'{{ billing_accounts_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ view_id }}'
RETURNING
name,
createTime,
description,
filter,
updateTime
;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_create">

Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.

```sql
INSERT INTO google.logging.views (
data__description,
data__filter,
folders_id,
locations_id,
buckets_id,
view_id
)
SELECT 
'{{ description }}',
'{{ filter }}',
'{{ folders_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ view_id }}'
RETURNING
name,
createTime,
description,
filter,
updateTime
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_create">

Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.

```sql
INSERT INTO google.logging.views (
data__description,
data__filter,
organizations_id,
locations_id,
buckets_id,
view_id
)
SELECT 
'{{ description }}',
'{{ filter }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ view_id }}'
RETURNING
name,
createTime,
description,
filter,
updateTime
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_create">

Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.

```sql
INSERT INTO google.logging.views (
data__description,
data__filter,
projects_id,
locations_id,
buckets_id,
view_id
)
SELECT 
'{{ description }}',
'{{ filter }}',
'{{ projects_id }}',
'{{ locations_id }}',
'{{ buckets_id }}',
'{{ view_id }}'
RETURNING
name,
createTime,
description,
filter,
updateTime
;
```
</TabItem>
<TabItem value="locations_buckets_views_create">

Creates a view over log entries in a log bucket. A bucket may contain a maximum of 30 views.

```sql
INSERT INTO google.logging.views (
data__description,
data__filter,
parent_type,
parent,
view_id
)
SELECT 
'{{ description }}',
'{{ filter }}',
'{{ parent_type }}',
'{{ parent }}',
'{{ view_id }}'
RETURNING
name,
createTime,
description,
filter,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: views
  props:
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the views resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the views resource.
    - name: buckets_id
      value: "{{ buckets_id }}"
      description: Required parameter for the views resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the views resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the views resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the views resource.
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the views resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the views resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Describes this view.
    - name: filter
      value: "{{ filter }}"
      description: |
        Optional. Filter that restricts which log entries in a bucket are visible in this view.Filters must be logical conjunctions that use the AND operator, and they can use any of the following qualifiers: SOURCE(), which specifies a project, folder, organization, or billing account of origin. resource.type, which specifies the resource type. LOG_ID(), which identifies the log.They can also use the negations of these qualifiers with the NOT operator.For example:SOURCE("projects/myproject") AND resource.type = "gce_instance" AND NOT LOG_ID("stdout")
    - name: view_id
      value: "{{ view_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_patch"
    values={[
        { label: 'billing_accounts_locations_buckets_views_patch', value: 'billing_accounts_locations_buckets_views_patch' },
        { label: 'folders_locations_buckets_views_patch', value: 'folders_locations_buckets_views_patch' },
        { label: 'organizations_locations_buckets_views_patch', value: 'organizations_locations_buckets_views_patch' },
        { label: 'projects_locations_buckets_views_patch', value: 'projects_locations_buckets_views_patch' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_patch">

Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.

```sql
UPDATE google.logging.views
SET 
data__description = '{{ description }}',
data__filter = '{{ filter }}'
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
filter,
updateTime;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_patch">

Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.

```sql
UPDATE google.logging.views
SET 
data__description = '{{ description }}',
data__filter = '{{ filter }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
filter,
updateTime;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_patch">

Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.

```sql
UPDATE google.logging.views
SET 
data__description = '{{ description }}',
data__filter = '{{ filter }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
filter,
updateTime;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_patch">

Updates a view on a log bucket. This method replaces the value of the filter field from the existing view with the corresponding value from the new view. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can update the view. If this occurs, please try again in a few minutes.

```sql
UPDATE google.logging.views
SET 
data__description = '{{ description }}',
data__filter = '{{ filter }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
filter,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_delete"
    values={[
        { label: 'billing_accounts_locations_buckets_views_delete', value: 'billing_accounts_locations_buckets_views_delete' },
        { label: 'folders_locations_buckets_views_delete', value: 'folders_locations_buckets_views_delete' },
        { label: 'organizations_locations_buckets_views_delete', value: 'organizations_locations_buckets_views_delete' },
        { label: 'projects_locations_buckets_views_delete', value: 'projects_locations_buckets_views_delete' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_delete">

Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.

```sql
DELETE FROM google.logging.views
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_delete">

Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.

```sql
DELETE FROM google.logging.views
WHERE folders_id = '{{ folders_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_delete">

Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.

```sql
DELETE FROM google.logging.views
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_delete">

Deletes a view on a log bucket. If an UNAVAILABLE error is returned, this indicates that system is not in a state where it can delete the view. If this occurs, please try again in a few minutes.

```sql
DELETE FROM google.logging.views
WHERE projects_id = '{{ projects_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND buckets_id = '{{ buckets_id }}' --required
AND views_id = '{{ views_id }}' --required
;
```
</TabItem>
</Tabs>
