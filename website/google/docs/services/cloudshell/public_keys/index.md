--- 
title: public_keys
hide_title: false
hide_table_of_contents: false
keywords:
  - public_keys
  - cloudshell
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the public_keys resource in the google cloudshell service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>public_keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="public_keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudshell.public_keys" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#add_public_key"><CopyableCode code="add_public_key" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Adds a public SSH key to an environment, allowing clients with the corresponding private key to connect to that environment via SSH. If a key with the same content already exists, this will error with ALREADY_EXISTS.</td>
</tr>
<tr>
    <td><a href="#remove_public_key"><CopyableCode code="remove_public_key" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-users_id"><code>users_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a></td>
    <td></td>
    <td>Removes a public SSH key from an environment. Clients will no longer be able to connect to the environment using the corresponding private key. If a key with the same content is not present, this will error with NOT_FOUND.</td>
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
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-users_id">
    <td><CopyableCode code="users_id" /></td>
    <td><code>string</code></td>
    <td> (wire: usersId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="add_public_key"
    values={[
        { label: 'add_public_key', value: 'add_public_key' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_public_key">

Adds a public SSH key to an environment, allowing clients with the corresponding private key to connect to that environment via SSH. If a key with the same content already exists, this will error with ALREADY_EXISTS.

```sql
INSERT INTO google.cloudshell.public_keys (
data__key,
users_id,
environments_id
)
SELECT 
'{{ key }}',
'{{ users_id }}',
'{{ environments_id }}'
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
- name: public_keys
  props:
    - name: users_id
      value: "{{ users_id }}"
      description: Required parameter for the public_keys resource.
    - name: environments_id
      value: "{{ environments_id }}"
      description: Required parameter for the public_keys resource.
    - name: key
      value: "{{ key }}"
      description: |
        Key that should be added to the environment. Supported formats are \`ssh-dss\` (see RFC4253), \`ssh-rsa\` (see RFC4253), \`ecdsa-sha2-nistp256\` (see RFC5656), \`ecdsa-sha2-nistp384\` (see RFC5656) and \`ecdsa-sha2-nistp521\` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove_public_key"
    values={[
        { label: 'remove_public_key', value: 'remove_public_key' }
    ]}
>
<TabItem value="remove_public_key">

Removes a public SSH key from an environment. Clients will no longer be able to connect to the environment using the corresponding private key. If a key with the same content is not present, this will error with NOT_FOUND.

```sql
DELETE FROM google.cloudshell.public_keys
WHERE users_id = '{{ users_id }}' --required
AND environments_id = '{{ environments_id }}' --required
;
```
</TabItem>
</Tabs>
