--- 
title: assessments
hide_title: false
hide_table_of_contents: false
keywords:
  - assessments
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the assessments resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>assessments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="assessments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.assessments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list' },
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get">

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
    <td>Identifier. The resource name of the assessment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the agent the assessment is for. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadataAgentInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the assessment. (STATE_UNSPECIFIED, DRAFT, PUBLISHED, APPEALED, FINALIZED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list">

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
    <td>Identifier. The resource name of the assessment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the agent the assessment is for. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadataAgentInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the assessment. (STATE_UNSPECIFIED, DRAFT, PUBLISHED, APPEALED, FINALIZED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was last updated.</td>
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
    <td>Identifier. The resource name of the assessment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the agent the assessment is for. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadataAgentInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the assessment. (STATE_UNSPECIFIED, DRAFT, PUBLISHED, APPEALED, FINALIZED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was last updated.</td>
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
    <td>Identifier. The resource name of the assessment. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/conversations/&#123;conversation&#125;/assessments/&#123;assessment&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentInfo" /></td>
    <td><code>object</code></td>
    <td>Information about the agent the assessment is for. (id: GoogleCloudContactcenterinsightsV1ConversationQualityMetadataAgentInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the assessment. (STATE_UNSPECIFIED, DRAFT, PUBLISHED, APPEALED, FINALIZED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which the assessment was last updated.</td>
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
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get Assessment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Assessments.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get Assessment.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List Assessments.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create Assessment.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create Assessment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-authorized_view_sets_id"><code>authorized_view_sets_id</code></a>, <a href="#parameter-authorized_views_id"><code>authorized_views_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Delete an Assessment.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-conversations_id"><code>conversations_id</code></a>, <a href="#parameter-assessments_id"><code>assessments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Delete an Assessment.</td>
</tr>
<tr>
    <td><a href="#appeal"><CopyableCode code="appeal" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Appeal an Assessment.</td>
</tr>
<tr>
    <td><a href="#finalize"><CopyableCode code="finalize" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Finalize an Assessment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authorizedViewSetsId"><code>authorizedViewSetsId</code></a>, <a href="#parameter-authorizedViewsId"><code>authorizedViewsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Appeal an Assessment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authorizedViewSetsId"><code>authorizedViewSetsId</code></a>, <a href="#parameter-authorizedViewsId"><code>authorizedViewsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Finalize an Assessment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish"><CopyableCode code="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authorizedViewSetsId"><code>authorizedViewSetsId</code></a>, <a href="#parameter-authorizedViewsId"><code>authorizedViewsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Publish an Assessment.</td>
</tr>
<tr>
    <td><a href="#publish"><CopyableCode code="publish" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-conversationsId"><code>conversationsId</code></a>, <a href="#parameter-assessmentsId"><code>assessmentsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Publish an Assessment.</td>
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
<tr id="parameter-assessmentsId">
    <td><CopyableCode code="assessmentsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-assessments_id">
    <td><CopyableCode code="assessments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: assessmentsId)</td>
</tr>
<tr id="parameter-authorizedViewSetsId">
    <td><CopyableCode code="authorizedViewSetsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-authorizedViewsId">
    <td><CopyableCode code="authorizedViewsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-authorized_view_sets_id">
    <td><CopyableCode code="authorized_view_sets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewSetsId)</td>
</tr>
<tr id="parameter-authorized_views_id">
    <td><CopyableCode code="authorized_views_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorizedViewsId)</td>
</tr>
<tr id="parameter-conversationsId">
    <td><CopyableCode code="conversationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-conversations_id">
    <td><CopyableCode code="conversations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: conversationsId)</td>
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
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list' },
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_get">

Get Assessment.

```sql
SELECT
name,
agentInfo,
createTime,
state,
updateTime
FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND assessments_id = '{{ assessments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_list">

List Assessments.

```sql
SELECT
name,
agentInfo,
createTime,
state,
updateTime
FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' -- required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' -- required
AND authorized_views_id = '{{ authorized_views_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="get">

Get Assessment.

```sql
SELECT
name,
agentInfo,
createTime,
state,
updateTime
FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND assessments_id = '{{ assessments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List Assessments.

```sql
SELECT
name,
agentInfo,
createTime,
state,
updateTime
FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' -- required
AND conversations_id = '{{ conversations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create' },
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_create">

Create Assessment.

```sql
INSERT INTO google.contactcenterinsights.assessments (
data__agentInfo,
data__name,
locations_id,
authorized_view_sets_id,
authorized_views_id,
conversations_id,
projectsId
)
SELECT 
'{{ agentInfo }}',
'{{ name }}',
'{{ locations_id }}',
'{{ authorized_view_sets_id }}',
'{{ authorized_views_id }}',
'{{ conversations_id }}',
'{{ projectsId }}'
RETURNING
name,
agentInfo,
createTime,
state,
updateTime
;
```
</TabItem>
<TabItem value="create">

Create Assessment.

```sql
INSERT INTO google.contactcenterinsights.assessments (
data__agentInfo,
data__name,
locations_id,
conversations_id,
projectsId
)
SELECT 
'{{ agentInfo }}',
'{{ name }}',
'{{ locations_id }}',
'{{ conversations_id }}',
'{{ projectsId }}'
RETURNING
name,
agentInfo,
createTime,
state,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: assessments
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the assessments resource.
    - name: authorized_view_sets_id
      value: "{{ authorized_view_sets_id }}"
      description: Required parameter for the assessments resource.
    - name: authorized_views_id
      value: "{{ authorized_views_id }}"
      description: Required parameter for the assessments resource.
    - name: conversations_id
      value: "{{ conversations_id }}"
      description: Required parameter for the assessments resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the assessments resource.
    - name: agentInfo
      description: |
        Information about the agent the assessment is for.
      value:
        agentId: "{{ agentId }}"
        agentType: "{{ agentType }}"
        deploymentDisplayName: "{{ deploymentDisplayName }}"
        deploymentId: "{{ deploymentId }}"
        displayName: "{{ displayName }}"
        dispositionCode: "{{ dispositionCode }}"
        entrySubagentDisplayName: "{{ entrySubagentDisplayName }}"
        entrySubagentId: "{{ entrySubagentId }}"
        location: "{{ location }}"
        studyArmId: "{{ studyArmId }}"
        studyId: "{{ studyId }}"
        team: "{{ team }}"
        teams:
          - "{{ teams }}"
        versionDisplayName: "{{ versionDisplayName }}"
        versionId: "{{ versionId }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the assessment. Format: projects/{project}/locations/{location}/conversations/{conversation}/assessments/{assessment}
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete"
    values={[
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_delete">

Delete an Assessment.

```sql
DELETE FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' --required
AND authorized_view_sets_id = '{{ authorized_view_sets_id }}' --required
AND authorized_views_id = '{{ authorized_views_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
<TabItem value="delete">

Delete an Assessment.

```sql
DELETE FROM google.contactcenterinsights.assessments
WHERE locations_id = '{{ locations_id }}' --required
AND conversations_id = '{{ conversations_id }}' --required
AND assessments_id = '{{ assessments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="appeal"
    values={[
        { label: 'appeal', value: 'appeal' },
        { label: 'finalize', value: 'finalize' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize' },
        { label: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish', value: 'projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish' },
        { label: 'publish', value: 'publish' }
    ]}
>
<TabItem value="appeal">

Appeal an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.appeal 
@locationsId='{{ locationsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="finalize">

Finalize an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.finalize 
@locationsId='{{ locationsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal">

Appeal an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.projects_locations_authorized_view_sets_authorized_views_conversations_assessments_appeal 
@locationsId='{{ locationsId }}' --required, 
@authorizedViewSetsId='{{ authorizedViewSetsId }}' --required, 
@authorizedViewsId='{{ authorizedViewsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize">

Finalize an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.projects_locations_authorized_view_sets_authorized_views_conversations_assessments_finalize 
@locationsId='{{ locationsId }}' --required, 
@authorizedViewSetsId='{{ authorizedViewSetsId }}' --required, 
@authorizedViewsId='{{ authorizedViewsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish">

Publish an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.projects_locations_authorized_view_sets_authorized_views_conversations_assessments_publish 
@locationsId='{{ locationsId }}' --required, 
@authorizedViewSetsId='{{ authorizedViewSetsId }}' --required, 
@authorizedViewsId='{{ authorizedViewsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="publish">

Publish an Assessment.

```sql
EXEC google.contactcenterinsights.assessments.publish 
@locationsId='{{ locationsId }}' --required, 
@conversationsId='{{ conversationsId }}' --required, 
@assessmentsId='{{ assessmentsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
