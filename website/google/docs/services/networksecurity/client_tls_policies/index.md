--- 
title: client_tls_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - client_tls_policies
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the client_tls_policies resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>client_tls_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="client_tls_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.client_tls_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_client_tls_policies_get"
    values={[
        { label: 'projects_locations_client_tls_policies_get', value: 'projects_locations_client_tls_policies_get' },
        { label: 'projects_locations_client_tls_policies_list', value: 'projects_locations_client_tls_policies_list' }
    ]}
>
<TabItem value="projects_locations_client_tls_policies_get">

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
    <td>Required. Name of the ClientTlsPolicy resource. It matches the pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/clientTlsPolicies/&#123;client_tls_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="clientCertificate" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a mechanism to provision client identity (public and private keys) for peer to peer authentication. The presence of this dictates mTLS. (id: GoogleCloudNetworksecurityV1CertificateProvider)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serverValidationCa" /></td>
    <td><code>array</code></td>
    <td>Optional. Defines the mechanism to obtain the Certificate Authority certificate to validate the server certificate. If empty, client does not validate the server certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="sni" /></td>
    <td><code>string</code></td>
    <td>Optional. Server Name Indication string to present to the server during TLS handshake. E.g: "secure.example.com".</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_client_tls_policies_list">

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
    <td>Required. Name of the ClientTlsPolicy resource. It matches the pattern `projects/&#123;project&#125;/locations/&#123;location&#125;/clientTlsPolicies/&#123;client_tls_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="clientCertificate" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines a mechanism to provision client identity (public and private keys) for peer to peer authentication. The presence of this dictates mTLS. (id: GoogleCloudNetworksecurityV1CertificateProvider)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serverValidationCa" /></td>
    <td><code>array</code></td>
    <td>Optional. Defines the mechanism to obtain the Certificate Authority certificate to validate the server certificate. If empty, client does not validate the server certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="sni" /></td>
    <td><code>string</code></td>
    <td>Optional. Server Name Indication string to present to the server during TLS handshake. E.g: "secure.example.com".</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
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
    <td><a href="#projects_locations_client_tls_policies_get"><CopyableCode code="projects_locations_client_tls_policies_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-client_tls_policies_id"><code>client_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ClientTlsPolicy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_client_tls_policies_list"><CopyableCode code="projects_locations_client_tls_policies_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ClientTlsPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_client_tls_policies_create"><CopyableCode code="projects_locations_client_tls_policies_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-client_tls_policy_id"><code>client_tls_policy_id</code></a></td>
    <td>Creates a new ClientTlsPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_client_tls_policies_patch"><CopyableCode code="projects_locations_client_tls_policies_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-client_tls_policies_id"><code>client_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ClientTlsPolicy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_client_tls_policies_delete"><CopyableCode code="projects_locations_client_tls_policies_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-client_tls_policies_id"><code>client_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single ClientTlsPolicy.</td>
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
<tr id="parameter-client_tls_policies_id">
    <td><CopyableCode code="client_tls_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientTlsPoliciesId)</td>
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
<tr id="parameter-client_tls_policy_id">
    <td><CopyableCode code="client_tls_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientTlsPolicyId)</td>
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
    defaultValue="projects_locations_client_tls_policies_get"
    values={[
        { label: 'projects_locations_client_tls_policies_get', value: 'projects_locations_client_tls_policies_get' },
        { label: 'projects_locations_client_tls_policies_list', value: 'projects_locations_client_tls_policies_list' }
    ]}
>
<TabItem value="projects_locations_client_tls_policies_get">

Gets details of a single ClientTlsPolicy.

```sql
SELECT
name,
clientCertificate,
createTime,
description,
labels,
serverValidationCa,
sni,
updateTime
FROM google.networksecurity.client_tls_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND client_tls_policies_id = '{{ client_tls_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_client_tls_policies_list">

Lists ClientTlsPolicies in a given project and location.

```sql
SELECT
name,
clientCertificate,
createTime,
description,
labels,
serverValidationCa,
sni,
updateTime
FROM google.networksecurity.client_tls_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_client_tls_policies_create"
    values={[
        { label: 'projects_locations_client_tls_policies_create', value: 'projects_locations_client_tls_policies_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_client_tls_policies_create">

Creates a new ClientTlsPolicy in a given project and location.

```sql
INSERT INTO google.networksecurity.client_tls_policies (
data__clientCertificate,
data__description,
data__labels,
data__name,
data__serverValidationCa,
data__sni,
locations_id,
projectsId,
client_tls_policy_id
)
SELECT 
'{{ clientCertificate }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ serverValidationCa }}',
'{{ sni }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ client_tls_policy_id }}'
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
- name: client_tls_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the client_tls_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the client_tls_policies resource.
    - name: clientCertificate
      description: |
        Optional. Defines a mechanism to provision client identity (public and private keys) for peer to peer authentication. The presence of this dictates mTLS.
      value:
        certificateProviderInstance:
          pluginInstance: "{{ pluginInstance }}"
        grpcEndpoint:
          targetUri: "{{ targetUri }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Free-text description of the resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of label tags associated with the resource.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Name of the ClientTlsPolicy resource. It matches the pattern \`projects/{project}/locations/{location}/clientTlsPolicies/{client_tls_policy}\`
    - name: serverValidationCa
      description: |
        Optional. Defines the mechanism to obtain the Certificate Authority certificate to validate the server certificate. If empty, client does not validate the server certificate.
      value:
        - certificateProviderInstance:
            pluginInstance: "{{ pluginInstance }}"
          grpcEndpoint:
            targetUri: "{{ targetUri }}"
    - name: sni
      value: "{{ sni }}"
      description: |
        Optional. Server Name Indication string to present to the server during TLS handshake. E.g: "secure.example.com".
    - name: client_tls_policy_id
      value: "{{ client_tls_policy_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_client_tls_policies_patch"
    values={[
        { label: 'projects_locations_client_tls_policies_patch', value: 'projects_locations_client_tls_policies_patch' }
    ]}
>
<TabItem value="projects_locations_client_tls_policies_patch">

Updates the parameters of a single ClientTlsPolicy.

```sql
UPDATE google.networksecurity.client_tls_policies
SET 
data__clientCertificate = '{{ clientCertificate }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__serverValidationCa = '{{ serverValidationCa }}',
data__sni = '{{ sni }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND client_tls_policies_id = '{{ client_tls_policies_id }}' --required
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
    defaultValue="projects_locations_client_tls_policies_delete"
    values={[
        { label: 'projects_locations_client_tls_policies_delete', value: 'projects_locations_client_tls_policies_delete' }
    ]}
>
<TabItem value="projects_locations_client_tls_policies_delete">

Deletes a single ClientTlsPolicy.

```sql
DELETE FROM google.networksecurity.client_tls_policies
WHERE locations_id = '{{ locations_id }}' --required
AND client_tls_policies_id = '{{ client_tls_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
