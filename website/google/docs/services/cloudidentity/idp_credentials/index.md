--- 
title: idp_credentials
hide_title: false
hide_table_of_contents: false
keywords:
  - idp_credentials
  - cloudidentity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the idp_credentials resource in the google cloudidentity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>idp_credentials</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="idp_credentials" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudidentity.idp_credentials" /></td></tr>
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
    <td>Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.</td>
</tr>
<tr>
    <td><CopyableCode code="dsaKeyInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of a DSA public key. (id: DsaPublicKeyInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="rsaKeyInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of a RSA public key. (id: RsaPublicKeyInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the `IdpCredential` was last updated.</td>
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
    <td>Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the credential.</td>
</tr>
<tr>
    <td><CopyableCode code="dsaKeyInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of a DSA public key. (id: DsaPublicKeyInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="rsaKeyInfo" /></td>
    <td><code>object</code></td>
    <td>Output only. Information of a RSA public key. (id: RsaPublicKeyInfo)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time when the `IdpCredential` was last updated.</td>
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
    <td><a href="#parameter-inbound_saml_sso_profiles_id"><code>inbound_saml_sso_profiles_id</code></a>, <a href="#parameter-idp_credentials_id"><code>idp_credentials_id</code></a></td>
    <td></td>
    <td>Gets an IdpCredential.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-inbound_saml_sso_profiles_id"><code>inbound_saml_sso_profiles_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Returns a list of IdpCredentials in an InboundSamlSsoProfile.</td>
</tr>
<tr>
    <td><a href="#add"><CopyableCode code="add" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-inbound_saml_sso_profiles_id"><code>inbound_saml_sso_profiles_id</code></a></td>
    <td></td>
    <td>Adds an IdpCredential. Up to 2 credentials are allowed. When the target customer has enabled [Multi-party approval for sensitive actions](https://support.google.com/a/answer/13790448), the `Operation` in the response will have `"done": false`, it will not have a response, and the metadata will have `"state": "awaiting-multi-party-approval"`.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-inbound_saml_sso_profiles_id"><code>inbound_saml_sso_profiles_id</code></a>, <a href="#parameter-idp_credentials_id"><code>idp_credentials_id</code></a></td>
    <td></td>
    <td>Deletes an IdpCredential.</td>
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
<tr id="parameter-idp_credentials_id">
    <td><CopyableCode code="idp_credentials_id" /></td>
    <td><code>string</code></td>
    <td> (wire: idpCredentialsId)</td>
</tr>
<tr id="parameter-inbound_saml_sso_profiles_id">
    <td><CopyableCode code="inbound_saml_sso_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: inboundSamlSsoProfilesId)</td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets an IdpCredential.

```sql
SELECT
name,
dsaKeyInfo,
rsaKeyInfo,
updateTime
FROM google.cloudidentity.idp_credentials
WHERE inbound_saml_sso_profiles_id = '{{ inbound_saml_sso_profiles_id }}' -- required
AND idp_credentials_id = '{{ idp_credentials_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Returns a list of IdpCredentials in an InboundSamlSsoProfile.

```sql
SELECT
name,
dsaKeyInfo,
rsaKeyInfo,
updateTime
FROM google.cloudidentity.idp_credentials
WHERE inbound_saml_sso_profiles_id = '{{ inbound_saml_sso_profiles_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add"
    values={[
        { label: 'add', value: 'add' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add">

Adds an IdpCredential. Up to 2 credentials are allowed. When the target customer has enabled [Multi-party approval for sensitive actions](https://support.google.com/a/answer/13790448), the `Operation` in the response will have `"done": false`, it will not have a response, and the metadata will have `"state": "awaiting-multi-party-approval"`.

```sql
INSERT INTO google.cloudidentity.idp_credentials (
data__pemData,
inbound_saml_sso_profiles_id
)
SELECT 
'{{ pemData }}',
'{{ inbound_saml_sso_profiles_id }}'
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
- name: idp_credentials
  props:
    - name: inbound_saml_sso_profiles_id
      value: "{{ inbound_saml_sso_profiles_id }}"
      description: Required parameter for the idp_credentials resource.
    - name: pemData
      value: "{{ pemData }}"
      description: |
        PEM encoded x509 certificate containing the public key for verifying IdP signatures.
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

Deletes an IdpCredential.

```sql
DELETE FROM google.cloudidentity.idp_credentials
WHERE inbound_saml_sso_profiles_id = '{{ inbound_saml_sso_profiles_id }}' --required
AND idp_credentials_id = '{{ idp_credentials_id }}' --required
;
```
</TabItem>
</Tabs>
