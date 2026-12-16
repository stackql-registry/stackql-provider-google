--- 
title: logs
hide_title: false
hide_table_of_contents: false
keywords:
  - logs
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the logs resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>logs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="logs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.logs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_logs_list"
    values={[
        { label: 'billing_accounts_locations_buckets_views_logs_list', value: 'billing_accounts_locations_buckets_views_logs_list' },
        { label: 'folders_locations_buckets_views_logs_list', value: 'folders_locations_buckets_views_logs_list' },
        { label: 'organizations_locations_buckets_views_logs_list', value: 'organizations_locations_buckets_views_logs_list' },
        { label: 'projects_locations_buckets_views_logs_list', value: 'projects_locations_buckets_views_logs_list' },
        { label: 'logs_list', value: 'logs_list' },
        { label: 'billing_accounts_logs_list', value: 'billing_accounts_logs_list' },
        { label: 'folders_logs_list', value: 'folders_logs_list' },
        { label: 'organizations_logs_list', value: 'organizations_logs_list' },
        { label: 'projects_logs_list', value: 'projects_logs_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_buckets_views_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_buckets_views_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_buckets_views_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="billing_accounts_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="folders_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>
</TabItem>
<TabItem value="projects_logs_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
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
    <td><a href="#billing_accounts_locations_buckets_views_logs_list"><CopyableCode code="billing_accounts_locations_buckets_views_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_views_logs_list"><CopyableCode code="folders_locations_buckets_views_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_views_logs_list"><CopyableCode code="organizations_locations_buckets_views_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_views_logs_list"><CopyableCode code="projects_locations_buckets_views_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a>, <a href="#parameter-views_id"><code>views_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#logs_list"><CopyableCode code="logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_logs_list"><CopyableCode code="billing_accounts_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#folders_logs_list"><CopyableCode code="folders_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#organizations_logs_list"><CopyableCode code="organizations_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#projects_logs_list"><CopyableCode code="projects_logs_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-resource_names"><code>resource_names</code></a></td>
    <td>Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_logs_delete"><CopyableCode code="billing_accounts_logs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-logs_id"><code>logs_id</code></a></td>
    <td></td>
    <td>Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.</td>
</tr>
<tr>
    <td><a href="#folders_logs_delete"><CopyableCode code="folders_logs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-logs_id"><code>logs_id</code></a></td>
    <td></td>
    <td>Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.</td>
</tr>
<tr>
    <td><a href="#organizations_logs_delete"><CopyableCode code="organizations_logs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-logs_id"><code>logs_id</code></a></td>
    <td></td>
    <td>Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.</td>
</tr>
<tr>
    <td><a href="#projects_logs_delete"><CopyableCode code="projects_logs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-logs_id"><code>logs_id</code></a></td>
    <td></td>
    <td>Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.</td>
</tr>
<tr>
    <td><a href="#logs_delete"><CopyableCode code="logs_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-log_name"><code>log_name</code></a></td>
    <td></td>
    <td>Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.</td>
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
<tr id="parameter-log_name">
    <td><CopyableCode code="log_name" /></td>
    <td><code>string</code></td>
    <td> (wire: logName)</td>
</tr>
<tr id="parameter-logs_id">
    <td><CopyableCode code="logs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: logsId)</td>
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
<tr id="parameter-resource_names">
    <td><CopyableCode code="resource_names" /></td>
    <td><code>string</code></td>
    <td> (wire: resourceNames)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_views_logs_list"
    values={[
        { label: 'billing_accounts_locations_buckets_views_logs_list', value: 'billing_accounts_locations_buckets_views_logs_list' },
        { label: 'folders_locations_buckets_views_logs_list', value: 'folders_locations_buckets_views_logs_list' },
        { label: 'organizations_locations_buckets_views_logs_list', value: 'organizations_locations_buckets_views_logs_list' },
        { label: 'projects_locations_buckets_views_logs_list', value: 'projects_locations_buckets_views_logs_list' },
        { label: 'logs_list', value: 'logs_list' },
        { label: 'billing_accounts_logs_list', value: 'billing_accounts_logs_list' },
        { label: 'folders_logs_list', value: 'folders_logs_list' },
        { label: 'organizations_logs_list', value: 'organizations_logs_list' },
        { label: 'projects_logs_list', value: 'projects_logs_list' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_views_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="folders_locations_buckets_views_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_views_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="projects_locations_buckets_views_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND buckets_id = '{{ buckets_id }}' -- required
AND views_id = '{{ views_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE parent_type = '{{ parent_type }}' -- required
AND parent = '{{ parent }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="billing_accounts_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE billing_accounts_id = '{{ billing_accounts_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="folders_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE folders_id = '{{ folders_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="organizations_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
<TabItem value="projects_logs_list">

Lists the logs in projects, organizations, folders, or billing accounts. Only logs that have entries are listed.

```sql
SELECT
*
FROM google.logging.logs
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND resource_names = '{{ resource_names }}'
;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="billing_accounts_logs_delete"
    values={[
        { label: 'billing_accounts_logs_delete', value: 'billing_accounts_logs_delete' },
        { label: 'folders_logs_delete', value: 'folders_logs_delete' },
        { label: 'organizations_logs_delete', value: 'organizations_logs_delete' },
        { label: 'projects_logs_delete', value: 'projects_logs_delete' },
        { label: 'logs_delete', value: 'logs_delete' }
    ]}
>
<TabItem value="billing_accounts_logs_delete">

Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.

```sql
DELETE FROM google.logging.logs
WHERE billing_accounts_id = '{{ billing_accounts_id }}' --required
AND logs_id = '{{ logs_id }}' --required
;
```
</TabItem>
<TabItem value="folders_logs_delete">

Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.

```sql
DELETE FROM google.logging.logs
WHERE folders_id = '{{ folders_id }}' --required
AND logs_id = '{{ logs_id }}' --required
;
```
</TabItem>
<TabItem value="organizations_logs_delete">

Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.

```sql
DELETE FROM google.logging.logs
WHERE organizations_id = '{{ organizations_id }}' --required
AND logs_id = '{{ logs_id }}' --required
;
```
</TabItem>
<TabItem value="projects_logs_delete">

Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.

```sql
DELETE FROM google.logging.logs
WHERE projects_id = '{{ projects_id }}' --required
AND logs_id = '{{ logs_id }}' --required
;
```
</TabItem>
<TabItem value="logs_delete">

Deletes all the log entries in a log for the global _Default Log Bucket. The log reappears if it receives new entries. Log entries written shortly before the delete operation might not be deleted. Entries received after the delete operation with a timestamp before the operation will be deleted.

```sql
DELETE FROM google.logging.logs
WHERE log_name = '{{ log_name }}' --required
;
```
</TabItem>
</Tabs>
