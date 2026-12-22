--- 
title: associations
hide_title: false
hide_table_of_contents: false
keywords:
  - associations
  - backupdr
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the associations resource in the google backupdr service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>associations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="associations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.backupdr.associations" /></td></tr>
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
    <td>Output only. Identifier. The resource name of the `RestoreVerificationPlanAssociation`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/restoreVerificationPlans/&#123;restore_verification_plan&#125;/associations/&#123;association&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the association was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the `RestoreVerificationPlanAssociation` resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of the Google Cloud resource (e.g., `compute.googleapis.com/Instance`, `sqladmin.googleapis.com/Instance`).</td>
</tr>
<tr>
    <td><CopyableCode code="restoreTemplate" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The canonical name of the RestoreTemplate to trigger.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The `State` for the `RestoreVerificationPlanAssociation`. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="triggerSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Results of the most recent automated restore initiation and the next scheduled execution time. (id: TriggerSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the association was updated.</td>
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
    <td>Output only. Identifier. The resource name of the `RestoreVerificationPlanAssociation`. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/restoreVerificationPlans/&#123;restore_verification_plan&#125;/associations/&#123;association&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the association was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the `RestoreVerificationPlanAssociation` resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined labels.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The type of the Google Cloud resource (e.g., `compute.googleapis.com/Instance`, `sqladmin.googleapis.com/Instance`).</td>
</tr>
<tr>
    <td><CopyableCode code="restoreTemplate" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The canonical name of the RestoreTemplate to trigger.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The `State` for the `RestoreVerificationPlanAssociation`. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, INACTIVE, UPDATING, ERROR)</td>
</tr>
<tr>
    <td><CopyableCode code="triggerSummary" /></td>
    <td><code>object</code></td>
    <td>Output only. Results of the most recent automated restore initiation and the next scheduled execution time. (id: TriggerSummary)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the association was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-associations_id"><code>associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists RestoreVerificationPlanAssociations in a given RestoreVerificationPlan.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-restore_verification_plan_association_id"><code>restore_verification_plan_association_id</code></a></td>
    <td>Creates a new RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-restore_verification_plans_id"><code>restore_verification_plans_id</code></a>, <a href="#parameter-associations_id"><code>associations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.</td>
</tr>
<tr>
    <td><a href="#trigger_restore_verification"><CopyableCode code="trigger_restore_verification" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-restoreVerificationPlansId"><code>restoreVerificationPlansId</code></a>, <a href="#parameter-associationsId"><code>associationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Triggers a new Restore Verification for the association in a given RestoreVerificationPlan.</td>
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
<tr id="parameter-associationsId">
    <td><CopyableCode code="associationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-associations_id">
    <td><CopyableCode code="associations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: associationsId)</td>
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
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-restoreVerificationPlansId">
    <td><CopyableCode code="restoreVerificationPlansId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-restore_verification_plan_association_id">
    <td><CopyableCode code="restore_verification_plan_association_id" /></td>
    <td><code>string</code></td>
    <td> (wire: restoreVerificationPlanAssociationId)</td>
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

Gets details of a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.

```sql
SELECT
name,
createTime,
description,
labels,
resourceType,
restoreTemplate,
state,
triggerSummary,
updateTime
FROM google.backupdr.associations
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_verification_plans_id = '{{ restore_verification_plans_id }}' -- required
AND associations_id = '{{ associations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists RestoreVerificationPlanAssociations in a given RestoreVerificationPlan.

```sql
SELECT
name,
createTime,
description,
labels,
resourceType,
restoreTemplate,
state,
triggerSummary,
updateTime
FROM google.backupdr.associations
WHERE locations_id = '{{ locations_id }}' -- required
AND restore_verification_plans_id = '{{ restore_verification_plans_id }}' -- required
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

Creates a new RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.

```sql
INSERT INTO google.backupdr.associations (
data__description,
data__labels,
data__resourceType,
data__restoreTemplate,
locations_id,
restore_verification_plans_id,
projectsId,
request_id,
restore_verification_plan_association_id
)
SELECT 
'{{ description }}',
'{{ labels }}',
'{{ resourceType }}',
'{{ restoreTemplate }}',
'{{ locations_id }}',
'{{ restore_verification_plans_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ restore_verification_plan_association_id }}'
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
- name: associations
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the associations resource.
    - name: restore_verification_plans_id
      value: "{{ restore_verification_plans_id }}"
      description: Required parameter for the associations resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the associations resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the \`RestoreVerificationPlanAssociation\` resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. User-defined labels.
    - name: resourceType
      value: "{{ resourceType }}"
      description: |
        Required. Immutable. The type of the Google Cloud resource (e.g., \`compute.googleapis.com/Instance\`, \`sqladmin.googleapis.com/Instance\`).
    - name: restoreTemplate
      value: "{{ restoreTemplate }}"
      description: |
        Required. Immutable. The canonical name of the RestoreTemplate to trigger.
    - name: request_id
      value: "{{ request_id }}"
    - name: restore_verification_plan_association_id
      value: "{{ restore_verification_plan_association_id }}"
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

Deletes a single RestoreVerificationPlanAssociation in a given RestoreVerificationPlan.

```sql
DELETE FROM google.backupdr.associations
WHERE locations_id = '{{ locations_id }}' --required
AND restore_verification_plans_id = '{{ restore_verification_plans_id }}' --required
AND associations_id = '{{ associations_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="trigger_restore_verification"
    values={[
        { label: 'trigger_restore_verification', value: 'trigger_restore_verification' }
    ]}
>
<TabItem value="trigger_restore_verification">

Triggers a new Restore Verification for the association in a given RestoreVerificationPlan.

```sql
EXEC google.backupdr.associations.trigger_restore_verification 
@locationsId='{{ locationsId }}' --required, 
@restoreVerificationPlansId='{{ restoreVerificationPlansId }}' --required, 
@associationsId='{{ associationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
