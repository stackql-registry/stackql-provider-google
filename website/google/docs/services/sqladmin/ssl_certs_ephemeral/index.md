--- 
title: ssl_certs_ephemeral
hide_title: false
hide_table_of_contents: false
keywords:
  - ssl_certs_ephemeral
  - sqladmin
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the ssl_certs_ephemeral resource in the google sqladmin service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>ssl_certs_ephemeral</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="ssl_certs_ephemeral" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.sqladmin.ssl_certs_ephemeral" /></td></tr>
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
    <td><a href="#create_ephemeral"><CopyableCode code="create_ephemeral" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-instance"><code>instance</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-location"><code>location</code></a></td>
    <td>Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.</td>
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
<tr id="parameter-instance">
    <td><CopyableCode code="instance" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_ephemeral"
    values={[
        { label: 'create_ephemeral', value: 'create_ephemeral' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_ephemeral">

Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.

```sql
INSERT INTO google.sqladmin.ssl_certs_ephemeral (
data__access_token,
data__public_key,
instance,
project,
location
)
SELECT 
'{{ access_token }}',
'{{ public_key }}',
'{{ instance }}',
'{{ project }}',
'{{ location }}'
RETURNING
cert,
certSerialNumber,
commonName,
createTime,
expirationTime,
instance,
kind,
selfLink,
sha1Fingerprint
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: ssl_certs_ephemeral
  props:
    - name: instance
      value: "{{ instance }}"
      description: Required parameter for the ssl_certs_ephemeral resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the ssl_certs_ephemeral resource.
    - name: access_token
      value: "{{ access_token }}"
      description: |
        Access token to include in the signed certificate.
    - name: public_key
      value: "{{ public_key }}"
      description: |
        PEM encoded public key to include in the signed certificate.
    - name: location
      value: "{{ location }}"
`}</CodeBlock>

</TabItem>
</Tabs>
