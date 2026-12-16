--- 
title: endpoint_attachments
hide_title: false
hide_table_of_contents: false
keywords:
  - endpoint_attachments
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the endpoint_attachments resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>endpoint_attachments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="endpoint_attachments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.endpoint_attachments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_endpoint_attachments_get"
    values={[
        { label: 'organizations_endpoint_attachments_get', value: 'organizations_endpoint_attachments_get' },
        { label: 'organizations_endpoint_attachments_list', value: 'organizations_endpoint_attachments_list' }
    ]}
>
<TabItem value="organizations_endpoint_attachments_get">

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
    <td>Name of the endpoint attachment. Use the following structure in your request: `organizations/&#123;org&#125;/endpointAttachments/&#123;endpoint_attachment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="connectionState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the endpoint attachment connection to the service attachment. (CONNECTION_STATE_UNSPECIFIED, UNAVAILABLE, PENDING, ACCEPTED, REJECTED, CLOSED, FROZEN, NEEDS_ATTENTION, ACCEPTED_LIMITED_CAPACITY)</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>string</code></td>
    <td>Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Required. Location of the endpoint attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAttachment" /></td>
    <td><code>string</code></td>
    <td>Format: projects/*/regions/*/serviceAttachments/*</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_endpoint_attachments_list">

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
    <td>Name of the endpoint attachment. Use the following structure in your request: `organizations/&#123;org&#125;/endpointAttachments/&#123;endpoint_attachment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="connectionState" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the endpoint attachment connection to the service attachment. (CONNECTION_STATE_UNSPECIFIED, UNAVAILABLE, PENDING, ACCEPTED, REJECTED, CLOSED, FROZEN, NEEDS_ATTENTION, ACCEPTED_LIMITED_CAPACITY)</td>
</tr>
<tr>
    <td><CopyableCode code="host" /></td>
    <td><code>string</code></td>
    <td>Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>Required. Location of the endpoint attachment.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAttachment" /></td>
    <td><code>string</code></td>
    <td>Format: projects/*/regions/*/serviceAttachments/*</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, UPDATING)</td>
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
    <td><a href="#organizations_endpoint_attachments_get"><CopyableCode code="organizations_endpoint_attachments_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-endpoint_attachments_id"><code>endpoint_attachments_id</code></a></td>
    <td></td>
    <td>Gets the endpoint attachment.</td>
</tr>
<tr>
    <td><a href="#organizations_endpoint_attachments_list"><CopyableCode code="organizations_endpoint_attachments_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the endpoint attachments in an organization.</td>
</tr>
<tr>
    <td><a href="#organizations_endpoint_attachments_create"><CopyableCode code="organizations_endpoint_attachments_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-endpoint_attachment_id"><code>endpoint_attachment_id</code></a></td>
    <td>Creates an endpoint attachment. **Note:** Not supported for Apigee hybrid.</td>
</tr>
<tr>
    <td><a href="#organizations_endpoint_attachments_delete"><CopyableCode code="organizations_endpoint_attachments_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-endpoint_attachments_id"><code>endpoint_attachments_id</code></a></td>
    <td></td>
    <td>Deletes an endpoint attachment.</td>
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
<tr id="parameter-endpoint_attachments_id">
    <td><CopyableCode code="endpoint_attachments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointAttachmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-endpoint_attachment_id">
    <td><CopyableCode code="endpoint_attachment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointAttachmentId)</td>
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
    defaultValue="organizations_endpoint_attachments_get"
    values={[
        { label: 'organizations_endpoint_attachments_get', value: 'organizations_endpoint_attachments_get' },
        { label: 'organizations_endpoint_attachments_list', value: 'organizations_endpoint_attachments_list' }
    ]}
>
<TabItem value="organizations_endpoint_attachments_get">

Gets the endpoint attachment.

```sql
SELECT
name,
connectionState,
host,
location,
serviceAttachment,
state
FROM google.apigee.endpoint_attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND endpoint_attachments_id = '{{ endpoint_attachments_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_endpoint_attachments_list">

Lists the endpoint attachments in an organization.

```sql
SELECT
name,
connectionState,
host,
location,
serviceAttachment,
state
FROM google.apigee.endpoint_attachments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_endpoint_attachments_create"
    values={[
        { label: 'organizations_endpoint_attachments_create', value: 'organizations_endpoint_attachments_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_endpoint_attachments_create">

Creates an endpoint attachment. **Note:** Not supported for Apigee hybrid.

```sql
INSERT INTO google.apigee.endpoint_attachments (
data__location,
data__name,
data__serviceAttachment,
organizations_id,
endpoint_attachment_id
)
SELECT 
'{{ location }}',
'{{ name }}',
'{{ serviceAttachment }}',
'{{ organizations_id }}',
'{{ endpoint_attachment_id }}'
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
- name: endpoint_attachments
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the endpoint_attachments resource.
    - name: location
      value: "{{ location }}"
      description: |
        Required. Location of the endpoint attachment.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the endpoint attachment. Use the following structure in your request: \`organizations/{org}/endpointAttachments/{endpoint_attachment}\`
    - name: serviceAttachment
      value: "{{ serviceAttachment }}"
      description: |
        Format: projects/*/regions/*/serviceAttachments/*
    - name: endpoint_attachment_id
      value: "{{ endpoint_attachment_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_endpoint_attachments_delete"
    values={[
        { label: 'organizations_endpoint_attachments_delete', value: 'organizations_endpoint_attachments_delete' }
    ]}
>
<TabItem value="organizations_endpoint_attachments_delete">

Deletes an endpoint attachment.

```sql
DELETE FROM google.apigee.endpoint_attachments
WHERE organizations_id = '{{ organizations_id }}' --required
AND endpoint_attachments_id = '{{ endpoint_attachments_id }}' --required
;
```
</TabItem>
</Tabs>
