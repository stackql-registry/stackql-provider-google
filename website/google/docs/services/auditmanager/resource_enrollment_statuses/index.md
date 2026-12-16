--- 
title: resource_enrollment_statuses
hide_title: false
hide_table_of_contents: false
keywords:
  - resource_enrollment_statuses
  - auditmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the resource_enrollment_statuses resource in the google auditmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>resource_enrollment_statuses</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="resource_enrollment_statuses" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.auditmanager.resource_enrollment_statuses" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_resource_enrollment_statuses_get"
    values={[
        { label: 'folders_locations_resource_enrollment_statuses_get', value: 'folders_locations_resource_enrollment_statuses_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_resource_enrollment_statuses_get', value: 'organizations_locations_resource_enrollment_statuses_get' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_resource_enrollment_statuses_list', value: 'organizations_locations_resource_enrollment_statuses_list' }
    ]}
>
<TabItem value="folders_locations_resource_enrollment_statuses_get">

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
    <td>Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/&#123;folder&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name for the organization, folder, or project.</td>
</tr>
<tr>
    <td><CopyableCode code="enrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="enrollment" /></td>
    <td><code>object</code></td>
    <td>Output only. Enrolled destination details for the organization, folder, or project. (id: Enrollment)</td>
</tr>
<tr>
    <td><CopyableCode code="enrollmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Enrollment state of the organization, folder, or project. (RESOURCE_ENROLLMENT_STATE_UNSPECIFIED, NOT_ENROLLED, INHERITED, ENROLLED)</td>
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
    <td>Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/&#123;folder&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name for the organization, folder, or project.</td>
</tr>
<tr>
    <td><CopyableCode code="enrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="enrollment" /></td>
    <td><code>object</code></td>
    <td>Output only. Enrolled destination details for the organization, folder, or project. (id: Enrollment)</td>
</tr>
<tr>
    <td><CopyableCode code="enrollmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Enrollment state of the organization, folder, or project. (RESOURCE_ENROLLMENT_STATE_UNSPECIFIED, NOT_ENROLLED, INHERITED, ENROLLED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_resource_enrollment_statuses_get">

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
    <td>Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/&#123;folder&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name for the organization, folder, or project.</td>
</tr>
<tr>
    <td><CopyableCode code="enrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="enrollment" /></td>
    <td><code>object</code></td>
    <td>Output only. Enrolled destination details for the organization, folder, or project. (id: Enrollment)</td>
</tr>
<tr>
    <td><CopyableCode code="enrollmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Enrollment state of the organization, folder, or project. (RESOURCE_ENROLLMENT_STATE_UNSPECIFIED, NOT_ENROLLED, INHERITED, ENROLLED)</td>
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
    <td>Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/&#123;folder&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name for the organization, folder, or project.</td>
</tr>
<tr>
    <td><CopyableCode code="enrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="enrollment" /></td>
    <td><code>object</code></td>
    <td>Output only. Enrolled destination details for the organization, folder, or project. (id: Enrollment)</td>
</tr>
<tr>
    <td><CopyableCode code="enrollmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Enrollment state of the organization, folder, or project. (RESOURCE_ENROLLMENT_STATE_UNSPECIFIED, NOT_ENROLLED, INHERITED, ENROLLED)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_resource_enrollment_statuses_list">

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
    <td>Identifier. Name of the resource enrollment status, in one of the following formats: * `folders/&#123;folder&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `projects/&#123;project&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;` * `organizations/&#123;organization&#125;/locations/&#123;location&#125;/resourceEnrollmentStatuses/&#123;resource_enrollment_status&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Output only. Display name for the organization, folder, or project.</td>
</tr>
<tr>
    <td><CopyableCode code="enrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated. Whether the organization, folder, or project is enrolled. Use `enrollment_state` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="enrollment" /></td>
    <td><code>object</code></td>
    <td>Output only. Enrolled destination details for the organization, folder, or project. (id: Enrollment)</td>
</tr>
<tr>
    <td><CopyableCode code="enrollmentState" /></td>
    <td><code>string</code></td>
    <td>Output only. Enrollment state of the organization, folder, or project. (RESOURCE_ENROLLMENT_STATE_UNSPECIFIED, NOT_ENROLLED, INHERITED, ENROLLED)</td>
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
    <td><a href="#folders_locations_resource_enrollment_statuses_get"><CopyableCode code="folders_locations_resource_enrollment_statuses_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-resource_enrollment_statuses_id"><code>resource_enrollment_statuses_id</code></a></td>
    <td></td>
    <td>Gets a resource and its enrollment status.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-resource_enrollment_statuses_id"><code>resource_enrollment_statuses_id</code></a></td>
    <td></td>
    <td>Gets a resource and its enrollment status.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_resource_enrollment_statuses_get"><CopyableCode code="organizations_locations_resource_enrollment_statuses_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-resource_enrollment_statuses_id"><code>resource_enrollment_statuses_id</code></a></td>
    <td></td>
    <td>Gets a resource and its enrollment status.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the folders and projects in an organization or folder, along with their enrollments.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_resource_enrollment_statuses_list"><CopyableCode code="organizations_locations_resource_enrollment_statuses_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the folders and projects in an organization or folder, along with their enrollments.</td>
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
<tr id="parameter-resource_enrollment_statuses_id">
    <td><CopyableCode code="resource_enrollment_statuses_id" /></td>
    <td><code>string</code></td>
    <td> (wire: resourceEnrollmentStatusesId)</td>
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
    defaultValue="folders_locations_resource_enrollment_statuses_get"
    values={[
        { label: 'folders_locations_resource_enrollment_statuses_get', value: 'folders_locations_resource_enrollment_statuses_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_resource_enrollment_statuses_get', value: 'organizations_locations_resource_enrollment_statuses_get' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_resource_enrollment_statuses_list', value: 'organizations_locations_resource_enrollment_statuses_list' }
    ]}
>
<TabItem value="folders_locations_resource_enrollment_statuses_get">

Gets a resource and its enrollment status.

```sql
SELECT
name,
displayName,
enrolled,
enrollment,
enrollmentState
FROM google.auditmanager.resource_enrollment_statuses
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND resource_enrollment_statuses_id = '{{ resource_enrollment_statuses_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Gets a resource and its enrollment status.

```sql
SELECT
name,
displayName,
enrolled,
enrollment,
enrollmentState
FROM google.auditmanager.resource_enrollment_statuses
WHERE projects_id = '{{ projects_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND resource_enrollment_statuses_id = '{{ resource_enrollment_statuses_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_resource_enrollment_statuses_get">

Gets a resource and its enrollment status.

```sql
SELECT
name,
displayName,
enrolled,
enrollment,
enrollmentState
FROM google.auditmanager.resource_enrollment_statuses
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND resource_enrollment_statuses_id = '{{ resource_enrollment_statuses_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the folders and projects in an organization or folder, along with their enrollments.

```sql
SELECT
name,
displayName,
enrolled,
enrollment,
enrollmentState
FROM google.auditmanager.resource_enrollment_statuses
WHERE folders_id = '{{ folders_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_resource_enrollment_statuses_list">

Lists all the folders and projects in an organization or folder, along with their enrollments.

```sql
SELECT
name,
displayName,
enrolled,
enrollment,
enrollmentState
FROM google.auditmanager.resource_enrollment_statuses
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>
