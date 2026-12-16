--- 
title: server_tls_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - server_tls_policies
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the server_tls_policies resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>server_tls_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="server_tls_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.server_tls_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_server_tls_policies_get"
    values={[
        { label: 'projects_locations_server_tls_policies_get', value: 'projects_locations_server_tls_policies_get' },
        { label: 'projects_locations_server_tls_policies_list', value: 'projects_locations_server_tls_policies_list' }
    ]}
>
<TabItem value="projects_locations_server_tls_policies_get">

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
    <td>Required. Name of the ServerTlsPolicy resource. It matches the pattern `projects/*/locations/&#123;location&#125;/serverTlsPolicies/&#123;server_tls_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allowOpen" /></td>
    <td><code>boolean</code></td>
    <td>This field applies only for Traffic Director policies. It is must be set to false for Application Load Balancer policies. Determines if server allows plaintext connections. If set to true, server allows plain text connections. By default, it is set to false. This setting is not exclusive of other encryption modes. For example, if `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. See documentation of other encryption modes to confirm compatibility. Consider using it if you wish to upgrade in place your deployment to TLS while having mixed TLS and non-TLS traffic reaching port :80.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Set of label tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="mtlsPolicy" /></td>
    <td><code>object</code></td>
    <td>This field is required if the policy is used with Application Load Balancers. This field can be empty for Traffic Director. Defines a mechanism to provision peer validation certificates for peer to peer authentication (Mutual TLS - mTLS). If not specified, client certificate will not be requested. The connection is treated as TLS and not mTLS. If `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. (id: MTLSPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="serverCertificate" /></td>
    <td><code>object</code></td>
    <td>Optional if policy is to be used with Traffic Director. For Application Load Balancers must be empty. Defines a mechanism to provision server identity (public and private keys). Cannot be combined with `allow_open` as a permissive mode that allows both plain text and TLS is not supported. (id: GoogleCloudNetworksecurityV1CertificateProvider)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_server_tls_policies_list">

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
    <td>Required. Name of the ServerTlsPolicy resource. It matches the pattern `projects/*/locations/&#123;location&#125;/serverTlsPolicies/&#123;server_tls_policy&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="allowOpen" /></td>
    <td><code>boolean</code></td>
    <td>This field applies only for Traffic Director policies. It is must be set to false for Application Load Balancer policies. Determines if server allows plaintext connections. If set to true, server allows plain text connections. By default, it is set to false. This setting is not exclusive of other encryption modes. For example, if `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. See documentation of other encryption modes to confirm compatibility. Consider using it if you wish to upgrade in place your deployment to TLS while having mixed TLS and non-TLS traffic reaching port :80.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Free-text description of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Set of label tags associated with the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="mtlsPolicy" /></td>
    <td><code>object</code></td>
    <td>This field is required if the policy is used with Application Load Balancers. This field can be empty for Traffic Director. Defines a mechanism to provision peer validation certificates for peer to peer authentication (Mutual TLS - mTLS). If not specified, client certificate will not be requested. The connection is treated as TLS and not mTLS. If `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. (id: MTLSPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="serverCertificate" /></td>
    <td><code>object</code></td>
    <td>Optional if policy is to be used with Traffic Director. For Application Load Balancers must be empty. Defines a mechanism to provision server identity (public and private keys). Cannot be combined with `allow_open` as a permissive mode that allows both plain text and TLS is not supported. (id: GoogleCloudNetworksecurityV1CertificateProvider)</td>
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
    <td><a href="#projects_locations_server_tls_policies_get"><CopyableCode code="projects_locations_server_tls_policies_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-server_tls_policies_id"><code>server_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ServerTlsPolicy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_server_tls_policies_list"><CopyableCode code="projects_locations_server_tls_policies_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists ServerTlsPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_server_tls_policies_create"><CopyableCode code="projects_locations_server_tls_policies_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-server_tls_policy_id"><code>server_tls_policy_id</code></a></td>
    <td>Creates a new ServerTlsPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_server_tls_policies_patch"><CopyableCode code="projects_locations_server_tls_policies_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-server_tls_policies_id"><code>server_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ServerTlsPolicy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_server_tls_policies_delete"><CopyableCode code="projects_locations_server_tls_policies_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-server_tls_policies_id"><code>server_tls_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single ServerTlsPolicy.</td>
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
<tr id="parameter-server_tls_policies_id">
    <td><CopyableCode code="server_tls_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serverTlsPoliciesId)</td>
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
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
<tr id="parameter-server_tls_policy_id">
    <td><CopyableCode code="server_tls_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: serverTlsPolicyId)</td>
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
    defaultValue="projects_locations_server_tls_policies_get"
    values={[
        { label: 'projects_locations_server_tls_policies_get', value: 'projects_locations_server_tls_policies_get' },
        { label: 'projects_locations_server_tls_policies_list', value: 'projects_locations_server_tls_policies_list' }
    ]}
>
<TabItem value="projects_locations_server_tls_policies_get">

Gets details of a single ServerTlsPolicy.

```sql
SELECT
name,
allowOpen,
createTime,
description,
labels,
mtlsPolicy,
serverCertificate,
updateTime
FROM google.networksecurity.server_tls_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND server_tls_policies_id = '{{ server_tls_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_server_tls_policies_list">

Lists ServerTlsPolicies in a given project and location.

```sql
SELECT
name,
allowOpen,
createTime,
description,
labels,
mtlsPolicy,
serverCertificate,
updateTime
FROM google.networksecurity.server_tls_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_server_tls_policies_create"
    values={[
        { label: 'projects_locations_server_tls_policies_create', value: 'projects_locations_server_tls_policies_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_server_tls_policies_create">

Creates a new ServerTlsPolicy in a given project and location.

```sql
INSERT INTO google.networksecurity.server_tls_policies (
data__allowOpen,
data__description,
data__labels,
data__mtlsPolicy,
data__name,
data__serverCertificate,
locations_id,
projectsId,
server_tls_policy_id
)
SELECT 
{{ allowOpen }},
'{{ description }}',
'{{ labels }}',
'{{ mtlsPolicy }}',
'{{ name }}',
'{{ serverCertificate }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ server_tls_policy_id }}'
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
- name: server_tls_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the server_tls_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the server_tls_policies resource.
    - name: allowOpen
      value: {{ allowOpen }}
      description: |
        This field applies only for Traffic Director policies. It is must be set to false for Application Load Balancer policies. Determines if server allows plaintext connections. If set to true, server allows plain text connections. By default, it is set to false. This setting is not exclusive of other encryption modes. For example, if \`allow_open\` and \`mtls_policy\` are set, server allows both plain text and mTLS connections. See documentation of other encryption modes to confirm compatibility. Consider using it if you wish to upgrade in place your deployment to TLS while having mixed TLS and non-TLS traffic reaching port :80.
    - name: description
      value: "{{ description }}"
      description: |
        Free-text description of the resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Set of label tags associated with the resource.
    - name: mtlsPolicy
      description: |
        This field is required if the policy is used with Application Load Balancers. This field can be empty for Traffic Director. Defines a mechanism to provision peer validation certificates for peer to peer authentication (Mutual TLS - mTLS). If not specified, client certificate will not be requested. The connection is treated as TLS and not mTLS. If \`allow_open\` and \`mtls_policy\` are set, server allows both plain text and mTLS connections.
      value:
        clientValidationCa:
          - certificateProviderInstance:
              pluginInstance: "{{ pluginInstance }}"
            grpcEndpoint:
              targetUri: "{{ targetUri }}"
        clientValidationMode: "{{ clientValidationMode }}"
        clientValidationRelaxations:
          - "{{ clientValidationRelaxations }}"
        clientValidationTrustConfig: "{{ clientValidationTrustConfig }}"
    - name: name
      value: "{{ name }}"
      description: |
        Required. Name of the ServerTlsPolicy resource. It matches the pattern \`projects/*/locations/{location}/serverTlsPolicies/{server_tls_policy}\`
    - name: serverCertificate
      description: |
        Optional if policy is to be used with Traffic Director. For Application Load Balancers must be empty. Defines a mechanism to provision server identity (public and private keys). Cannot be combined with \`allow_open\` as a permissive mode that allows both plain text and TLS is not supported.
      value:
        certificateProviderInstance:
          pluginInstance: "{{ pluginInstance }}"
        grpcEndpoint:
          targetUri: "{{ targetUri }}"
    - name: server_tls_policy_id
      value: "{{ server_tls_policy_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_server_tls_policies_patch"
    values={[
        { label: 'projects_locations_server_tls_policies_patch', value: 'projects_locations_server_tls_policies_patch' }
    ]}
>
<TabItem value="projects_locations_server_tls_policies_patch">

Updates the parameters of a single ServerTlsPolicy.

```sql
UPDATE google.networksecurity.server_tls_policies
SET 
data__allowOpen = {{ allowOpen }},
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__mtlsPolicy = '{{ mtlsPolicy }}',
data__name = '{{ name }}',
data__serverCertificate = '{{ serverCertificate }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND server_tls_policies_id = '{{ server_tls_policies_id }}' --required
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
    defaultValue="projects_locations_server_tls_policies_delete"
    values={[
        { label: 'projects_locations_server_tls_policies_delete', value: 'projects_locations_server_tls_policies_delete' }
    ]}
>
<TabItem value="projects_locations_server_tls_policies_delete">

Deletes a single ServerTlsPolicy.

```sql
DELETE FROM google.networksecurity.server_tls_policies
WHERE locations_id = '{{ locations_id }}' --required
AND server_tls_policies_id = '{{ server_tls_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
