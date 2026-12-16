--- 
title: qa_scorecards
hide_title: false
hide_table_of_contents: false
keywords:
  - qa_scorecards
  - contactcenterinsights
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the qa_scorecards resource in the google contactcenterinsights service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>qa_scorecards</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="qa_scorecards" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenterinsights.qa_scorecards" /></td></tr>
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
    <td>Identifier. The scorecard name. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;qa_scorecard&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this scorecard was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A text description explaining the intent of the scorecard.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-specified display name of the scorecard.</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Whether the scorecard is the default one for the project. A default scorecard cannot be deleted and will always appear first in scorecard selector.</td>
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
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td>Output only. The source of the scorecard. (QA_SCORECARD_SOURCE_UNSPECIFIED, QA_SCORECARD_SOURCE_CUSTOMER_DEFINED, QA_SCORECARD_SOURCE_DISCOVERY_ENGINE, QA_SCORECARD_SOURCE_INTENT_TAXONOMY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the scorecard was updated.</td>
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
    <td>Identifier. The scorecard name. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/qaScorecards/&#123;qa_scorecard&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this scorecard was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A text description explaining the intent of the scorecard.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-specified display name of the scorecard.</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Whether the scorecard is the default one for the project. A default scorecard cannot be deleted and will always appear first in scorecard selector.</td>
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
    <td><CopyableCode code="source" /></td>
    <td><code>string</code></td>
    <td>Output only. The source of the scorecard. (QA_SCORECARD_SOURCE_UNSPECIFIED, QA_SCORECARD_SOURCE_CUSTOMER_DEFINED, QA_SCORECARD_SOURCE_DISCOVERY_ENGINE, QA_SCORECARD_SOURCE_INTENT_TAXONOMY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The most recent time at which the scorecard was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a QaScorecard.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-qa_scorecard_sources"><code>qa_scorecard_sources</code></a></td>
    <td>Lists QaScorecards.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-qa_scorecard_id"><code>qa_scorecard_id</code></a></td>
    <td>Create a QaScorecard.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a QaScorecard.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-qa_scorecards_id"><code>qa_scorecards_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes a QaScorecard.</td>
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
<tr id="parameter-qa_scorecards_id">
    <td><CopyableCode code="qa_scorecards_id" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardsId)</td>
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
<tr id="parameter-qa_scorecard_id">
    <td><CopyableCode code="qa_scorecard_id" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardId)</td>
</tr>
<tr id="parameter-qa_scorecard_sources">
    <td><CopyableCode code="qa_scorecard_sources" /></td>
    <td><code>string</code></td>
    <td> (wire: qaScorecardSources)</td>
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

Gets a QaScorecard.

```sql
SELECT
name,
createTime,
description,
displayName,
isDefault,
satisfiesPzi,
satisfiesPzs,
source,
updateTime
FROM google.contactcenterinsights.qa_scorecards
WHERE locations_id = '{{ locations_id }}' -- required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists QaScorecards.

```sql
SELECT
name,
createTime,
description,
displayName,
isDefault,
satisfiesPzi,
satisfiesPzs,
source,
updateTime
FROM google.contactcenterinsights.qa_scorecards
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Create a QaScorecard.

```sql
INSERT INTO google.contactcenterinsights.qa_scorecards (
data__description,
data__displayName,
data__isDefault,
data__name,
locations_id,
projectsId,
qa_scorecard_id
)
SELECT 
'{{ description }}',
'{{ displayName }}',
{{ isDefault }},
'{{ name }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ qa_scorecard_id }}'
RETURNING
name,
createTime,
description,
displayName,
isDefault,
satisfiesPzi,
satisfiesPzs,
source,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: qa_scorecards
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the qa_scorecards resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the qa_scorecards resource.
    - name: description
      value: "{{ description }}"
      description: |
        A text description explaining the intent of the scorecard.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The user-specified display name of the scorecard.
    - name: isDefault
      value: {{ isDefault }}
      description: |
        Whether the scorecard is the default one for the project. A default scorecard cannot be deleted and will always appear first in scorecard selector.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The scorecard name. Format: projects/{project}/locations/{location}/qaScorecards/{qa_scorecard}
    - name: qa_scorecard_id
      value: "{{ qa_scorecard_id }}"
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

Updates a QaScorecard.

```sql
UPDATE google.contactcenterinsights.qa_scorecards
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__isDefault = {{ isDefault }},
data__name = '{{ name }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
displayName,
isDefault,
satisfiesPzi,
satisfiesPzs,
source,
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

Deletes a QaScorecard.

```sql
DELETE FROM google.contactcenterinsights.qa_scorecards
WHERE locations_id = '{{ locations_id }}' --required
AND qa_scorecards_id = '{{ qa_scorecards_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>
