--- 
title: security_feedback
hide_title: false
hide_table_of_contents: false
keywords:
  - security_feedback
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_feedback resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_feedback</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_feedback" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.security_feedback" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_security_feedback_get"
    values={[
        { label: 'organizations_security_feedback_get', value: 'organizations_security_feedback_get' },
        { label: 'organizations_security_feedback_list', value: 'organizations_security_feedback_list' }
    ]}
>
<TabItem value="organizations_security_feedback_get">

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
    <td>Output only. Identifier. The feedback name is intended to be a system-generated uuid.</td>
</tr>
<tr>
    <td><CopyableCode code="comment" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional text the user can provide for additional, unstructured context.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this specific feedback id was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the feedback.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackContexts" /></td>
    <td><code>array</code></td>
    <td>Required. One or more attribute/value pairs for constraining the feedback.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of feedback being submitted. (FEEDBACK_TYPE_UNSPECIFIED, EXCLUDED_DETECTION)</td>
</tr>
<tr>
    <td><CopyableCode code="reason" /></td>
    <td><code>string</code></td>
    <td>Optional. The reason for the feedback. (REASON_UNSPECIFIED, INTERNAL_SYSTEM, NON_RISK_CLIENT, NAT, PENETRATION_TEST, OTHER)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this specific feedback id was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_security_feedback_list">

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
    <td>Output only. Identifier. The feedback name is intended to be a system-generated uuid.</td>
</tr>
<tr>
    <td><CopyableCode code="comment" /></td>
    <td><code>string</code></td>
    <td>Optional. Optional text the user can provide for additional, unstructured context.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this specific feedback id was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The display name of the feedback.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackContexts" /></td>
    <td><code>array</code></td>
    <td>Required. One or more attribute/value pairs for constraining the feedback.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of feedback being submitted. (FEEDBACK_TYPE_UNSPECIFIED, EXCLUDED_DETECTION)</td>
</tr>
<tr>
    <td><CopyableCode code="reason" /></td>
    <td><code>string</code></td>
    <td>Optional. The reason for the feedback. (REASON_UNSPECIFIED, INTERNAL_SYSTEM, NON_RISK_CLIENT, NAT, PENETRATION_TEST, OTHER)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when this specific feedback id was updated.</td>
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
    <td><a href="#organizations_security_feedback_get"><CopyableCode code="organizations_security_feedback_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_feedback_id"><code>security_feedback_id</code></a></td>
    <td></td>
    <td>Gets a specific customer feedback report.</td>
</tr>
<tr>
    <td><a href="#organizations_security_feedback_list"><CopyableCode code="organizations_security_feedback_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all feedback reports which have already been submitted.</td>
</tr>
<tr>
    <td><a href="#organizations_security_feedback_create"><CopyableCode code="organizations_security_feedback_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-security_feedback_id"><code>security_feedback_id</code></a></td>
    <td>Creates a new report containing customer feedback.</td>
</tr>
<tr>
    <td><a href="#organizations_security_feedback_patch"><CopyableCode code="organizations_security_feedback_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_feedback_id"><code>security_feedback_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a specific feedback report.</td>
</tr>
<tr>
    <td><a href="#organizations_security_feedback_delete"><CopyableCode code="organizations_security_feedback_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_feedback_id"><code>security_feedback_id</code></a></td>
    <td></td>
    <td>Deletes a specific feedback report. Used for "undo" of a feedback submission.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-security_feedback_id">
    <td><CopyableCode code="security_feedback_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityFeedbackId)</td>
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
<tr id="parameter-security_feedback_id">
    <td><CopyableCode code="security_feedback_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityFeedbackId)</td>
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
    defaultValue="organizations_security_feedback_get"
    values={[
        { label: 'organizations_security_feedback_get', value: 'organizations_security_feedback_get' },
        { label: 'organizations_security_feedback_list', value: 'organizations_security_feedback_list' }
    ]}
>
<TabItem value="organizations_security_feedback_get">

Gets a specific customer feedback report.

```sql
SELECT
name,
comment,
createTime,
displayName,
feedbackContexts,
feedbackType,
reason,
updateTime
FROM google.apigee.security_feedback
WHERE organizations_id = '{{ organizations_id }}' -- required
AND security_feedback_id = '{{ security_feedback_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_security_feedback_list">

Lists all feedback reports which have already been submitted.

```sql
SELECT
name,
comment,
createTime,
displayName,
feedbackContexts,
feedbackType,
reason,
updateTime
FROM google.apigee.security_feedback
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_security_feedback_create"
    values={[
        { label: 'organizations_security_feedback_create', value: 'organizations_security_feedback_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_security_feedback_create">

Creates a new report containing customer feedback.

```sql
INSERT INTO google.apigee.security_feedback (
data__comment,
data__displayName,
data__feedbackContexts,
data__feedbackType,
data__reason,
organizations_id,
security_feedback_id
)
SELECT 
'{{ comment }}',
'{{ displayName }}',
'{{ feedbackContexts }}',
'{{ feedbackType }}',
'{{ reason }}',
'{{ organizations_id }}',
'{{ security_feedback_id }}'
RETURNING
name,
comment,
createTime,
displayName,
feedbackContexts,
feedbackType,
reason,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_feedback
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_feedback resource.
    - name: comment
      value: "{{ comment }}"
      description: |
        Optional. Optional text the user can provide for additional, unstructured context.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The display name of the feedback.
    - name: feedbackContexts
      description: |
        Required. One or more attribute/value pairs for constraining the feedback.
      value:
        - attribute: "{{ attribute }}"
          values: "{{ values }}"
    - name: feedbackType
      value: "{{ feedbackType }}"
      description: |
        Required. The type of feedback being submitted.
      valid_values: ['FEEDBACK_TYPE_UNSPECIFIED', 'EXCLUDED_DETECTION']
    - name: reason
      value: "{{ reason }}"
      description: |
        Optional. The reason for the feedback.
      valid_values: ['REASON_UNSPECIFIED', 'INTERNAL_SYSTEM', 'NON_RISK_CLIENT', 'NAT', 'PENETRATION_TEST', 'OTHER']
    - name: security_feedback_id
      value: "{{ security_feedback_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_security_feedback_patch"
    values={[
        { label: 'organizations_security_feedback_patch', value: 'organizations_security_feedback_patch' }
    ]}
>
<TabItem value="organizations_security_feedback_patch">

Updates a specific feedback report.

```sql
UPDATE google.apigee.security_feedback
SET 
data__comment = '{{ comment }}',
data__displayName = '{{ displayName }}',
data__feedbackContexts = '{{ feedbackContexts }}',
data__feedbackType = '{{ feedbackType }}',
data__reason = '{{ reason }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND security_feedback_id = '{{ security_feedback_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
comment,
createTime,
displayName,
feedbackContexts,
feedbackType,
reason,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_security_feedback_delete"
    values={[
        { label: 'organizations_security_feedback_delete', value: 'organizations_security_feedback_delete' }
    ]}
>
<TabItem value="organizations_security_feedback_delete">

Deletes a specific feedback report. Used for "undo" of a feedback submission.

```sql
DELETE FROM google.apigee.security_feedback
WHERE organizations_id = '{{ organizations_id }}' --required
AND security_feedback_id = '{{ security_feedback_id }}' --required
;
```
</TabItem>
</Tabs>
