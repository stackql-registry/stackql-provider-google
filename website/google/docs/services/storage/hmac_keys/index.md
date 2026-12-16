--- 
title: hmac_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - hmac_keys
  - storage
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the hmac_keys resource in the google storage service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>hmac_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="hmac_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.storage.hmac_keys" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the HMAC key, including the Project ID and the Access ID.</td>
</tr>
<tr>
    <td><CopyableCode code="accessId" /></td>
    <td><code>string</code></td>
    <td>The ID of the HMAC Key.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>HTTP 1.1 Entity tag for the HMAC key.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata. (default: storage#hmacKeyMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Project ID owning the service account to which the key authenticates.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountEmail" /></td>
    <td><code>string</code></td>
    <td>The email address of the key's associated service account.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.</td>
</tr>
<tr>
    <td><CopyableCode code="timeCreated" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the HMAC key in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last modification time of the HMAC key metadata in RFC 3339 format.</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The ID of the HMAC key, including the Project ID and the Access ID.</td>
</tr>
<tr>
    <td><CopyableCode code="accessId" /></td>
    <td><code>string</code></td>
    <td>The ID of the HMAC Key.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>HTTP 1.1 Entity tag for the HMAC key.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata. (default: storage#hmacKeyMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Project ID owning the service account to which the key authenticates.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>The link to this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccountEmail" /></td>
    <td><code>string</code></td>
    <td>The email address of the key's associated service account.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.</td>
</tr>
<tr>
    <td><CopyableCode code="timeCreated" /></td>
    <td><code>string (date-time)</code></td>
    <td>The creation time of the HMAC key in RFC 3339 format.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string (date-time)</code></td>
    <td>The last modification time of the HMAC key metadata in RFC 3339 format.</td>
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
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-access_id"><code>access_id</code></a></td>
    <td><a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Retrieves an HMAC key's metadata</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-service_account_email"><code>service_account_email</code></a>, <a href="#parameter-show_deleted_keys"><code>show_deleted_keys</code></a>, <a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Retrieves a list of HMAC keys matching the criteria.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-service_account_email"><code>service_account_email</code></a></td>
    <td><a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Creates a new HMAC key for the specified service account.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-access_id"><code>access_id</code></a></td>
    <td><a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Updates the state of an HMAC key. See the [HMAC Key resource descriptor](https://cloud.google.com/storage/docs/json_api/v1/projects/hmacKeys/update#request-body) for valid states.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-access_id"><code>access_id</code></a></td>
    <td><a href="#parameter-user_project"><code>user_project</code></a></td>
    <td>Deletes an HMAC key.</td>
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
<tr id="parameter-access_id">
    <td><CopyableCode code="access_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accessId)</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr id="parameter-service_account_email">
    <td><CopyableCode code="service_account_email" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceAccountEmail)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-service_account_email">
    <td><CopyableCode code="service_account_email" /></td>
    <td><code>string</code></td>
    <td> (wire: serviceAccountEmail)</td>
</tr>
<tr id="parameter-show_deleted_keys">
    <td><CopyableCode code="show_deleted_keys" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeletedKeys)</td>
</tr>
<tr id="parameter-user_project">
    <td><CopyableCode code="user_project" /></td>
    <td><code>string</code></td>
    <td> (wire: userProject)</td>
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

Retrieves an HMAC key's metadata

```sql
SELECT
id,
accessId,
etag,
kind,
projectId,
selfLink,
serviceAccountEmail,
state,
timeCreated,
updated
FROM google.storage.hmac_keys
WHERE project_id = '{{ project_id }}' -- required
AND access_id = '{{ access_id }}' -- required
AND user_project = '{{ user_project }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of HMAC keys matching the criteria.

```sql
SELECT
id,
accessId,
etag,
kind,
projectId,
selfLink,
serviceAccountEmail,
state,
timeCreated,
updated
FROM google.storage.hmac_keys
WHERE project_id = '{{ project_id }}' -- required
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND service_account_email = '{{ service_account_email }}'
AND show_deleted_keys = '{{ show_deleted_keys }}'
AND user_project = '{{ user_project }}'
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

Creates a new HMAC key for the specified service account.

```sql
INSERT INTO google.storage.hmac_keys (
project_id,
service_account_email,
user_project
)
SELECT 
'{{ project_id }}',
'{{ service_account_email }}',
'{{ user_project }}'
RETURNING
kind,
metadata,
secret
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: hmac_keys
  props:
    - name: project_id
      value: "{{ project_id }}"
      description: Required parameter for the hmac_keys resource.
    - name: service_account_email
      value: "{{ service_account_email }}"
      description: Required parameter for the hmac_keys resource.
    - name: user_project
      value: "{{ user_project }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates the state of an HMAC key. See the [HMAC Key resource descriptor](https://cloud.google.com/storage/docs/json_api/v1/projects/hmacKeys/update#request-body) for valid states.

```sql
REPLACE google.storage.hmac_keys
SET 
data__accessId = '{{ accessId }}',
data__etag = '{{ etag }}',
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__projectId = '{{ projectId }}',
data__selfLink = '{{ selfLink }}',
data__serviceAccountEmail = '{{ serviceAccountEmail }}',
data__state = '{{ state }}',
data__timeCreated = '{{ timeCreated }}',
data__updated = '{{ updated }}'
WHERE 
project_id = '{{ project_id }}' --required
AND access_id = '{{ access_id }}' --required
AND user_project = '{{ user_project}}'
RETURNING
id,
accessId,
etag,
kind,
projectId,
selfLink,
serviceAccountEmail,
state,
timeCreated,
updated;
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

Deletes an HMAC key.

```sql
DELETE FROM google.storage.hmac_keys
WHERE project_id = '{{ project_id }}' --required
AND access_id = '{{ access_id }}' --required
AND user_project = '{{ user_project }}'
;
```
</TabItem>
</Tabs>
