--- 
title: exclusions
hide_title: false
hide_table_of_contents: false
keywords:
  - exclusions
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the exclusions resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>exclusions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="exclusions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.exclusions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_exclusions_get"
    values={[
        { label: 'billing_accounts_exclusions_get', value: 'billing_accounts_exclusions_get' },
        { label: 'exclusions_list', value: 'exclusions_list' },
        { label: 'folders_exclusions_get', value: 'folders_exclusions_get' },
        { label: 'organizations_exclusions_get', value: 'organizations_exclusions_get' },
        { label: 'projects_exclusions_get', value: 'projects_exclusions_get' },
        { label: 'billing_accounts_exclusions_list', value: 'billing_accounts_exclusions_list' },
        { label: 'exclusions_get', value: 'exclusions_get' },
        { label: 'folders_exclusions_list', value: 'folders_exclusions_list' },
        { label: 'organizations_exclusions_list', value: 'organizations_exclusions_list' },
        { label: 'projects_exclusions_list', value: 'projects_exclusions_list' }
    ]}
>
<TabItem value="billing_accounts_exclusions_get">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="exclusions_list">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_exclusions_get">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_exclusions_get">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_exclusions_get">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_exclusions_list">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="exclusions_get">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_exclusions_list">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_exclusions_list">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_exclusions_list">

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
    <td>Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of the exclusion.This field may not be present for older exclusions.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A description of this exclusion.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td>Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity&lt;ERROR sample(insertId, 0.99)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of the exclusion.This field may not be present for older exclusions.</td>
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
    <td><a href="#billing_accounts_exclusions_get"><CopyableCode code="billing_accounts_exclusions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Gets the description of an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#exclusions_list"><CopyableCode code="exclusions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the exclusions on the _Default sink in a parent resource.</td>
</tr>
<tr>
    <td><a href="#folders_exclusions_get"><CopyableCode code="folders_exclusions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Gets the description of an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#organizations_exclusions_get"><CopyableCode code="organizations_exclusions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Gets the description of an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#projects_exclusions_get"><CopyableCode code="projects_exclusions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Gets the description of an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_exclusions_list"><CopyableCode code="billing_accounts_exclusions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the exclusions on the _Default sink in a parent resource.</td>
</tr>
<tr>
    <td><a href="#exclusions_get"><CopyableCode code="exclusions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td></td>
    <td>Gets the description of an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#folders_exclusions_list"><CopyableCode code="folders_exclusions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the exclusions on the _Default sink in a parent resource.</td>
</tr>
<tr>
    <td><a href="#organizations_exclusions_list"><CopyableCode code="organizations_exclusions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the exclusions on the _Default sink in a parent resource.</td>
</tr>
<tr>
    <td><a href="#projects_exclusions_list"><CopyableCode code="projects_exclusions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the exclusions on the _Default sink in a parent resource.</td>
</tr>
<tr>
    <td><a href="#exclusions_create"><CopyableCode code="exclusions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td></td>
    <td>Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_exclusions_create"><CopyableCode code="billing_accounts_exclusions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a></td>
    <td></td>
    <td>Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.</td>
</tr>
<tr>
    <td><a href="#folders_exclusions_create"><CopyableCode code="folders_exclusions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td></td>
    <td>Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.</td>
</tr>
<tr>
    <td><a href="#organizations_exclusions_create"><CopyableCode code="organizations_exclusions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td></td>
    <td>Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.</td>
</tr>
<tr>
    <td><a href="#projects_exclusions_create"><CopyableCode code="projects_exclusions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td>Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_exclusions_patch"><CopyableCode code="billing_accounts_exclusions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Changes one or more properties of an existing exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#folders_exclusions_patch"><CopyableCode code="folders_exclusions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Changes one or more properties of an existing exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#organizations_exclusions_patch"><CopyableCode code="organizations_exclusions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Changes one or more properties of an existing exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#projects_exclusions_patch"><CopyableCode code="projects_exclusions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Changes one or more properties of an existing exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#exclusions_patch"><CopyableCode code="exclusions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Changes one or more properties of an existing exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_exclusions_delete"><CopyableCode code="billing_accounts_exclusions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Deletes an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#folders_exclusions_delete"><CopyableCode code="folders_exclusions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Deletes an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#organizations_exclusions_delete"><CopyableCode code="organizations_exclusions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Deletes an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#projects_exclusions_delete"><CopyableCode code="projects_exclusions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-exclusions_id"><code>exclusions_id</code></a></td>
    <td></td>
    <td>Deletes an exclusion in the _Default sink.</td>
</tr>
<tr>
    <td><a href="#exclusions_delete"><CopyableCode code="exclusions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td></td>
    <td>Deletes an exclusion in the _Default sink.</td>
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
<tr id="parameter-exclusions_id">
    <td><CopyableCode code="exclusions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: exclusionsId)</td>
</tr>
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="billing_accounts_exclusions_get"
    values={[
        { label: 'billing_accounts_exclusions_get', value: 'billing_accounts_exclusions_get' },
        { label: 'exclusions_list', value: 'exclusions_list' },
        { label: 'folders_exclusions_get', value: 'folders_exclusions_get' },
        { label: 'organizations_exclusions_get', value: 'organizations_exclusions_get' },
        { label: 'projects_exclusions_get', value: 'projects_exclusions_get' },
        { label: 'billing_accounts_exclusions_list', value: 'billing_accounts_exclusions_list' },
        { label: 'exclusions_get', value: 'exclusions_get' },
        { label: 'folders_exclusions_list', value: 'folders_exclusions_list' },
        { label: 'organizations_exclusions_list', value: 'organizations_exclusions_list' },
        { label: 'projects_exclusions_list', value: 'projects_exclusions_list' }
    ]}
>
<TabItem value="billing_accounts_exclusions_get">

Gets the description of an exclusion in the _Default sink.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND exclusions_id = '{{ exclusions_id }}' -- required
;
```
</TabItem>
<TabItem value="exclusions_list">

Lists all the exclusions on the _Default sink in a parent resource.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="folders_exclusions_get">

Gets the description of an exclusion in the _Default sink.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE folders_id = '{{ folders_id }}' -- required
AND exclusions_id = '{{ exclusions_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_exclusions_get">

Gets the description of an exclusion in the _Default sink.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND exclusions_id = '{{ exclusions_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_exclusions_get">

Gets the description of an exclusion in the _Default sink.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE projects_id = '{{ projects_id }}' -- required
AND exclusions_id = '{{ exclusions_id }}' -- required
;
```
</TabItem>
<TabItem value="billing_accounts_exclusions_list">

Lists all the exclusions on the _Default sink in a parent resource.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="exclusions_get">

Gets the description of an exclusion in the _Default sink.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE name = '{{ name }}' -- required
;
```
</TabItem>
<TabItem value="folders_exclusions_list">

Lists all the exclusions on the _Default sink in a parent resource.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_exclusions_list">

Lists all the exclusions on the _Default sink in a parent resource.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_exclusions_list">

Lists all the exclusions on the _Default sink in a parent resource.

```sql
SELECT
name,
createTime,
description,
disabled,
filter,
updateTime
FROM google.logging.exclusions
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="exclusions_create"
    values={[
        { label: 'exclusions_create', value: 'exclusions_create' },
        { label: 'billing_accounts_exclusions_create', value: 'billing_accounts_exclusions_create' },
        { label: 'folders_exclusions_create', value: 'folders_exclusions_create' },
        { label: 'organizations_exclusions_create', value: 'organizations_exclusions_create' },
        { label: 'projects_exclusions_create', value: 'projects_exclusions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="exclusions_create">

Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.

```sql
INSERT INTO google.logging.exclusions (
data__description,
data__disabled,
data__filter,
data__name,
parent_type,
parent
)
SELECT 
'{{ description }}',
{{ disabled }},
'{{ filter }}',
'{{ name }}',
'{{ parent_type }}',
'{{ parent }}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime
;
```
</TabItem>
<TabItem value="billing_accounts_exclusions_create">

Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.

```sql
INSERT INTO google.logging.exclusions (
data__description,
data__disabled,
data__filter,
data__name,
billing_accounts_id
)
SELECT 
'{{ description }}',
{{ disabled }},
'{{ filter }}',
'{{ name }}',
'{{ billing_accounts_id }}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime
;
```
</TabItem>
<TabItem value="folders_exclusions_create">

Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.

```sql
INSERT INTO google.logging.exclusions (
data__description,
data__disabled,
data__filter,
data__name,
folders_id
)
SELECT 
'{{ description }}',
{{ disabled }},
'{{ filter }}',
'{{ name }}',
'{{ folders_id }}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime
;
```
</TabItem>
<TabItem value="organizations_exclusions_create">

Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.

```sql
INSERT INTO google.logging.exclusions (
data__description,
data__disabled,
data__filter,
data__name,
organizations_id
)
SELECT 
'{{ description }}',
{{ disabled }},
'{{ filter }}',
'{{ name }}',
'{{ organizations_id }}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime
;
```
</TabItem>
<TabItem value="projects_exclusions_create">

Creates a new exclusion in the _Default sink in a specified parent resource. Only log entries belonging to that resource can be excluded. You can have up to 10 exclusions in a resource.

```sql
INSERT INTO google.logging.exclusions (
data__description,
data__disabled,
data__filter,
data__name,
projects_id
)
SELECT 
'{{ description }}',
{{ disabled }},
'{{ filter }}',
'{{ name }}',
'{{ projects_id }}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: exclusions
  props:
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the exclusions resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the exclusions resource.
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the exclusions resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the exclusions resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the exclusions resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the exclusions resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A description of this exclusion.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. If set to True, then this exclusion is disabled and it does not exclude any log entries. You can update an exclusion to change the value of this field.
    - name: filter
      value: "{{ filter }}"
      description: |
        Required. An advanced logs filter (https://docs.cloud.google.com/logging/docs/view/building-queries#queries-by-expression) that matches the log entries to be excluded. By using the sample function (https://docs.cloud.google.com/logging/docs/view/logging-query-language#sample), you can exclude less than 100% of the matching log entries.For example, the following query matches 99% of low-severity log entries from Google Cloud Storage buckets:resource.type=gcs_bucket severity<ERROR sample(insertId, 0.99)
    - name: name
      value: "{{ name }}"
      description: |
        Optional. A client-assigned identifier, such as "load-balancer-exclusion". Identifiers are limited to 100 characters and can include only letters, digits, underscores, hyphens, and periods. First character has to be alphanumeric.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="billing_accounts_exclusions_patch"
    values={[
        { label: 'billing_accounts_exclusions_patch', value: 'billing_accounts_exclusions_patch' },
        { label: 'folders_exclusions_patch', value: 'folders_exclusions_patch' },
        { label: 'organizations_exclusions_patch', value: 'organizations_exclusions_patch' },
        { label: 'projects_exclusions_patch', value: 'projects_exclusions_patch' },
        { label: 'exclusions_patch', value: 'exclusions_patch' }
    ]}
>
<TabItem value="billing_accounts_exclusions_patch">

Changes one or more properties of an existing exclusion in the _Default sink.

```sql
UPDATE google.logging.exclusions
SET 
data__description = '{{ description }}',
data__disabled = {{ disabled }},
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
billing_accounts_id = '{{ billing_accounts_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime;
```
</TabItem>
<TabItem value="folders_exclusions_patch">

Changes one or more properties of an existing exclusion in the _Default sink.

```sql
UPDATE google.logging.exclusions
SET 
data__description = '{{ description }}',
data__disabled = {{ disabled }},
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime;
```
</TabItem>
<TabItem value="organizations_exclusions_patch">

Changes one or more properties of an existing exclusion in the _Default sink.

```sql
UPDATE google.logging.exclusions
SET 
data__description = '{{ description }}',
data__disabled = {{ disabled }},
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime;
```
</TabItem>
<TabItem value="projects_exclusions_patch">

Changes one or more properties of an existing exclusion in the _Default sink.

```sql
UPDATE google.logging.exclusions
SET 
data__description = '{{ description }}',
data__disabled = {{ disabled }},
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime;
```
</TabItem>
<TabItem value="exclusions_patch">

Changes one or more properties of an existing exclusion in the _Default sink.

```sql
UPDATE google.logging.exclusions
SET 
data__description = '{{ description }}',
data__disabled = {{ disabled }},
data__filter = '{{ filter }}',
data__name = '{{ name }}'
WHERE 
name = '{{ name }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
disabled,
filter,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_exclusions_delete"
    values={[
        { label: 'billing_accounts_exclusions_delete', value: 'billing_accounts_exclusions_delete' },
        { label: 'folders_exclusions_delete', value: 'folders_exclusions_delete' },
        { label: 'organizations_exclusions_delete', value: 'organizations_exclusions_delete' },
        { label: 'projects_exclusions_delete', value: 'projects_exclusions_delete' },
        { label: 'exclusions_delete', value: 'exclusions_delete' }
    ]}
>
<TabItem value="billing_accounts_exclusions_delete">

Deletes an exclusion in the _Default sink.

```sql
DELETE FROM google.logging.exclusions
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
;
```
</TabItem>
<TabItem value="folders_exclusions_delete">

Deletes an exclusion in the _Default sink.

```sql
DELETE FROM google.logging.exclusions
WHERE folders_id = '{{ folders_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_exclusions_delete">

Deletes an exclusion in the _Default sink.

```sql
DELETE FROM google.logging.exclusions
WHERE organizations_id = '{{ organizations_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
;
```
</TabItem>
<TabItem value="projects_exclusions_delete">

Deletes an exclusion in the _Default sink.

```sql
DELETE FROM google.logging.exclusions
WHERE projects_id = '{{ projects_id }}' --required
AND exclusions_id = '{{ exclusions_id }}' --required
;
```
</TabItem>
<TabItem value="exclusions_delete">

Deletes an exclusion in the _Default sink.

```sql
DELETE FROM google.logging.exclusions
WHERE name = '{{ name }}' --required
;
```
</TabItem>
</Tabs>
