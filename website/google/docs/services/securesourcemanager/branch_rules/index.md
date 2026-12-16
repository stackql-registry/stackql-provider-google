--- 
title: branch_rules
hide_title: false
hide_table_of_contents: false
keywords:
  - branch_rules
  - securesourcemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the branch_rules resource in the google securesourcemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>branch_rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="branch_rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securesourcemanager.branch_rules" /></td></tr>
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
    <td>Identifier. A unique identifier for a BranchRule. The name should be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/repositories/&#123;repository&#125;/branchRules/&#123;branch_rule&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allowStaleReviews" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if allow stale reviews or approvals before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the branch rule is disabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="includePattern" /></td>
    <td><code>string</code></td>
    <td>Optional. The pattern of the branch that can match to this BranchRule. Specified as regex. .* for all branches. Examples: main, (main|release.*). Current MVP phase only support `.*` for wildcard.</td>
</tr>
<tr>
    <td><CopyableCode code="minimumApprovalsCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The minimum number of approvals required for the branch rule to be matched.</td>
</tr>
<tr>
    <td><CopyableCode code="minimumReviewsCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The minimum number of reviews required for the branch rule to be matched.</td>
</tr>
<tr>
    <td><CopyableCode code="requireCodeOwnerApproval" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if code owners must approve before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requireCommentsResolved" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if require comments resolved before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requireLinearHistory" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if require linear history before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requirePullRequest" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the branch rule requires a pull request or not.</td>
</tr>
<tr>
    <td><CopyableCode code="requiredStatusChecks" /></td>
    <td><code>array</code></td>
    <td>Optional. List of required status checks before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the repository.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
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
    <td>Identifier. A unique identifier for a BranchRule. The name should be of the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/repositories/&#123;repository&#125;/branchRules/&#123;branch_rule&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allowStaleReviews" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if allow stale reviews or approvals before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the branch rule is disabled or not.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="includePattern" /></td>
    <td><code>string</code></td>
    <td>Optional. The pattern of the branch that can match to this BranchRule. Specified as regex. .* for all branches. Examples: main, (main|release.*). Current MVP phase only support `.*` for wildcard.</td>
</tr>
<tr>
    <td><CopyableCode code="minimumApprovalsCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The minimum number of approvals required for the branch rule to be matched.</td>
</tr>
<tr>
    <td><CopyableCode code="minimumReviewsCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. The minimum number of reviews required for the branch rule to be matched.</td>
</tr>
<tr>
    <td><CopyableCode code="requireCodeOwnerApproval" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if code owners must approve before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requireCommentsResolved" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if require comments resolved before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requireLinearHistory" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if require linear history before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="requirePullRequest" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the branch rule requires a pull request or not.</td>
</tr>
<tr>
    <td><CopyableCode code="requiredStatusChecks" /></td>
    <td><code>array</code></td>
    <td>Optional. List of required status checks before merging to the branch.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the repository.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update timestamp.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-branch_rules_id"><code>branch_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>GetBranchRule gets a branch rule.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>ListBranchRules lists branch rules in a given repository.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-branch_rule_id"><code>branch_rule_id</code></a></td>
    <td>CreateBranchRule creates a branch rule in a given repository.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-branch_rules_id"><code>branch_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>UpdateBranchRule updates a branch rule.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-branch_rules_id"><code>branch_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a></td>
    <td>DeleteBranchRule deletes a branch rule.</td>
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
<tr id="parameter-branch_rules_id">
    <td><CopyableCode code="branch_rules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: branchRulesId)</td>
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
<tr id="parameter-repositories_id">
    <td><CopyableCode code="repositories_id" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoriesId)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-branch_rule_id">
    <td><CopyableCode code="branch_rule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: branchRuleId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

GetBranchRule gets a branch rule.

```sql
SELECT
name,
allowStaleReviews,
annotations,
createTime,
disabled,
etag,
includePattern,
minimumApprovalsCount,
minimumReviewsCount,
requireCodeOwnerApproval,
requireCommentsResolved,
requireLinearHistory,
requirePullRequest,
requiredStatusChecks,
uid,
updateTime
FROM google.securesourcemanager.branch_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND branch_rules_id = '{{ branch_rules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

ListBranchRules lists branch rules in a given repository.

```sql
SELECT
name,
allowStaleReviews,
annotations,
createTime,
disabled,
etag,
includePattern,
minimumApprovalsCount,
minimumReviewsCount,
requireCodeOwnerApproval,
requireCommentsResolved,
requireLinearHistory,
requirePullRequest,
requiredStatusChecks,
uid,
updateTime
FROM google.securesourcemanager.branch_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

CreateBranchRule creates a branch rule in a given repository.

```sql
INSERT INTO google.securesourcemanager.branch_rules (
data__allowStaleReviews,
data__annotations,
data__disabled,
data__etag,
data__includePattern,
data__minimumApprovalsCount,
data__minimumReviewsCount,
data__name,
data__requireCodeOwnerApproval,
data__requireCommentsResolved,
data__requireLinearHistory,
data__requirePullRequest,
data__requiredStatusChecks,
locations_id,
repositories_id,
projectsId,
branch_rule_id
)
SELECT 
{{ allowStaleReviews }},
'{{ annotations }}',
{{ disabled }},
'{{ etag }}',
'{{ includePattern }}',
{{ minimumApprovalsCount }},
{{ minimumReviewsCount }},
'{{ name }}',
{{ requireCodeOwnerApproval }},
{{ requireCommentsResolved }},
{{ requireLinearHistory }},
{{ requirePullRequest }},
'{{ requiredStatusChecks }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}',
'{{ branch_rule_id }}'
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
- name: branch_rules
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the branch_rules resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the branch_rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the branch_rules resource.
    - name: allowStaleReviews
      value: {{ allowStaleReviews }}
      description: |
        Optional. Determines if allow stale reviews or approvals before merging to the branch.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. User annotations. These attributes can only be set and used by the user. See https://google.aip.dev/128#annotations for more details such as format and size limitations.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Determines if the branch rule is disabled or not.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: includePattern
      value: "{{ includePattern }}"
      description: |
        Optional. The pattern of the branch that can match to this BranchRule. Specified as regex. .* for all branches. Examples: main, (main|release.*). Current MVP phase only support \`.*\` for wildcard.
    - name: minimumApprovalsCount
      value: {{ minimumApprovalsCount }}
      description: |
        Optional. The minimum number of approvals required for the branch rule to be matched.
    - name: minimumReviewsCount
      value: {{ minimumReviewsCount }}
      description: |
        Optional. The minimum number of reviews required for the branch rule to be matched.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. A unique identifier for a BranchRule. The name should be of the format: \`projects/{project}/locations/{location}/repositories/{repository}/branchRules/{branch_rule}\`
    - name: requireCodeOwnerApproval
      value: {{ requireCodeOwnerApproval }}
      description: |
        Optional. Determines if code owners must approve before merging to the branch.
    - name: requireCommentsResolved
      value: {{ requireCommentsResolved }}
      description: |
        Optional. Determines if require comments resolved before merging to the branch.
    - name: requireLinearHistory
      value: {{ requireLinearHistory }}
      description: |
        Optional. Determines if require linear history before merging to the branch.
    - name: requirePullRequest
      value: {{ requirePullRequest }}
      description: |
        Optional. Determines if the branch rule requires a pull request or not.
    - name: requiredStatusChecks
      description: |
        Optional. List of required status checks before merging to the branch.
      value:
        - context: "{{ context }}"
    - name: branch_rule_id
      value: "{{ branch_rule_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

UpdateBranchRule updates a branch rule.

```sql
UPDATE google.securesourcemanager.branch_rules
SET 
data__allowStaleReviews = {{ allowStaleReviews }},
data__annotations = '{{ annotations }}',
data__disabled = {{ disabled }},
data__etag = '{{ etag }}',
data__includePattern = '{{ includePattern }}',
data__minimumApprovalsCount = {{ minimumApprovalsCount }},
data__minimumReviewsCount = {{ minimumReviewsCount }},
data__name = '{{ name }}',
data__requireCodeOwnerApproval = {{ requireCodeOwnerApproval }},
data__requireCommentsResolved = {{ requireCommentsResolved }},
data__requireLinearHistory = {{ requireLinearHistory }},
data__requirePullRequest = {{ requirePullRequest }},
data__requiredStatusChecks = '{{ requiredStatusChecks }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND branch_rules_id = '{{ branch_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
done,
error,
metadata,
response;
```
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

DeleteBranchRule deletes a branch rule.

```sql
DELETE FROM google.securesourcemanager.branch_rules
WHERE locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND branch_rules_id = '{{ branch_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = '{{ allow_missing }}'
;
```
</TabItem>
</Tabs>
