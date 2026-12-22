--- 
title: hooks
hide_title: false
hide_table_of_contents: false
keywords:
  - hooks
  - securesourcemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the hooks resource in the google securesourcemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>hooks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="hooks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.securesourcemanager.hooks" /></td></tr>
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
    <td>Identifier. A unique identifier for a Hook. The name should be of the format: `projects/&#123;project&#125;/locations/&#123;location_id&#125;/repositories/&#123;repository_id&#125;/hooks/&#123;hook_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the hook disabled or not. Set to true to stop sending traffic.</td>
</tr>
<tr>
    <td><CopyableCode code="events" /></td>
    <td><code>array</code></td>
    <td>Optional. The events that trigger hook on.</td>
</tr>
<tr>
    <td><CopyableCode code="pushOption" /></td>
    <td><code>object</code></td>
    <td>Optional. The trigger option for push events. (id: PushOption)</td>
</tr>
<tr>
    <td><CopyableCode code="sensitiveQueryString" /></td>
    <td><code>string</code></td>
    <td>Optional. The sensitive query string to be appended to the target URI.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountAuth" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the hook uses the Repository Service Account to generate an OIDC ID Token for webhook authentication.</td>
</tr>
<tr>
    <td><CopyableCode code="targetUri" /></td>
    <td><code>string</code></td>
    <td>Required. The target URI to which the payloads will be delivered.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the hook.</td>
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
    <td>Identifier. A unique identifier for a Hook. The name should be of the format: `projects/&#123;project&#125;/locations/&#123;location_id&#125;/repositories/&#123;repository_id&#125;/hooks/&#123;hook_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Create timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the hook disabled or not. Set to true to stop sending traffic.</td>
</tr>
<tr>
    <td><CopyableCode code="events" /></td>
    <td><code>array</code></td>
    <td>Optional. The events that trigger hook on.</td>
</tr>
<tr>
    <td><CopyableCode code="pushOption" /></td>
    <td><code>object</code></td>
    <td>Optional. The trigger option for push events. (id: PushOption)</td>
</tr>
<tr>
    <td><CopyableCode code="sensitiveQueryString" /></td>
    <td><code>string</code></td>
    <td>Optional. The sensitive query string to be appended to the target URI.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountAuth" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Determines if the hook uses the Repository Service Account to generate an OIDC ID Token for webhook authentication.</td>
</tr>
<tr>
    <td><CopyableCode code="targetUri" /></td>
    <td><code>string</code></td>
    <td>Required. The target URI to which the payloads will be delivered.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the hook.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-hooks_id"><code>hooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets metadata of a hook.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists hooks in a given repository.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-hook_id"><code>hook_id</code></a></td>
    <td>Creates a new hook in a given repository.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-hooks_id"><code>hooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the metadata of a hook.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-repositories_id"><code>repositories_id</code></a>, <a href="#parameter-hooks_id"><code>hooks_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Hook.</td>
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
<tr id="parameter-hooks_id">
    <td><CopyableCode code="hooks_id" /></td>
    <td><code>string</code></td>
    <td> (wire: hooksId)</td>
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
<tr id="parameter-hook_id">
    <td><CopyableCode code="hook_id" /></td>
    <td><code>string</code></td>
    <td> (wire: hookId)</td>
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

Gets metadata of a hook.

```sql
SELECT
name,
createTime,
disabled,
events,
pushOption,
sensitiveQueryString,
serviceAccountAuth,
targetUri,
uid,
updateTime
FROM google.securesourcemanager.hooks
WHERE locations_id = '{{ locations_id }}' -- required
AND repositories_id = '{{ repositories_id }}' -- required
AND hooks_id = '{{ hooks_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists hooks in a given repository.

```sql
SELECT
name,
createTime,
disabled,
events,
pushOption,
sensitiveQueryString,
serviceAccountAuth,
targetUri,
uid,
updateTime
FROM google.securesourcemanager.hooks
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

Creates a new hook in a given repository.

```sql
INSERT INTO google.securesourcemanager.hooks (
data__disabled,
data__events,
data__name,
data__pushOption,
data__sensitiveQueryString,
data__serviceAccountAuth,
data__targetUri,
locations_id,
repositories_id,
projectsId,
hook_id
)
SELECT 
{{ disabled }},
'{{ events }}',
'{{ name }}',
'{{ pushOption }}',
'{{ sensitiveQueryString }}',
{{ serviceAccountAuth }},
'{{ targetUri }}',
'{{ locations_id }}',
'{{ repositories_id }}',
'{{ projectsId }}',
'{{ hook_id }}'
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
- name: hooks
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the hooks resource.
    - name: repositories_id
      value: "{{ repositories_id }}"
      description: Required parameter for the hooks resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the hooks resource.
    - name: disabled
      value: {{ disabled }}
      description: |
        Optional. Determines if the hook disabled or not. Set to true to stop sending traffic.
    - name: events
      value:
        - "{{ events }}"
      description: |
        Optional. The events that trigger hook on.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. A unique identifier for a Hook. The name should be of the format: \`projects/{project}/locations/{location_id}/repositories/{repository_id}/hooks/{hook_id}\`
    - name: pushOption
      description: |
        Optional. The trigger option for push events.
      value:
        branchFilter: "{{ branchFilter }}"
    - name: sensitiveQueryString
      value: "{{ sensitiveQueryString }}"
      description: |
        Optional. The sensitive query string to be appended to the target URI.
    - name: serviceAccountAuth
      value: {{ serviceAccountAuth }}
      description: |
        Optional. Determines if the hook uses the Repository Service Account to generate an OIDC ID Token for webhook authentication.
    - name: targetUri
      value: "{{ targetUri }}"
      description: |
        Required. The target URI to which the payloads will be delivered.
    - name: hook_id
      value: "{{ hook_id }}"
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

Updates the metadata of a hook.

```sql
UPDATE google.securesourcemanager.hooks
SET 
data__disabled = {{ disabled }},
data__events = '{{ events }}',
data__name = '{{ name }}',
data__pushOption = '{{ pushOption }}',
data__sensitiveQueryString = '{{ sensitiveQueryString }}',
data__serviceAccountAuth = {{ serviceAccountAuth }},
data__targetUri = '{{ targetUri }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND hooks_id = '{{ hooks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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

Deletes a Hook.

```sql
DELETE FROM google.securesourcemanager.hooks
WHERE locations_id = '{{ locations_id }}' --required
AND repositories_id = '{{ repositories_id }}' --required
AND hooks_id = '{{ hooks_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
