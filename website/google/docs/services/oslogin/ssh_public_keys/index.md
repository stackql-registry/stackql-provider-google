--- 
title: ssh_public_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - ssh_public_keys
  - oslogin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the ssh_public_keys resource in the google oslogin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>ssh_public_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="ssh_public_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.oslogin.ssh_public_keys" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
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
    <td>Output only. The canonical resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="expirationTimeUsec" /></td>
    <td><code>string (int64)</code></td>
    <td>An expiration time in microseconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="fingerprint" /></td>
    <td><code>string</code></td>
    <td>Output only. The SHA-256 fingerprint of the SSH public key.</td>
</tr>
<tr>
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>Required. Public key text in SSH format, defined by [RFC4253](https://www.ietf.org/rfc/rfc4253.txt) section 6.6.</td>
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
    <td><a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-ssh_public_keys_id"><code>ssh_public_keys_id</code></a></td>
    <td></td>
    <td>Retrieves an SSH public key.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-users_id"><code>users_id</code></a></td>
    <td></td>
    <td>Create an SSH public key</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-ssh_public_keys_id"><code>ssh_public_keys_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an SSH public key and returns the profile information. This method supports patch semantics.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-ssh_public_keys_id"><code>ssh_public_keys_id</code></a></td>
    <td></td>
    <td>Deletes an SSH public key.</td>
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
<tr id="parameter-ssh_public_keys_id">
    <td><CopyableCode code="ssh_public_keys_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sshPublicKeysId)</td>
</tr>
<tr id="parameter-users_id">
    <td><CopyableCode code="users_id" /></td>
    <td><code>string</code></td>
    <td> (wire: usersId)</td>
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
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Retrieves an SSH public key.

```sql
SELECT
name,
expirationTimeUsec,
fingerprint,
key
FROM google.oslogin.ssh_public_keys
WHERE users_id = '{{ users_id }}' -- required
AND ssh_public_keys_id = '{{ ssh_public_keys_id }}' -- required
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

Create an SSH public key

```sql
INSERT INTO google.oslogin.ssh_public_keys (
data__expirationTimeUsec,
data__key,
users_id
)
SELECT 
'{{ expirationTimeUsec }}',
'{{ key }}',
'{{ users_id }}'
RETURNING
name,
expirationTimeUsec,
fingerprint,
key
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: ssh_public_keys
  props:
    - name: users_id
      value: "{{ users_id }}"
      description: Required parameter for the ssh_public_keys resource.
    - name: expirationTimeUsec
      value: "{{ expirationTimeUsec }}"
      description: |
        An expiration time in microseconds since epoch.
    - name: key
      value: "{{ key }}"
      description: |
        Required. Public key text in SSH format, defined by [RFC4253](https://www.ietf.org/rfc/rfc4253.txt) section 6.6.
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

Updates an SSH public key and returns the profile information. This method supports patch semantics.

```sql
UPDATE google.oslogin.ssh_public_keys
SET 
data__expirationTimeUsec = '{{ expirationTimeUsec }}',
data__key = '{{ key }}'
WHERE 
users_id = '{{ users_id }}' --required
AND ssh_public_keys_id = '{{ ssh_public_keys_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
expirationTimeUsec,
fingerprint,
key;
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

Deletes an SSH public key.

```sql
DELETE FROM google.oslogin.ssh_public_keys
WHERE users_id = '{{ users_id }}' --required
AND ssh_public_keys_id = '{{ ssh_public_keys_id }}' --required
;
```
</TabItem>
</Tabs>
