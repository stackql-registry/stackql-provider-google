--- 
title: revisions
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>revisions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="revisions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.revisions" /></td></tr>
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
    <td>Identifier. The name of the scorecard revision. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;qa_scorecard&#125;/revisions/&#123;revision&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="alternateIds" /></td>
    <td><code>array</code></td>
    <td>Output only. Alternative IDs for this revision of the scorecard, e.g., `latest`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp that the revision was created.</td>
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
    <td><CopyableCode code="snapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the scorecard at the time of this revision's creation. (id: GoogleCloudContactcenterinsightsV1QaScorecard)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the scorecard revision, indicating whether it's ready to be used in analysis. (STATE_UNSPECIFIED, EDITABLE, TRAINING, TRAINING_FAILED, READY, DELETING, TRAINING_CANCELLED)</td>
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
    <td>Identifier. The name of the scorecard revision. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;qa_scorecard&#125;/revisions/&#123;revision&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="alternateIds" /></td>
    <td><code>array</code></td>
    <td>Output only. Alternative IDs for this revision of the scorecard, e.g., `latest`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp that the revision was created.</td>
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
    <td><CopyableCode code="snapshot" /></td>
    <td><code>object</code></td>
    <td>The snapshot of the scorecard at the time of this revision's creation. (id: GoogleCloudContactcenterinsightsV1QaScorecard)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the scorecard revision, indicating whether it's ready to be used in analysis. (STATE_UNSPECIFIED, EDITABLE, TRAINING, TRAINING_FAILED, READY, DELETING, TRAINING_CANCELLED)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a QaScorecardRevision.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-qa_scorecard_sources"><code>qa_scorecard_sources</code></a></td>
    <td>Lists all revisions under the parent QaScorecard.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-qa_scorecard_revision_id"><code>qa_scorecard_revision_id</code></a></td>
    <td>Creates a QaScorecardRevision.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a QaScorecardRevision.</td>
</tr>
<tr>
    <td><a href="#deploy"><CopyableCode code="deploy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-qaScorecardsId"><code>qaScorecardsId</code></a>, <a href="#parameter-revisionsId"><code>revisionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deploy a QaScorecardRevision.</td>
</tr>
<tr>
    <td><a href="#tune_qa_scorecard_revision"><CopyableCode code="tune_qa_scorecard_revision" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-qaScorecardsId"><code>qaScorecardsId</code></a>, <a href="#parameter-revisionsId"><code>revisionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fine tune one or more QaModels.</td>
</tr>
<tr>
    <td><a href="#undeploy"><CopyableCode code="undeploy" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-qaScorecardsId"><code>qaScorecardsId</code></a>, <a href="#parameter-revisionsId"><code>revisionsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Undeploy a QaScorecardRevision.</td>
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
<tr id="parameter-qaScorecardsId">
    <td><CopyableCode code="qaScorecardsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-qa_scorecards_id">
    <td><CopyableCode code="qa_scorecards_id" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardsId)</td>
</tr>
<tr id="parameter-revisionsId">
    <td><CopyableCode code="revisionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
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
<tr id="parameter-qa_scorecard_revision_id">
    <td><CopyableCode code="qa_scorecard_revision_id" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardRevisionId)</td>
</tr>
<tr id="parameter-qa_scorecard_sources">
    <td><CopyableCode code="qa_scorecard_sources" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardSources)</td>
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

Gets a QaScorecardRevision.

```sql
SELECT
name,
alternateIds,
createTime,
satisfiesPzi,
satisfiesPzs,
snapshot,
state
FROM google.contactcenterinsights.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all revisions under the parent QaScorecard.

```sql
SELECT
name,
alternateIds,
createTime,
satisfiesPzi,
satisfiesPzs,
snapshot,
state
FROM google.contactcenterinsights.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND qa_scorecard_sources = '{{ qa_scorecard_sources }}'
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

Creates a QaScorecardRevision.

```sql
INSERT INTO google.contactcenterinsights.revisions (
data__name,
data__snapshot,
locations_id,
qa_scorecards_id,
projectsId,
qa_scorecard_revision_id
)
SELECT 
'{{ name }}',
'{{ snapshot }}',
'{{ locations_id }}',
'{{ qa_scorecards_id }}',
'{{ projectsId }}',
'{{ qa_scorecard_revision_id }}'
RETURNING
name,
alternateIds,
createTime,
satisfiesPzi,
satisfiesPzs,
snapshot,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: revisions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the revisions resource.
    - name: qa_scorecards_id
      value: "{{ qa_scorecards_id }}"
      description: Required parameter for the revisions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the revisions resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The name of the scorecard revision. Format: projects/{project}/locations/{location}/qaScorecards/{qa_scorecard}/revisions/{revision}
    - name: snapshot
      description: |
        The snapshot of the scorecard at the time of this revision's creation.
      value:
        createTime: "{{ createTime }}"
        description: "{{ description }}"
        displayName: "{{ displayName }}"
        isDefault: {{ isDefault }}
        name: "{{ name }}"
        satisfiesPzi: {{ satisfiesPzi }}
        satisfiesPzs: {{ satisfiesPzs }}
        source: "{{ source }}"
        updateTime: "{{ updateTime }}"
    - name: qa_scorecard_revision_id
      value: "{{ qa_scorecard_revision_id }}"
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

Deletes a QaScorecardRevision.

```sql
DELETE FROM google.contactcenterinsights.revisions
WHERE locations_id = '{{ locations_id }}' --required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="deploy"
    values={[
        { label: 'deploy', value: 'deploy' },
        { label: 'tune_qa_scorecard_revision', value: 'tune_qa_scorecard_revision' },
        { label: 'undeploy', value: 'undeploy' }
    ]}
>
<TabItem value="deploy">

Deploy a QaScorecardRevision.

```sql
EXEC google.contactcenterinsights.revisions.deploy 
@locationsId='{{ locationsId }}' --required, 
@qaScorecardsId='{{ qaScorecardsId }}' --required, 
@revisionsId='{{ revisionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="tune_qa_scorecard_revision">

Fine tune one or more QaModels.

```sql
EXEC google.contactcenterinsights.revisions.tune_qa_scorecard_revision 
@locationsId='{{ locationsId }}' --required, 
@qaScorecardsId='{{ qaScorecardsId }}' --required, 
@revisionsId='{{ revisionsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"filter": "{{ filter }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="undeploy">

Undeploy a QaScorecardRevision.

```sql
EXEC google.contactcenterinsights.revisions.undeploy 
@locationsId='{{ locationsId }}' --required, 
@qaScorecardsId='{{ qaScorecardsId }}' --required, 
@revisionsId='{{ revisionsId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
