--- 
title: policies
hide_title: false
hide_table_of_contents: false
keywords:
  - policies
  - dns
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dns.policies" /></td></tr>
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
    <td><code>string (uint64)</code></td>
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>User-assigned name for this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="alternativeNameServerConfig" /></td>
    <td><code>object</code></td>
    <td>Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified. (id: PolicyAlternativeNameServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.</td>
</tr>
<tr>
    <td><CopyableCode code="dns64Config" /></td>
    <td><code>object</code></td>
    <td>Configurations related to DNS64 for this policy. (id: PolicyDns64Config)</td>
</tr>
<tr>
    <td><CopyableCode code="enableInboundForwarding" /></td>
    <td><code>boolean</code></td>
    <td>Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="enableLogging" /></td>
    <td><code>boolean</code></td>
    <td>Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#policy)</td>
</tr>
<tr>
    <td><CopyableCode code="networks" /></td>
    <td><code>array</code></td>
    <td>List of network names specifying networks to which this policy is applied.</td>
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
    <td><code>string (uint64)</code></td>
    <td>Unique identifier for the resource; defined by the server (output only).</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>User-assigned name for this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="alternativeNameServerConfig" /></td>
    <td><code>object</code></td>
    <td>Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified. (id: PolicyAlternativeNameServerConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.</td>
</tr>
<tr>
    <td><CopyableCode code="dns64Config" /></td>
    <td><code>object</code></td>
    <td>Configurations related to DNS64 for this policy. (id: PolicyDns64Config)</td>
</tr>
<tr>
    <td><CopyableCode code="enableInboundForwarding" /></td>
    <td><code>boolean</code></td>
    <td>Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="enableLogging" /></td>
    <td><code>boolean</code></td>
    <td>Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td> (default: dns#policy)</td>
</tr>
<tr>
    <td><CopyableCode code="networks" /></td>
    <td><code>array</code></td>
    <td>List of network names specifying networks to which this policy is applied.</td>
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
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-policy"><code>policy</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Fetches the representation of an existing policy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Enumerates all policies associated with a project.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Creates a new policy.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-policy"><code>policy</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Applies a partial update to an existing policy.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-policy"><code>policy</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Updates an existing policy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project"><code>project</code></a>, <a href="#parameter-policy"><code>policy</code></a></td>
    <td><a href="#parameter-client_operation_id"><code>client_operation_id</code></a></td>
    <td>Deletes a previously created policy. Fails if the policy is still being referenced by a network.</td>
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
<tr id="parameter-policy">
    <td><CopyableCode code="policy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-client_operation_id">
    <td><CopyableCode code="client_operation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: clientOperationId)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: maxResults)</td>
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

Fetches the representation of an existing policy.

```sql
SELECT
id,
name,
alternativeNameServerConfig,
description,
dns64Config,
enableInboundForwarding,
enableLogging,
kind,
networks
FROM google.dns.policies
WHERE project = '{{ project }}' -- required
AND policy = '{{ policy }}' -- required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
<TabItem value="list">

Enumerates all policies associated with a project.

```sql
SELECT
id,
name,
alternativeNameServerConfig,
description,
dns64Config,
enableInboundForwarding,
enableLogging,
kind,
networks
FROM google.dns.policies
WHERE project = '{{ project }}' -- required
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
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

Creates a new policy.

```sql
INSERT INTO google.dns.policies (
data__alternativeNameServerConfig,
data__description,
data__dns64Config,
data__enableInboundForwarding,
data__enableLogging,
data__id,
data__kind,
data__name,
data__networks,
project,
client_operation_id
)
SELECT 
'{{ alternativeNameServerConfig }}',
'{{ description }}',
'{{ dns64Config }}',
{{ enableInboundForwarding }},
{{ enableLogging }},
'{{ id }}',
'{{ kind }}',
'{{ name }}',
'{{ networks }}',
'{{ project }}',
'{{ client_operation_id }}'
RETURNING
id,
name,
alternativeNameServerConfig,
description,
dns64Config,
enableInboundForwarding,
enableLogging,
kind,
networks
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: policies
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the policies resource.
    - name: alternativeNameServerConfig
      description: |
        Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.
      value:
        kind: "{{ kind }}"
        targetNameServers:
          - forwardingPath: "{{ forwardingPath }}"
            ipv4Address: "{{ ipv4Address }}"
            ipv6Address: "{{ ipv6Address }}"
            kind: "{{ kind }}"
    - name: description
      value: "{{ description }}"
      description: |
        A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.
    - name: dns64Config
      description: |
        Configurations related to DNS64 for this policy.
      value:
        kind: "{{ kind }}"
        scope:
          allQueries: {{ allQueries }}
          kind: "{{ kind }}"
    - name: enableInboundForwarding
      value: {{ enableInboundForwarding }}
      description: |
        Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.
    - name: enableLogging
      value: {{ enableLogging }}
      description: |
        Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.
    - name: id
      value: "{{ id }}"
      description: |
        Unique identifier for the resource; defined by the server (output only).
    - name: kind
      value: "{{ kind }}"
      default: dns#policy
    - name: name
      value: "{{ name }}"
      description: |
        User-assigned name for this policy.
    - name: networks
      description: |
        List of network names specifying networks to which this policy is applied.
      value:
        - kind: "{{ kind }}"
          networkUrl: "{{ networkUrl }}"
    - name: client_operation_id
      value: "{{ client_operation_id }}"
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

Applies a partial update to an existing policy.

```sql
UPDATE google.dns.policies
SET 
data__alternativeNameServerConfig = '{{ alternativeNameServerConfig }}',
data__description = '{{ description }}',
data__dns64Config = '{{ dns64Config }}',
data__enableInboundForwarding = {{ enableInboundForwarding }},
data__enableLogging = {{ enableLogging }},
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__networks = '{{ networks }}'
WHERE 
project = '{{ project }}' --required
AND policy = '{{ policy }}' --required
AND client_operation_id = '{{ client_operation_id}}'
RETURNING
policy;
```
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

Updates an existing policy.

```sql
REPLACE google.dns.policies
SET 
data__alternativeNameServerConfig = '{{ alternativeNameServerConfig }}',
data__description = '{{ description }}',
data__dns64Config = '{{ dns64Config }}',
data__enableInboundForwarding = {{ enableInboundForwarding }},
data__enableLogging = {{ enableLogging }},
data__id = '{{ id }}',
data__kind = '{{ kind }}',
data__name = '{{ name }}',
data__networks = '{{ networks }}'
WHERE 
project = '{{ project }}' --required
AND policy = '{{ policy }}' --required
AND client_operation_id = '{{ client_operation_id}}'
RETURNING
policy;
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

Deletes a previously created policy. Fails if the policy is still being referenced by a network.

```sql
DELETE FROM google.dns.policies
WHERE project = '{{ project }}' --required
AND policy = '{{ policy }}' --required
AND client_operation_id = '{{ client_operation_id }}'
;
```
</TabItem>
</Tabs>
