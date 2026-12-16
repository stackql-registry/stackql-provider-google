--- 
title: agent_gateways
hide_title: false
hide_table_of_contents: false
keywords:
  - agent_gateways
  - networkservices
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the agent_gateways resource in the google networkservices service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>agent_gateways</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="agent_gateways" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkservices.agent_gateways" /></td></tr>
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
    <td>Identifier. Name of the AgentGateway resource. It matches pattern `projects/*/locations/*/agentGateways/`.</td>
</tr>
<tr>
    <td><CopyableCode code="agentConnectivityTemplate" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the AgentConnectivityTemplate. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/agentConnectivityTemplates/&#123;template&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentGatewayCard" /></td>
    <td><code>object</code></td>
    <td>Output only. Field for populated AgentGateway card. (id: AgentGatewayAgentGatewayOutputCard)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A free-text description of the resource. Max length 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Etag of the resource. If this is provided, it must match the server's etag. If the provided etag does not match the server's etag, the request will fail with a 409 ABORTED error.</td>
</tr>
<tr>
    <td><CopyableCode code="googleManaged" /></td>
    <td><code>object</code></td>
    <td>Optional. Proxy is orchestrated and managed by GoogleCloud in a tenant project. (id: AgentGatewayGoogleManaged)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AgentGateway resource.</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Network configuration for the AgentGateway. (id: AgentGatewayNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="protocols" /></td>
    <td><code>array</code></td>
    <td>Optional. Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="registries" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of Agent registries containing the agents, MCP servers and tools governed by the Agent Gateway. Note: Currently limited to project-scoped registries Must be of format `//agentregistry.googleapis.com/projects/&#123;project&#125;/locations/&#123;location&#125;/`</td>
</tr>
<tr>
    <td><CopyableCode code="selfManaged" /></td>
    <td><code>object</code></td>
    <td>Optional. Attach to existing Application Load Balancers or Secure Web Proxies. (id: AgentGatewaySelfManaged)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was updated.</td>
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
    <td>Identifier. Name of the AgentGateway resource. It matches pattern `projects/*/locations/*/agentGateways/`.</td>
</tr>
<tr>
    <td><CopyableCode code="agentConnectivityTemplate" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the AgentConnectivityTemplate. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/agentConnectivityTemplates/&#123;template&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="agentGatewayCard" /></td>
    <td><code>object</code></td>
    <td>Output only. Field for populated AgentGateway card. (id: AgentGatewayAgentGatewayOutputCard)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A free-text description of the resource. Max length 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Etag of the resource. If this is provided, it must match the server's etag. If the provided etag does not match the server's etag, the request will fail with a 409 ABORTED error.</td>
</tr>
<tr>
    <td><CopyableCode code="googleManaged" /></td>
    <td><code>object</code></td>
    <td>Optional. Proxy is orchestrated and managed by GoogleCloud in a tenant project. (id: AgentGatewayGoogleManaged)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the AgentGateway resource.</td>
</tr>
<tr>
    <td><CopyableCode code="networkConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Network configuration for the AgentGateway. (id: AgentGatewayNetworkConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="protocols" /></td>
    <td><code>array</code></td>
    <td>Optional. Deprecated.</td>
</tr>
<tr>
    <td><CopyableCode code="registries" /></td>
    <td><code>array</code></td>
    <td>Optional. A list of Agent registries containing the agents, MCP servers and tools governed by the Agent Gateway. Note: Currently limited to project-scoped registries Must be of format `//agentregistry.googleapis.com/projects/&#123;project&#125;/locations/&#123;location&#125;/`</td>
</tr>
<tr>
    <td><CopyableCode code="selfManaged" /></td>
    <td><code>object</code></td>
    <td>Optional. Attach to existing Application Load Balancers or Secure Web Proxies. (id: AgentGatewaySelfManaged)</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agent_gateways_id"><code>agent_gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single AgentGateway.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists AgentGateways in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-agent_gateway_id"><code>agent_gateway_id</code></a></td>
    <td>Creates a new AgentGateway in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agent_gateways_id"><code>agent_gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single AgentGateway.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agent_gateways_id"><code>agent_gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a single AgentGateway.</td>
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
<tr id="parameter-agent_gateways_id">
    <td><CopyableCode code="agent_gateways_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentGatewaysId)</td>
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
<tr id="parameter-agent_gateway_id">
    <td><CopyableCode code="agent_gateway_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentGatewayId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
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
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single AgentGateway.

```sql
SELECT
name,
agentConnectivityTemplate,
agentGatewayCard,
createTime,
description,
etag,
googleManaged,
labels,
networkConfig,
protocols,
registries,
selfManaged,
updateTime
FROM google.networkservices.agent_gateways
WHERE locations_id = '{{ locations_id }}' -- required
AND agent_gateways_id = '{{ agent_gateways_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AgentGateways in a given project and location.

```sql
SELECT
name,
agentConnectivityTemplate,
agentGatewayCard,
createTime,
description,
etag,
googleManaged,
labels,
networkConfig,
protocols,
registries,
selfManaged,
updateTime
FROM google.networkservices.agent_gateways
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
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

Creates a new AgentGateway in a given project and location.

```sql
INSERT INTO google.networkservices.agent_gateways (
data__agentConnectivityTemplate,
data__description,
data__etag,
data__googleManaged,
data__labels,
data__name,
data__networkConfig,
data__protocols,
data__registries,
data__selfManaged,
locations_id,
projectsId,
agent_gateway_id
)
SELECT 
'{{ agentConnectivityTemplate }}',
'{{ description }}',
'{{ etag }}',
'{{ googleManaged }}',
'{{ labels }}',
'{{ name }}',
'{{ networkConfig }}',
'{{ protocols }}',
'{{ registries }}',
'{{ selfManaged }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ agent_gateway_id }}'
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
- name: agent_gateways
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the agent_gateways resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the agent_gateways resource.
    - name: agentConnectivityTemplate
      value: "{{ agentConnectivityTemplate }}"
      description: |
        Optional. The resource name of the AgentConnectivityTemplate. Format: projects/{project}/locations/{location}/agentConnectivityTemplates/{template}
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A free-text description of the resource. Max length 1024 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Etag of the resource. If this is provided, it must match the server's etag. If the provided etag does not match the server's etag, the request will fail with a 409 ABORTED error.
    - name: googleManaged
      description: |
        Optional. Proxy is orchestrated and managed by GoogleCloud in a tenant project.
      value:
        governedAccessPath: "{{ governedAccessPath }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of label tags associated with the AgentGateway resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the AgentGateway resource. It matches pattern \`projects/*/locations/*/agentGateways/\`.
    - name: networkConfig
      description: |
        Optional. Network configuration for the AgentGateway.
      value:
        dnsPeeringConfig:
          domains:
            - "{{ domains }}"
          targetNetwork: "{{ targetNetwork }}"
          targetProject: "{{ targetProject }}"
        egress:
          networkAttachment: "{{ networkAttachment }}"
    - name: protocols
      value:
        - "{{ protocols }}"
      description: |
        Optional. Deprecated.
    - name: registries
      value:
        - "{{ registries }}"
      description: |
        Optional. A list of Agent registries containing the agents, MCP servers and tools governed by the Agent Gateway. Note: Currently limited to project-scoped registries Must be of format \`//agentregistry.googleapis.com/projects/{project}/locations/{location}/\`
    - name: selfManaged
      description: |
        Optional. Attach to existing Application Load Balancers or Secure Web Proxies.
      value:
        resourceUri: "{{ resourceUri }}"
        resourceUris:
          - "{{ resourceUris }}"
    - name: agent_gateway_id
      value: "{{ agent_gateway_id }}"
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

Updates the parameters of a single AgentGateway.

```sql
UPDATE google.networkservices.agent_gateways
SET 
data__agentConnectivityTemplate = '{{ agentConnectivityTemplate }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__googleManaged = '{{ googleManaged }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__networkConfig = '{{ networkConfig }}',
data__protocols = '{{ protocols }}',
data__registries = '{{ registries }}',
data__selfManaged = '{{ selfManaged }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agent_gateways_id = '{{ agent_gateways_id }}' --required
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
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single AgentGateway.

```sql
DELETE FROM google.networkservices.agent_gateways
WHERE locations_id = '{{ locations_id }}' --required
AND agent_gateways_id = '{{ agent_gateways_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
