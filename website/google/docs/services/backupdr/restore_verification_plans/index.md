--- 
title: restore_verification_plans
hide_title: false
hide_table_of_contents: false
keywords:
  - restore_verification_plans
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the restore_verification_plans resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>restore_verification_plans</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="restore_verification_plans" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.restore_verification_plans" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Output only. Identifier. The resource name of the `RestoreVerificationPlan`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/restoreVerificationPlans/&#123;restoreVerificationPlan&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the `RestoreVerificationPlan` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the `RestoreVerificationPlan` resource. The description allows for additional details about `RestoreVerificationPlan` and its use cases to be provided. An example description is the following: "This is a restore verification plan that performs a daily verification and cleans up the resources immediately after." The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="failureCleanupRule" /></td>
    <td><code>object</code></td>
    <td>Optional. The cleanup rule to apply if the restore verification fails. (id: RestoreVerificationCleanupRule)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="schedule" /></td>
    <td><code>string</code></td>
    <td>Required. Describes the schedule on which the restore verification will be executed. The schedule is specified as a [Crontab](https://en.wikipedia.org/wiki/Cron#Overview) string.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The `State` for the `RestoreVerificationPlan`. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="successCleanupRule" /></td>
    <td><code>object</code></td>
    <td>Optional. The cleanup rule to apply if the restore verification succeeds. (id: RestoreVerificationCleanupRule)</td>
</tr>
<tr>
    <td><CopyableCode code="timeZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the time zone to be used in interpreting schedule. The value of this field must be a time zone name from the [tz database](https://en.wikipedia.org/wiki/Tz_database), like "America/New_York" or "UTC". Defaults to `UTC` if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the `RestoreVerificationPlan` was last updated.</td>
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
    <td>Output only. Identifier. The resource name of the `RestoreVerificationPlan`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/restoreVerificationPlans/&#123;restoreVerificationPlan&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the `RestoreVerificationPlan` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the `RestoreVerificationPlan` resource. The description allows for additional details about `RestoreVerificationPlan` and its use cases to be provided. An example description is the following: "This is a restore verification plan that performs a daily verification and cleans up the resources immediately after." The description must be at most 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="failureCleanupRule" /></td>
    <td><code>object</code></td>
    <td>Optional. The cleanup rule to apply if the restore verification fails. (id: RestoreVerificationCleanupRule)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="schedule" /></td>
    <td><code>string</code></td>
    <td>Required. Describes the schedule on which the restore verification will be executed. The schedule is specified as a [Crontab](https://en.wikipedia.org/wiki/Cron#Overview) string.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The `State` for the `RestoreVerificationPlan`. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="successCleanupRule" /></td>
    <td><code>object</code></td>
    <td>Optional. The cleanup rule to apply if the restore verification succeeds. (id: RestoreVerificationCleanupRule)</td>
</tr>
<tr>
    <td><CopyableCode code="timeZone" /></td>
    <td><code>string</code></td>
    <td>Optional. Specifies the time zone to be used in interpreting schedule. The value of this field must be a time zone name from the [tz database](https://en.wikipedia.org/wiki/Tz_database), like "America/New_York" or "UTC". Defaults to `UTC` if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the `RestoreVerificationPlan` was last updated.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single RestoreVerificationPlan. Returns the requested RestoreVerificationPlan.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RestoreVerificationPlans in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-restore_verification_plan_id"><code>restore_verification_plan_id</code></a></td>
    <td>Creates a new RestoreVerificationPlan in a given project and location.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single RestoreVerificationPlan. If the `force` flag is set to `true`, any RestoreVerificationPlanAssociations linked to this RestoreVerificationPlan will also be deleted.</td>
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
<tr id="parameter-restore_verification_plans_id">
    <td><CopyableCode code="restore_verification_plans_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreVerificationPlansId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-restore_verification_plan_id">
    <td><CopyableCode code="restore_verification_plan_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreVerificationPlanId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single RestoreVerificationPlan. Returns the requested RestoreVerificationPlan.

```sql
SELECT
name,
createTime,
description,
failureCleanupRule,
labels,
schedule,
state,
successCleanupRule,
timeZone,
updateTime
FROM google.backupdr.restore_verification_plans
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_verification_plans_id = '{{ restore_verification_plans_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RestoreVerificationPlans in a given project and location.

```sql
SELECT
name,
createTime,
description,
failureCleanupRule,
labels,
schedule,
state,
successCleanupRule,
timeZone,
updateTime
FROM google.backupdr.restore_verification_plans
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new RestoreVerificationPlan in a given project and location.

```sql
INSERT INTO google.backupdr.restore_verification_plans (
data__description,
data__failureCleanupRule,
data__labels,
data__schedule,
data__successCleanupRule,
data__timeZone,
locations_id,
projectsId,
request_id,
restore_verification_plan_id
)
SELECT 
'{{ description }}',
'{{ failureCleanupRule }}',
'{{ labels }}',
'{{ schedule }}',
'{{ successCleanupRule }}',
'{{ timeZone }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ restore_verification_plan_id }}'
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
- name: restore_verification_plans
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the restore_verification_plans resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the restore_verification_plans resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the \`RestoreVerificationPlan\` resource. The description allows for additional details about \`RestoreVerificationPlan\` and its use cases to be provided. An example description is the following: "This is a restore verification plan that performs a daily verification and cleans up the resources immediately after." The description must be at most 2048 characters.
    - name: failureCleanupRule
      description: |
        Optional. The cleanup rule to apply if the restore verification fails.
      value:
        cleanupDelay: "{{ cleanupDelay }}"
        skipCleanup: {{ skipCleanup }}
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: schedule
      value: "{{ schedule }}"
      description: |
        Required. Describes the schedule on which the restore verification will be executed. The schedule is specified as a [Crontab](https://en.wikipedia.org/wiki/Cron#Overview) string.
    - name: successCleanupRule
      description: |
        Optional. The cleanup rule to apply if the restore verification succeeds.
      value:
        cleanupDelay: "{{ cleanupDelay }}"
        skipCleanup: {{ skipCleanup }}
    - name: timeZone
      value: "{{ timeZone }}"
      description: |
        Optional. Specifies the time zone to be used in interpreting schedule. The value of this field must be a time zone name from the [tz database](https://en.wikipedia.org/wiki/Tz_database), like "America/New_York" or "UTC". Defaults to \`UTC\` if not specified.
    - name: request_id
      value: "{{ request_id }}"
    - name: restore_verification_plan_id
      value: "{{ restore_verification_plan_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single RestoreVerificationPlan. If the `force` flag is set to `true`, any RestoreVerificationPlanAssociations linked to this RestoreVerificationPlan will also be deleted.

```sql
DELETE FROM google.backupdr.restore_verification_plans
WHERE locations_id = '{{ locations_id }}' --required
AND restore_verification_plans_id = '{{ restore_verification_plans_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
