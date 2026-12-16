--- 
title: secrets_version
hide_title: false
hide_table_of_contents: false
keywords:
  - secrets_version
  - secretmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the secrets_version resource in the google secretmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>secrets_version</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="secrets_version" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.secretmanager.secrets_version" /></td></tr>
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
    <td><a href="#projects_locations_secrets_add_version"><CopyableCode code="projects_locations_secrets_add_version" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new SecretVersion containing secret data and attaches it to an existing Secret.</td>
</tr>
<tr>
    <td><a href="#add_version"><CopyableCode code="add_version" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-secrets_id"><code>secrets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a new SecretVersion containing secret data and attaches it to an existing Secret.</td>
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
<tr id="parameter-secrets_id">
    <td><CopyableCode code="secrets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: secretsId)</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="projects_locations_secrets_add_version"
    values={[
        { label: 'projects_locations_secrets_add_version', value: 'projects_locations_secrets_add_version' },
        { label: 'add_version', value: 'add_version' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_secrets_add_version">

Creates a new SecretVersion containing secret data and attaches it to an existing Secret.

```sql
INSERT INTO google.secretmanager.secrets_version (
data__payload,
locations_id,
secrets_id,
projectsId
)
SELECT 
'{{ payload }}',
'{{ locations_id }}',
'{{ secrets_id }}',
'{{ projectsId }}'
RETURNING
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
;
```
</TabItem>
<TabItem value="add_version">

Creates a new SecretVersion containing secret data and attaches it to an existing Secret.

```sql
INSERT INTO google.secretmanager.secrets_version (
data__payload,
secrets_id,
projectsId
)
SELECT 
'{{ payload }}',
'{{ secrets_id }}',
'{{ projectsId }}'
RETURNING
name,
clientSpecifiedPayloadChecksum,
createTime,
customerManagedEncryption,
destroyTime,
etag,
replicationStatus,
scheduledDestroyTime,
state
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: secrets_version
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the secrets_version resource.
    - name: secrets_id
      value: "{{ secrets_id }}"
      description: Required parameter for the secrets_version resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the secrets_version resource.
    - name: payload
      description: |
        Required. The secret payload of the SecretVersion.
      value:
        data: "{{ data }}"
        dataCrc32c: "{{ dataCrc32c }}"
`}</CodeBlock>

</TabItem>
</Tabs>
