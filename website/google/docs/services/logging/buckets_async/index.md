--- 
title: buckets_async
hide_title: false
hide_table_of_contents: false
keywords:
  - buckets_async
  - logging
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the buckets_async resource in the google logging service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>buckets_async</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="buckets_async" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.logging.buckets_async" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#billing_accounts_locations_buckets_create_async"><CopyableCode code="billing_accounts_locations_buckets_create_async" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_create_async"><CopyableCode code="folders_locations_buckets_create_async" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_create_async"><CopyableCode code="locations_buckets_create_async" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-parent_type"><code>parent_type</code></a>, <a href="#parameter-parent"><code>parent</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_create_async"><CopyableCode code="organizations_locations_buckets_create_async" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_create_async"><CopyableCode code="projects_locations_buckets_create_async" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-bucket_id"><code>bucket_id</code></a></td>
    <td>Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#billing_accounts_locations_buckets_update_async"><CopyableCode code="billing_accounts_locations_buckets_update_async" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-billing_accounts_id"><code>billing_accounts_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#folders_locations_buckets_update_async"><CopyableCode code="folders_locations_buckets_update_async" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_buckets_update_async"><CopyableCode code="organizations_locations_buckets_update_async" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#projects_locations_buckets_update_async"><CopyableCode code="projects_locations_buckets_update_async" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-buckets_id"><code>buckets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
</tr>
<tr>
    <td><a href="#locations_buckets_update_async"><CopyableCode code="locations_buckets_update_async" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.</td>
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
<tr id="parameter-bucket_id">
    <td><CopyableCode code="bucket_id" /></td>
    <td><code>string</code></td>
    <td> (wire: bucketId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="billing_accounts_locations_buckets_create_async"
    values={[
        { label: 'billing_accounts_locations_buckets_create_async', value: 'billing_accounts_locations_buckets_create_async' },
        { label: 'folders_locations_buckets_create_async', value: 'folders_locations_buckets_create_async' },
        { label: 'locations_buckets_create_async', value: 'locations_buckets_create_async' },
        { label: 'organizations_locations_buckets_create_async', value: 'organizations_locations_buckets_create_async' },
        { label: 'projects_locations_buckets_create_async', value: 'projects_locations_buckets_create_async' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_create_async">

Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets_async (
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
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="folders_locations_buckets_create_async">

Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets_async (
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
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="locations_buckets_create_async">

Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets_async (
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
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="organizations_locations_buckets_create_async">

Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets_async (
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
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_buckets_create_async">

Creates a log bucket asynchronously that can be used to store log entries.After a bucket has been created, the bucket's location cannot be changed.

```sql
INSERT INTO google.logging.buckets_async (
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
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: buckets_async
  props:
    - name: billing_accounts_id
      value: "{{ billing_accounts_id }}"
      description: Required parameter for the buckets_async resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the buckets_async resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the buckets_async resource.
    - name: parent_type
      value: "{{ parent_type }}"
      description: Required parameter for the buckets_async resource.
    - name: parent
      value: "{{ parent }}"
      description: Required parameter for the buckets_async resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the buckets_async resource.
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the buckets_async resource.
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
    defaultValue="billing_accounts_locations_buckets_update_async"
    values={[
        { label: 'billing_accounts_locations_buckets_update_async', value: 'billing_accounts_locations_buckets_update_async' },
        { label: 'folders_locations_buckets_update_async', value: 'folders_locations_buckets_update_async' },
        { label: 'organizations_locations_buckets_update_async', value: 'organizations_locations_buckets_update_async' },
        { label: 'projects_locations_buckets_update_async', value: 'projects_locations_buckets_update_async' },
        { label: 'locations_buckets_update_async', value: 'locations_buckets_update_async' }
    ]}
>
<TabItem value="billing_accounts_locations_buckets_update_async">

Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets_async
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
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="folders_locations_buckets_update_async">

Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets_async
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
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="organizations_locations_buckets_update_async">

Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets_async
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
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="projects_locations_buckets_update_async">

Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets_async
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
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="locations_buckets_update_async">

Updates a log bucket asynchronously.If the bucket has a lifecycle_state of DELETE_REQUESTED, then FAILED_PRECONDITION will be returned.After a bucket has been created, the bucket's location cannot be changed.

```sql
UPDATE google.logging.buckets_async
SET 
data__analyticsEnabled = {{ analyticsEnabled }},
data__cmekSettings = '{{ cmekSettings }}',
data__description = '{{ description }}',
data__indexConfigs = '{{ indexConfigs }}',
data__locked = {{ locked }},
data__restrictedFields = '{{ restrictedFields }}',
data__retentionDays = {{ retentionDays }}
WHERE 
name = '{{ name }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>
