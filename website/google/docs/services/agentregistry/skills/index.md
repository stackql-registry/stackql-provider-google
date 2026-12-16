--- 
title: skills
hide_title: false
hide_table_of_contents: false
keywords:
  - skills
  - agentregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the skills resource in the google agentregistry service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>skills</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="skills" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.agentregistry.skills" /></td></tr>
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
    <td>Identifier. Resource name of the Skill. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;` The `&#123;skill&#125;` segment acts as the resource ID. If the skill is associated with a Publisher, this segment typically uses a hyphenated namespace prefix corresponding to the publisher (e.g., `google-workspace-create-docs`).</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultRevision" /></td>
    <td><code>string</code></td>
    <td>Optional. The full resource name of the revision currently served by default (floating track). Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;/revisions/&#123;revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Brief summary describing the capabilities of the skill. Maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the skill. Maximum length is 128 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="frontmatter" /></td>
    <td><code>object</code></td>
    <td>Output only. Lightweight frontmatter metadata attributes copied from the default revision. (id: Frontmatter)</td>
</tr>
<tr>
    <td><CopyableCode code="initialRevision" /></td>
    <td><code>object</code></td>
    <td>Represents an immutable, versioned snapshot of a Skill package. (id: SkillRevision)</td>
</tr>
<tr>
    <td><CopyableCode code="publisher" /></td>
    <td><code>string</code></td>
    <td>Optional. The publisher resource associated with this skill. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/publishers/&#123;publisher&#125;` The publisher dictates the allowed namespace prefixes for the skill's name and logical `skill_id` (e.g., Publisher `google` authorizes the `google-*` prefix).</td>
</tr>
<tr>
    <td><CopyableCode code="scanningConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional. Scanning configuration for the skill. (id: ScanningConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="skillId" /></td>
    <td><code>string</code></td>
    <td>Output only. A stable, globally unique logical identifier for the skill. It is securely constructed by the backend by combining the associated `publisher`'s verified namespace and the skill's resource ID to enforce strict ownership. For example, the prefix `google-` is reserved exclusively for first-party Google publishers to prevent namespace squatting. Example: `urn:skill:google-workspace:create-docs`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-managed state of the skill. (STATE_UNSPECIFIED, STATE_CREATING, STATE_DRAFT, STATE_ACTIVE, STATE_DISABLED, STATE_DEPRECATED, STATE_DECOMMISSIONED, STATE_DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="targetState" /></td>
    <td><code>string</code></td>
    <td>Required. User-managed target state of the skill. (TARGET_STATE_UNSPECIFIED, TARGET_STATE_DRAFT, TARGET_STATE_ACTIVE, TARGET_STATE_DISABLED, TARGET_STATE_DEPRECATED, TARGET_STATE_DECOMMISSIONED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Structural deployment type (SIMPLE leaf vs COMPOSITE bundle). (TYPE_UNSPECIFIED, SIMPLE)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Universally unique identifier (UUID4) for the logical container.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time.</td>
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
    <td>Identifier. Resource name of the Skill. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;` The `&#123;skill&#125;` segment acts as the resource ID. If the skill is associated with a Publisher, this segment typically uses a hyphenated namespace prefix corresponding to the publisher (e.g., `google-workspace-create-docs`).</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create time.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultRevision" /></td>
    <td><code>string</code></td>
    <td>Optional. The full resource name of the revision currently served by default (floating track). Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;/revisions/&#123;revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Brief summary describing the capabilities of the skill. Maximum length is 2048 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Human-readable display name of the skill. Maximum length is 128 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="frontmatter" /></td>
    <td><code>object</code></td>
    <td>Output only. Lightweight frontmatter metadata attributes copied from the default revision. (id: Frontmatter)</td>
</tr>
<tr>
    <td><CopyableCode code="initialRevision" /></td>
    <td><code>object</code></td>
    <td>Represents an immutable, versioned snapshot of a Skill package. (id: SkillRevision)</td>
</tr>
<tr>
    <td><CopyableCode code="publisher" /></td>
    <td><code>string</code></td>
    <td>Optional. The publisher resource associated with this skill. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/publishers/&#123;publisher&#125;` The publisher dictates the allowed namespace prefixes for the skill's name and logical `skill_id` (e.g., Publisher `google` authorizes the `google-*` prefix).</td>
</tr>
<tr>
    <td><CopyableCode code="scanningConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional. Scanning configuration for the skill. (id: ScanningConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="skillId" /></td>
    <td><code>string</code></td>
    <td>Output only. A stable, globally unique logical identifier for the skill. It is securely constructed by the backend by combining the associated `publisher`'s verified namespace and the skill's resource ID to enforce strict ownership. For example, the prefix `google-` is reserved exclusively for first-party Google publishers to prevent namespace squatting. Example: `urn:skill:google-workspace:create-docs`</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-managed state of the skill. (STATE_UNSPECIFIED, STATE_CREATING, STATE_DRAFT, STATE_ACTIVE, STATE_DISABLED, STATE_DEPRECATED, STATE_DECOMMISSIONED, STATE_DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="targetState" /></td>
    <td><code>string</code></td>
    <td>Required. User-managed target state of the skill. (TARGET_STATE_UNSPECIFIED, TARGET_STATE_DRAFT, TARGET_STATE_ACTIVE, TARGET_STATE_DISABLED, TARGET_STATE_DEPRECATED, TARGET_STATE_DECOMMISSIONED)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Structural deployment type (SIMPLE leaf vs COMPOSITE bundle). (TYPE_UNSPECIFIED, SIMPLE)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Universally unique identifier (UUID4) for the logical container.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Update time.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetches the active configuration and metadata of a Skill.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists logical Skills available in a project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-skill_id"><code>skill_id</code></a></td>
    <td>========================================================================= # Skills Collection APIs Creates a Skill resource container, optionally publishing the initial SkillRevision inline in a single, atomic CRUD roundtrip.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates Skill metadata or overrides active pointers/state using REST standard PATCH.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a Skill container along with all its revisions.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-searchString"><code>searchString</code></a>, <a href="#parameter-searchType"><code>searchType</code></a></td>
    <td>Custom deep-search method to filter by frontmatter or query SKILL.md text blobs.</td>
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
<tr id="parameter-skills_id">
    <td><CopyableCode code="skills_id" /></td>
    <td><code>string</code></td>
    <td> (wire: skillsId)</td>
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
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-searchString">
    <td><CopyableCode code="searchString" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-searchType">
    <td><CopyableCode code="searchType" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-skill_id">
    <td><CopyableCode code="skill_id" /></td>
    <td><code>string</code></td>
    <td> (wire: skillId)</td>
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

Fetches the active configuration and metadata of a Skill.

```sql
SELECT
name,
createTime,
defaultRevision,
description,
displayName,
frontmatter,
initialRevision,
publisher,
scanningConfig,
skillId,
state,
targetState,
type,
uid,
updateTime
FROM google.agentregistry.skills
WHERE locations_id = '{{ locations_id }}' -- required
AND skills_id = '{{ skills_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists logical Skills available in a project.

```sql
SELECT
name,
createTime,
defaultRevision,
description,
displayName,
frontmatter,
initialRevision,
publisher,
scanningConfig,
skillId,
state,
targetState,
type,
uid,
updateTime
FROM google.agentregistry.skills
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

========================================================================= # Skills Collection APIs Creates a Skill resource container, optionally publishing the initial SkillRevision inline in a single, atomic CRUD roundtrip.

```sql
INSERT INTO google.agentregistry.skills (
data__defaultRevision,
data__description,
data__displayName,
data__initialRevision,
data__name,
data__publisher,
data__scanningConfig,
data__targetState,
data__type,
locations_id,
projectsId,
request_id,
skill_id
)
SELECT 
'{{ defaultRevision }}',
'{{ description }}',
'{{ displayName }}',
'{{ initialRevision }}',
'{{ name }}',
'{{ publisher }}',
'{{ scanningConfig }}',
'{{ targetState }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ skill_id }}'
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
- name: skills
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the skills resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the skills resource.
    - name: defaultRevision
      value: "{{ defaultRevision }}"
      description: |
        Optional. The full resource name of the revision currently served by default (floating track). Format: \`projects/{project}/locations/{location}/skills/{skill}/revisions/{revision}\`
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Brief summary describing the capabilities of the skill. Maximum length is 2048 characters.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Human-readable display name of the skill. Maximum length is 128 characters.
    - name: initialRevision
      description: |
        Represents an immutable, versioned snapshot of a Skill package.
      value:
        archiveUploadSource:
          archiveContent: "{{ archiveContent }}"
        createTime: "{{ createTime }}"
        frontmatter:
          compatibility: "{{ compatibility }}"
          description: "{{ description }}"
          license: "{{ license }}"
          metadata: "{{ metadata }}"
          name: "{{ name }}"
        gcsSource:
          generation: "{{ generation }}"
          uri: "{{ uri }}"
        name: "{{ name }}"
        scanResult:
          errorMessage: "{{ errorMessage }}"
          findings:
            - "{{ findings }}"
          scanState: "{{ scanState }}"
          scanTime: "{{ scanTime }}"
        sha256Hash: "{{ sha256Hash }}"
        sizeBytes: "{{ sizeBytes }}"
        state: "{{ state }}"
        uid: "{{ uid }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the Skill. Format: \`projects/{project}/locations/{location}/skills/{skill}\` The \`{skill}\` segment acts as the resource ID. If the skill is associated with a Publisher, this segment typically uses a hyphenated namespace prefix corresponding to the publisher (e.g., \`google-workspace-create-docs\`).
    - name: publisher
      value: "{{ publisher }}"
      description: |
        Optional. The publisher resource associated with this skill. Format: \`projects/{project}/locations/{location}/publishers/{publisher}\` The publisher dictates the allowed namespace prefixes for the skill's name and logical \`skill_id\` (e.g., Publisher \`google\` authorizes the \`google-*\` prefix).
    - name: scanningConfig
      description: |
        Optional. Optional. Scanning configuration for the skill.
      value:
        policy: "{{ policy }}"
    - name: targetState
      value: "{{ targetState }}"
      description: |
        Required. User-managed target state of the skill.
      valid_values: ['TARGET_STATE_UNSPECIFIED', 'TARGET_STATE_DRAFT', 'TARGET_STATE_ACTIVE', 'TARGET_STATE_DISABLED', 'TARGET_STATE_DEPRECATED', 'TARGET_STATE_DECOMMISSIONED']
    - name: type
      value: "{{ type }}"
      description: |
        Required. Structural deployment type (SIMPLE leaf vs COMPOSITE bundle).
      valid_values: ['TYPE_UNSPECIFIED', 'SIMPLE']
    - name: request_id
      value: "{{ request_id }}"
    - name: skill_id
      value: "{{ skill_id }}"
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

Updates Skill metadata or overrides active pointers/state using REST standard PATCH.

```sql
UPDATE google.agentregistry.skills
SET 
data__defaultRevision = '{{ defaultRevision }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__initialRevision = '{{ initialRevision }}',
data__name = '{{ name }}',
data__publisher = '{{ publisher }}',
data__scanningConfig = '{{ scanningConfig }}',
data__targetState = '{{ targetState }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND skills_id = '{{ skills_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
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

Deletes a Skill container along with all its revisions.

```sql
DELETE FROM google.agentregistry.skills
WHERE locations_id = '{{ locations_id }}' --required
AND skills_id = '{{ skills_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="search"
    values={[
        { label: 'search', value: 'search' }
    ]}
>
<TabItem value="search">

Custom deep-search method to filter by frontmatter or query SKILL.md text blobs.

```sql
EXEC google.agentregistry.skills.search 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@searchString='{{ searchString }}', 
@searchType='{{ searchType }}'
;
```
</TabItem>
</Tabs>
