--- 
title: sac_attachments
hide_title: false
hide_table_of_contents: false
keywords:
  - sac_attachments
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sac_attachments resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sac_attachments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sac_attachments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.sac_attachments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_sac_attachments_get"
    values={[
        { label: 'projects_locations_sac_attachments_get', value: 'projects_locations_sac_attachments_get' },
        { label: 'projects_locations_sac_attachments_list', value: 'projects_locations_sac_attachments_list' }
    ]}
>
<TabItem value="projects_locations_sac_attachments_get">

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
    <td>Identifier. Resource name, in the form `projects/&#123;project&#125;/locations/&#123;location&#125;/sacAttachments/&#123;sac_attachment&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the attachment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional list of labels applied to the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="nccGateway" /></td>
    <td><code>string</code></td>
    <td>Required. NCC Gateway associated with the attachment. This can be input as an ID or a full resource name. The output always has the form `projects/&#123;project_number&#125;/locations/&#123;location&#125;/spokes/&#123;ncc_gateway&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="sacRealm" /></td>
    <td><code>string</code></td>
    <td>Required. SAC Realm which owns the attachment. This can be input as an ID or a full resource name. The output always has the form `projects/&#123;project_number&#125;/locations/&#123;location&#125;/sacRealms/&#123;sac_realm&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the attachment. (STATE_UNSPECIFIED, PENDING_PARTNER_ATTACHMENT, PARTNER_ATTACHED, PARTNER_DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the attachment was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_sac_attachments_list">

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
    <td>Identifier. Resource name, in the form `projects/&#123;project&#125;/locations/&#123;location&#125;/sacAttachments/&#123;sac_attachment&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the attachment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Optional list of labels applied to the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="nccGateway" /></td>
    <td><code>string</code></td>
    <td>Required. NCC Gateway associated with the attachment. This can be input as an ID or a full resource name. The output always has the form `projects/&#123;project_number&#125;/locations/&#123;location&#125;/spokes/&#123;ncc_gateway&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="sacRealm" /></td>
    <td><code>string</code></td>
    <td>Required. SAC Realm which owns the attachment. This can be input as an ID or a full resource name. The output always has the form `projects/&#123;project_number&#125;/locations/&#123;location&#125;/sacRealms/&#123;sac_realm&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the attachment. (STATE_UNSPECIFIED, PENDING_PARTNER_ATTACHMENT, PARTNER_ATTACHED, PARTNER_DETACHED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the attachment was last updated.</td>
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
    <td><a href="#projects_locations_sac_attachments_get"><CopyableCode code="projects_locations_sac_attachments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sac_attachments_id"><code>sac_attachments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns the specified attachment.</td>
</tr>
<tr>
    <td><a href="#projects_locations_sac_attachments_list"><CopyableCode code="projects_locations_sac_attachments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SACAttachments in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_sac_attachments_create"><CopyableCode code="projects_locations_sac_attachments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-sac_attachment_id"><code>sac_attachment_id</code></a></td>
    <td>Creates a new SACAttachment in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_sac_attachments_delete"><CopyableCode code="projects_locations_sac_attachments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-sac_attachments_id"><code>sac_attachments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified attachment.</td>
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
<tr id="parameter-sac_attachments_id">
    <td><CopyableCode code="sac_attachments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sacAttachmentsId)</td>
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
<tr id="parameter-sac_attachment_id">
    <td><CopyableCode code="sac_attachment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sacAttachmentId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_sac_attachments_get"
    values={[
        { label: 'projects_locations_sac_attachments_get', value: 'projects_locations_sac_attachments_get' },
        { label: 'projects_locations_sac_attachments_list', value: 'projects_locations_sac_attachments_list' }
    ]}
>
<TabItem value="projects_locations_sac_attachments_get">

Returns the specified attachment.

```sql
SELECT
name,
createTime,
labels,
nccGateway,
sacRealm,
state,
updateTime
FROM google.networksecurity.sac_attachments
WHERE locations_id = '{{ locations_id }}' -- required
AND sac_attachments_id = '{{ sac_attachments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_sac_attachments_list">

Lists SACAttachments in a given project and location.

```sql
SELECT
name,
createTime,
labels,
nccGateway,
sacRealm,
state,
updateTime
FROM google.networksecurity.sac_attachments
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
    defaultValue="projects_locations_sac_attachments_create"
    values={[
        { label: 'projects_locations_sac_attachments_create', value: 'projects_locations_sac_attachments_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_sac_attachments_create">

Creates a new SACAttachment in a given project and location.

```sql
INSERT INTO google.networksecurity.sac_attachments (
data__labels,
data__name,
data__nccGateway,
data__sacRealm,
locations_id,
projectsId,
request_id,
sac_attachment_id
)
SELECT 
'{{ labels }}',
'{{ name }}',
'{{ nccGateway }}',
'{{ sacRealm }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ request_id }}',
'{{ sac_attachment_id }}'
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
- name: sac_attachments
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the sac_attachments resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the sac_attachments resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Optional list of labels applied to the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name, in the form \`projects/{project}/locations/{location}/sacAttachments/{sac_attachment}\`.
    - name: nccGateway
      value: "{{ nccGateway }}"
      description: |
        Required. NCC Gateway associated with the attachment. This can be input as an ID or a full resource name. The output always has the form \`projects/{project_number}/locations/{location}/spokes/{ncc_gateway}\`.
    - name: sacRealm
      value: "{{ sacRealm }}"
      description: |
        Required. SAC Realm which owns the attachment. This can be input as an ID or a full resource name. The output always has the form \`projects/{project_number}/locations/{location}/sacRealms/{sac_realm}\`.
    - name: request_id
      value: "{{ request_id }}"
    - name: sac_attachment_id
      value: "{{ sac_attachment_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_sac_attachments_delete"
    values={[
        { label: 'projects_locations_sac_attachments_delete', value: 'projects_locations_sac_attachments_delete' }
    ]}
>
<TabItem value="projects_locations_sac_attachments_delete">

Deletes the specified attachment.

```sql
DELETE FROM google.networksecurity.sac_attachments
WHERE locations_id = '{{ locations_id }}' --required
AND sac_attachments_id = '{{ sac_attachments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
