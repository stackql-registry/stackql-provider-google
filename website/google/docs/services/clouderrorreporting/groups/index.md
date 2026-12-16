--- 
title: groups
hide_title: false
hide_table_of_contents: false
keywords:
  - groups
  - clouderrorreporting
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the groups resource in the google clouderrorreporting service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouderrorreporting.groups" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_groups_get"
    values={[
        { label: 'projects_locations_groups_get', value: 'projects_locations_groups_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_groups_get">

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
    <td>The group resource name. Written as `projects/&#123;projectID&#125;/groups/&#123;group_id&#125;` or `projects/&#123;projectID&#125;/locations/&#123;location&#125;/groups/&#123;group_id&#125;` Examples: `projects/my-project-123/groups/my-group`, `projects/my-project-123/locations/us-central1/groups/my-group` In the group resource name, the `group_id` is a unique identifier for a particular error group. The identifier is derived from key parts of the error-log content and is treated as Service Data. For information about how Service Data is handled, see [Google Cloud Privacy Notice](https://cloud.google.com/terms/cloud-privacy-notice). For a list of supported locations, see [Supported Regions](https://cloud.google.com/logging/docs/region-support). `global` is the default when unspecified.</td>
</tr>
<tr>
    <td><CopyableCode code="groupId" /></td>
    <td><code>string</code></td>
    <td>An opaque identifier of the group. This field is assigned by the Error Reporting system and always populated. In the group resource name, the `group_id` is a unique identifier for a particular error group. The identifier is derived from key parts of the error-log content and is treated as Service Data. For information about how Service Data is handled, see [Google Cloud Privacy Notice](https://cloud.google.com/terms/cloud-privacy-notice).</td>
</tr>
<tr>
    <td><CopyableCode code="resolutionStatus" /></td>
    <td><code>string</code></td>
    <td>Error group's resolution status. An unspecified resolution status will be interpreted as OPEN (RESOLUTION_STATUS_UNSPECIFIED, OPEN, ACKNOWLEDGED, RESOLVED, MUTED)</td>
</tr>
<tr>
    <td><CopyableCode code="trackingIssues" /></td>
    <td><code>array</code></td>
    <td>Associated tracking issues.</td>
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
    <td>The group resource name. Written as `projects/&#123;projectID&#125;/groups/&#123;group_id&#125;` or `projects/&#123;projectID&#125;/locations/&#123;location&#125;/groups/&#123;group_id&#125;` Examples: `projects/my-project-123/groups/my-group`, `projects/my-project-123/locations/us-central1/groups/my-group` In the group resource name, the `group_id` is a unique identifier for a particular error group. The identifier is derived from key parts of the error-log content and is treated as Service Data. For information about how Service Data is handled, see [Google Cloud Privacy Notice](https://cloud.google.com/terms/cloud-privacy-notice). For a list of supported locations, see [Supported Regions](https://cloud.google.com/logging/docs/region-support). `global` is the default when unspecified.</td>
</tr>
<tr>
    <td><CopyableCode code="groupId" /></td>
    <td><code>string</code></td>
    <td>An opaque identifier of the group. This field is assigned by the Error Reporting system and always populated. In the group resource name, the `group_id` is a unique identifier for a particular error group. The identifier is derived from key parts of the error-log content and is treated as Service Data. For information about how Service Data is handled, see [Google Cloud Privacy Notice](https://cloud.google.com/terms/cloud-privacy-notice).</td>
</tr>
<tr>
    <td><CopyableCode code="resolutionStatus" /></td>
    <td><code>string</code></td>
    <td>Error group's resolution status. An unspecified resolution status will be interpreted as OPEN (RESOLUTION_STATUS_UNSPECIFIED, OPEN, ACKNOWLEDGED, RESOLVED, MUTED)</td>
</tr>
<tr>
    <td><CopyableCode code="trackingIssues" /></td>
    <td><code>array</code></td>
    <td>Associated tracking issues.</td>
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
    <td><a href="#projects_locations_groups_get"><CopyableCode code="projects_locations_groups_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get the specified group.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get the specified group.</td>
</tr>
<tr>
    <td><a href="#projects_locations_groups_update"><CopyableCode code="projects_locations_groups_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Replace the data for the specified group. Fails if the group does not exist.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-groups_id"><code>groups_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Replace the data for the specified group. Fails if the group does not exist.</td>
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
<tr id="parameter-groups_id">
    <td><CopyableCode code="groups_id" /></td>
    <td><code>string</code></td>
    <td> (wire: groupsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_groups_get"
    values={[
        { label: 'projects_locations_groups_get', value: 'projects_locations_groups_get' },
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="projects_locations_groups_get">

Get the specified group.

```sql
SELECT
name,
groupId,
resolutionStatus,
trackingIssues
FROM google.clouderrorreporting.groups
WHERE locations_id = '{{ locations_id }}' -- required
AND groups_id = '{{ groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Get the specified group.

```sql
SELECT
name,
groupId,
resolutionStatus,
trackingIssues
FROM google.clouderrorreporting.groups
WHERE groups_id = '{{ groups_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_locations_groups_update"
    values={[
        { label: 'projects_locations_groups_update', value: 'projects_locations_groups_update' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="projects_locations_groups_update">

Replace the data for the specified group. Fails if the group does not exist.

```sql
REPLACE google.clouderrorreporting.groups
SET 
data__groupId = '{{ groupId }}',
data__name = '{{ name }}',
data__resolutionStatus = '{{ resolutionStatus }}',
data__trackingIssues = '{{ trackingIssues }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND groups_id = '{{ groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
groupId,
resolutionStatus,
trackingIssues;
```
</TabItem>
<TabItem value="update">

Replace the data for the specified group. Fails if the group does not exist.

```sql
REPLACE google.clouderrorreporting.groups
SET 
data__groupId = '{{ groupId }}',
data__name = '{{ name }}',
data__resolutionStatus = '{{ resolutionStatus }}',
data__trackingIssues = '{{ trackingIssues }}'
WHERE 
groups_id = '{{ groups_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
groupId,
resolutionStatus,
trackingIssues;
```
</TabItem>
</Tabs>
