--- 
title: disks_resource_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - disks_resource_policies
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the disks_resource_policies resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>disks_resource_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="disks_resource_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.disks_resource_policies" /></td></tr>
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
    <td><a href="#add_resource_policies"><CopyableCode code="add_resource_policies" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-disk"><code>disk</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Adds existing resource policies to a disk. You can only add one<br />policy which will be applied to this disk for scheduling snapshot<br />creation.</td>
</tr>
<tr>
    <td><a href="#region_disks_add_resource_policies"><CopyableCode code="region_disks_add_resource_policies" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-disk"><code>disk</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Adds existing resource policies to a regional disk. You can only add one<br />policy which will be applied to this disk for scheduling snapshot<br />creation.</td>
</tr>
<tr>
    <td><a href="#region_disks_remove_resource_policies"><CopyableCode code="region_disks_remove_resource_policies" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-disk"><code>disk</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes resource policies from a regional disk.</td>
</tr>
<tr>
    <td><a href="#remove_resource_policies"><CopyableCode code="remove_resource_policies" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-zone"><code>zone</code></a>, <a href="#parameter-disk"><code>disk</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes resource policies from a disk.</td>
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
<tr id="parameter-disk">
    <td><CopyableCode code="disk" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-zone">
    <td><CopyableCode code="zone" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="add_resource_policies"
    values={[
        { label: 'add_resource_policies', value: 'add_resource_policies' },
        { label: 'region_disks_add_resource_policies', value: 'region_disks_add_resource_policies' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_resource_policies">

Adds existing resource policies to a disk. You can only add one<br />policy which will be applied to this disk for scheduling snapshot<br />creation.

```sql
INSERT INTO google.compute.disks_resource_policies (
data__resourcePolicies,
zone,
disk,
project,
request_id
)
SELECT 
'{{ resourcePolicies }}',
'{{ zone }}',
'{{ disk }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="region_disks_add_resource_policies">

Adds existing resource policies to a regional disk. You can only add one<br />policy which will be applied to this disk for scheduling snapshot<br />creation.

```sql
INSERT INTO google.compute.disks_resource_policies (
data__resourcePolicies,
region,
disk,
project,
request_id
)
SELECT 
'{{ resourcePolicies }}',
'{{ region }}',
'{{ disk }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: disks_resource_policies
  props:
    - name: zone
      value: "{{ zone }}"
      description: Required parameter for the disks_resource_policies resource.
    - name: disk
      value: "{{ disk }}"
      description: Required parameter for the disks_resource_policies resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the disks_resource_policies resource.
    - name: region
      value: "{{ region }}"
      description: Required parameter for the disks_resource_policies resource.
    - name: resourcePolicies
      value:
        - "{{ resourcePolicies }}"
      description: |
        Resource policies to be added to this disk.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="region_disks_remove_resource_policies"
    values={[
        { label: 'region_disks_remove_resource_policies', value: 'region_disks_remove_resource_policies' },
        { label: 'remove_resource_policies', value: 'remove_resource_policies' }
    ]}
>
<TabItem value="region_disks_remove_resource_policies">

Removes resource policies from a regional disk.

```sql
DELETE FROM google.compute.disks_resource_policies
WHERE region = '{{ region }}' --required
AND disk = '{{ disk }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="remove_resource_policies">

Removes resource policies from a disk.

```sql
DELETE FROM google.compute.disks_resource_policies
WHERE zone = '{{ zone }}' --required
AND disk = '{{ disk }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
