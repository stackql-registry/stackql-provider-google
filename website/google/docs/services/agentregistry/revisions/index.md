--- 
title: revisions
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions
  - agentregistry
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions resource in the google agentregistry service using SQL"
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
<tr><td><b>Id</b></td><td><CopyableCode code="google.agentregistry.revisions" /></td></tr>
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
    <td>Identifier. Resource name of the SkillRevision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;/revisions/&#123;revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="archiveUploadSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Direct write-only raw archive upload source. (id: ArchiveUploadSource)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Revision creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="frontmatter" /></td>
    <td><code>object</code></td>
    <td>Output only. Extracted YAML frontmatter configuration snapshot. (id: Frontmatter)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Cloud Storage object generation URI. (id: GcsSource)</td>
</tr>
<tr>
    <td><CopyableCode code="scanResult" /></td>
    <td><code>object</code></td>
    <td>Output only. Scan result of the skill revision. (id: ScanResult)</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Hash" /></td>
    <td><code>string</code></td>
    <td>Output only. Cryptographic SHA-256 integrity and deduplication digest of the payload zip.</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the compiled zip payload in bytes (assists client download progress).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-managed lifecycle state of this revision. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Universally unique identifier (UUID4) for the skill revision.</td>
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
    <td>Identifier. Resource name of the SkillRevision. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/skills/&#123;skill&#125;/revisions/&#123;revision&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="archiveUploadSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Direct write-only raw archive upload source. (id: ArchiveUploadSource)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Revision creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="frontmatter" /></td>
    <td><code>object</code></td>
    <td>Output only. Extracted YAML frontmatter configuration snapshot. (id: Frontmatter)</td>
</tr>
<tr>
    <td><CopyableCode code="gcsSource" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Cloud Storage object generation URI. (id: GcsSource)</td>
</tr>
<tr>
    <td><CopyableCode code="scanResult" /></td>
    <td><code>object</code></td>
    <td>Output only. Scan result of the skill revision. (id: ScanResult)</td>
</tr>
<tr>
    <td><CopyableCode code="sha256Hash" /></td>
    <td><code>string</code></td>
    <td>Output only. Cryptographic SHA-256 integrity and deduplication digest of the payload zip.</td>
</tr>
<tr>
    <td><CopyableCode code="sizeBytes" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. Size of the compiled zip payload in bytes (assists client download progress).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The system-managed lifecycle state of this revision. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Universally unique identifier (UUID4) for the skill revision.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single immutable Revision.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all revisions belonging to a parent Skill.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-skill_revision_id"><code>skill_revision_id</code></a></td>
    <td>Creates a new immutable revision and triggers validation pipelines.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-skills_id"><code>skills_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a specific revision (restricted to admins to purge accidentally committed secrets).</td>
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
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
</tr>
<tr id="parameter-skills_id">
    <td><CopyableCode code="skills_id" /></td>
    <td><code>string</code></td>
    <td> (wire: skillsId)</td>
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
<tr id="parameter-skill_revision_id">
    <td><CopyableCode code="skill_revision_id" /></td>
    <td><code>string</code></td>
    <td> (wire: skillRevisionId)</td>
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

Gets details of a single immutable Revision.

```sql
SELECT
name,
archiveUploadSource,
createTime,
frontmatter,
gcsSource,
scanResult,
sha256Hash,
sizeBytes,
state,
uid
FROM google.agentregistry.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND skills_id = '{{ skills_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all revisions belonging to a parent Skill.

```sql
SELECT
name,
archiveUploadSource,
createTime,
frontmatter,
gcsSource,
scanResult,
sha256Hash,
sizeBytes,
state,
uid
FROM google.agentregistry.revisions
WHERE locations_id = '{{ locations_id }}' -- required
AND skills_id = '{{ skills_id }}' -- required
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

Creates a new immutable revision and triggers validation pipelines.

```sql
INSERT INTO google.agentregistry.revisions (
data__archiveUploadSource,
data__gcsSource,
data__name,
locations_id,
skills_id,
projectsId,
request_id,
skill_revision_id
)
SELECT 
'{{ archiveUploadSource }}',
'{{ gcsSource }}',
'{{ name }}',
'{{ locations_id }}',
'{{ skills_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ skill_revision_id }}'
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
- name: revisions
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the revisions resource.
    - name: skills_id
      value: "{{ skills_id }}"
      description: Required parameter for the revisions resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the revisions resource.
    - name: archiveUploadSource
      description: |
        Optional. Immutable. Direct write-only raw archive upload source.
      value:
        archiveContent: "{{ archiveContent }}"
    - name: gcsSource
      description: |
        Optional. Immutable. Cloud Storage object generation URI.
      value:
        generation: "{{ generation }}"
        uri: "{{ uri }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the SkillRevision. Format: \`projects/{project}/locations/{location}/skills/{skill}/revisions/{revision}\`
    - name: request_id
      value: "{{ request_id }}"
    - name: skill_revision_id
      value: "{{ skill_revision_id }}"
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

Deletes a specific revision (restricted to admins to purge accidentally committed secrets).

```sql
DELETE FROM google.agentregistry.revisions
WHERE locations_id = '{{ locations_id }}' --required
AND skills_id = '{{ skills_id }}' --required
AND revisions_id = '{{ revisions_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
