--- 
title: assessment_rules
hide_title: false
hide_table_of_contents: false
keywords:
  - assessment_rules
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assessment_rules resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assessment_rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assessment_rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.assessment_rules" /></td></tr>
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
    <td>Identifier. The resource name of the assessment rule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/assessmentRules/&#123;assessment_rule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td>If true, apply this rule to conversations. Otherwise, this rule is inactive.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this assessment rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name of the assessment rule.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleRule" /></td>
    <td><code>object</code></td>
    <td>The sample rule for the assessment rule. (id: GoogleCloudContactcenterinsightsV1SampleRule)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleInfo" /></td>
    <td><code>object</code></td>
    <td>Schedule info for the assessment rule. (id: GoogleCloudContactcenterinsightsV1ScheduleInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which this assessment rule was updated.</td>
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
    <td>Identifier. The resource name of the assessment rule. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/assessmentRules/&#123;assessment_rule&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td>If true, apply this rule to conversations. Otherwise, this rule is inactive.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this assessment rule was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Display Name of the assessment rule.</td>
</tr>
<tr>
    <td><CopyableCode code="sampleRule" /></td>
    <td><code>object</code></td>
    <td>The sample rule for the assessment rule. (id: GoogleCloudContactcenterinsightsV1SampleRule)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone isolated.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this resource is zone separated.</td>
</tr>
<tr>
    <td><CopyableCode code="scheduleInfo" /></td>
    <td><code>object</code></td>
    <td>Schedule info for the assessment rule. (id: GoogleCloudContactcenterinsightsV1ScheduleInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which this assessment rule was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assessment_rules_id"><code>assessment_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get an assessment rule.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists assessment rules.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-assessment_rule_id"><code>assessment_rule_id</code></a></td>
    <td>Creates an assessment rule.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assessment_rules_id"><code>assessment_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an assessment rule.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-assessment_rules_id"><code>assessment_rules_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an assessment rule.</td>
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
<tr id="parameter-assessment_rules_id">
    <td><CopyableCode code="assessment_rules_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assessmentRulesId)</td>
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
<tr id="parameter-assessment_rule_id">
    <td><CopyableCode code="assessment_rule_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assessmentRuleId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Get an assessment rule.

```sql
SELECT
name,
active,
createTime,
displayName,
sampleRule,
satisfiesPzi,
satisfiesPzs,
scheduleInfo,
updateTime
FROM google.contactcenterinsights.assessment_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND assessment_rules_id = '{{ assessment_rules_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists assessment rules.

```sql
SELECT
name,
active,
createTime,
displayName,
sampleRule,
satisfiesPzi,
satisfiesPzs,
scheduleInfo,
updateTime
FROM google.contactcenterinsights.assessment_rules
WHERE locations_id = '{{ locations_id }}' -- required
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

Creates an assessment rule.

```sql
INSERT INTO google.contactcenterinsights.assessment_rules (
data__active,
data__displayName,
data__name,
data__sampleRule,
data__scheduleInfo,
locations_id,
projectsId,
assessment_rule_id
)
SELECT 
{{ active }},
'{{ displayName }}',
'{{ name }}',
'{{ sampleRule }}',
'{{ scheduleInfo }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ assessment_rule_id }}'
RETURNING
name,
active,
createTime,
displayName,
sampleRule,
satisfiesPzi,
satisfiesPzs,
scheduleInfo,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: assessment_rules
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the assessment_rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the assessment_rules resource.
    - name: active
      value: {{ active }}
      description: |
        If true, apply this rule to conversations. Otherwise, this rule is inactive.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Display Name of the assessment rule.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the assessment rule. Format: projects/{project}/locations/{location}/assessmentRules/{assessment_rule}
    - name: sampleRule
      description: |
        The sample rule for the assessment rule.
      value:
        conversationFilter: "{{ conversationFilter }}"
        dimension: "{{ dimension }}"
        samplePercentage: {{ samplePercentage }}
        sampleRow: "{{ sampleRow }}"
    - name: scheduleInfo
      description: |
        Schedule info for the assessment rule.
      value:
        endTime: "{{ endTime }}"
        schedule: "{{ schedule }}"
        startTime: "{{ startTime }}"
        timeZone: "{{ timeZone }}"
    - name: assessment_rule_id
      value: "{{ assessment_rule_id }}"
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

Updates an assessment rule.

```sql
UPDATE google.contactcenterinsights.assessment_rules
SET 
data__active = {{ active }},
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__sampleRule = '{{ sampleRule }}',
data__scheduleInfo = '{{ scheduleInfo }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND assessment_rules_id = '{{ assessment_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
active,
createTime,
displayName,
sampleRule,
satisfiesPzi,
satisfiesPzs,
scheduleInfo,
updateTime;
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

Deletes an assessment rule.

```sql
DELETE FROM google.contactcenterinsights.assessment_rules
WHERE locations_id = '{{ locations_id }}' --required
AND assessment_rules_id = '{{ assessment_rules_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
