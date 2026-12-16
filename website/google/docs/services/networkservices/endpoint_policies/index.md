--- 
title: endpoint_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - endpoint_policies
  - networkservices
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the endpoint_policies resource in the google networkservices service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>endpoint_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="endpoint_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networkservices.endpoint_policies" /></td></tr>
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
    <td>Identifier. Name of the EndpointPolicy resource. It matches pattern `projects/&#123;project&#125;/locations/*/endpointPolicies/&#123;endpoint_policy&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="authorizationPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="clientTlsPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated: This field is not used and is a no-op. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.</td>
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
    <td><CopyableCode code="endpointMatcher" /></td>
    <td><code>object</code></td>
    <td>Required. A matcher that selects endpoints to which the policies should be applied. (id: EndpointMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the EndpointPolicy resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serverTlsPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficPortSelector" /></td>
    <td><code>object</code></td>
    <td>Optional. Port selector for the (matched) endpoints. If no port selector is provided, the matched config is applied to all ports. (id: TrafficPortSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of endpoint policy. This is primarily used to validate the configuration. (ENDPOINT_POLICY_TYPE_UNSPECIFIED, SIDECAR_PROXY, GRPC_SERVER)</td>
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
    <td>Identifier. Name of the EndpointPolicy resource. It matches pattern `projects/&#123;project&#125;/locations/*/endpointPolicies/&#123;endpoint_policy&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="authorizationPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="clientTlsPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. Deprecated: This field is not used and is a no-op. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.</td>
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
    <td><CopyableCode code="endpointMatcher" /></td>
    <td><code>object</code></td>
    <td>Required. A matcher that selects endpoints to which the policies should be applied. (id: EndpointMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of label tags associated with the EndpointPolicy resource.</td>
</tr>
<tr>
    <td><CopyableCode code="serverTlsPolicy" /></td>
    <td><code>string</code></td>
    <td>Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.</td>
</tr>
<tr>
    <td><CopyableCode code="trafficPortSelector" /></td>
    <td><code>object</code></td>
    <td>Optional. Port selector for the (matched) endpoints. If no port selector is provided, the matched config is applied to all ports. (id: TrafficPortSelector)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. The type of endpoint policy. This is primarily used to validate the configuration. (ENDPOINT_POLICY_TYPE_UNSPECIFIED, SIDECAR_PROXY, GRPC_SERVER)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoint_policies_id"><code>endpoint_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single EndpointPolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Lists EndpointPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-endpoint_policy_id"><code>endpoint_policy_id</code></a></td>
    <td>Creates a new EndpointPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoint_policies_id"><code>endpoint_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single EndpointPolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-endpoint_policies_id"><code>endpoint_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single EndpointPolicy.</td>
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
<tr id="parameter-endpoint_policies_id">
    <td><CopyableCode code="endpoint_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointPoliciesId)</td>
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
<tr id="parameter-endpoint_policy_id">
    <td><CopyableCode code="endpoint_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: endpointPolicyId)</td>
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

Gets details of a single EndpointPolicy.

```sql
SELECT
name,
authorizationPolicy,
clientTlsPolicy,
createTime,
description,
endpointMatcher,
labels,
serverTlsPolicy,
trafficPortSelector,
type,
updateTime
FROM google.networkservices.endpoint_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND endpoint_policies_id = '{{ endpoint_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists EndpointPolicies in a given project and location.

```sql
SELECT
name,
authorizationPolicy,
clientTlsPolicy,
createTime,
description,
endpointMatcher,
labels,
serverTlsPolicy,
trafficPortSelector,
type,
updateTime
FROM google.networkservices.endpoint_policies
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new EndpointPolicy in a given project and location.

```sql
INSERT INTO google.networkservices.endpoint_policies (
data__authorizationPolicy,
data__clientTlsPolicy,
data__description,
data__endpointMatcher,
data__labels,
data__name,
data__serverTlsPolicy,
data__trafficPortSelector,
data__type,
locations_id,
projectsId,
endpoint_policy_id
)
SELECT 
'{{ authorizationPolicy }}',
'{{ clientTlsPolicy }}',
'{{ description }}',
'{{ endpointMatcher }}',
'{{ labels }}',
'{{ name }}',
'{{ serverTlsPolicy }}',
'{{ trafficPortSelector }}',
'{{ type }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ endpoint_policy_id }}'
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
- name: endpoint_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the endpoint_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the endpoint_policies resource.
    - name: authorizationPolicy
      value: "{{ authorizationPolicy }}"
      description: |
        Optional. This field specifies the URL of AuthorizationPolicy resource that applies authorization policies to the inbound traffic at the matched endpoints. Refer to Authorization. If this field is not specified, authorization is disabled(no authz checks) for this endpoint.
    - name: clientTlsPolicy
      value: "{{ clientTlsPolicy }}"
      description: |
        Optional. Deprecated: This field is not used and is a no-op. A URL referring to a ClientTlsPolicy resource. ClientTlsPolicy can be set to specify the authentication for traffic from the proxy to the actual endpoints. More specifically, it is applied to the outgoing traffic from the proxy to the endpoint. This is typically used for sidecar model where the proxy identifies itself as endpoint to the control plane, with the connection between sidecar and endpoint requiring authentication. If this field is not set, authentication is disabled(open). Applicable only when EndpointPolicyType is SIDECAR_PROXY.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A free-text description of the resource. Max length 1024 characters.
    - name: endpointMatcher
      description: |
        Required. A matcher that selects endpoints to which the policies should be applied.
      value:
        metadataLabelMatcher:
          metadataLabelMatchCriteria: "{{ metadataLabelMatchCriteria }}"
          metadataLabels:
            - labelName: "{{ labelName }}"
              labelValue: "{{ labelValue }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of label tags associated with the EndpointPolicy resource.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the EndpointPolicy resource. It matches pattern \`projects/{project}/locations/*/endpointPolicies/{endpoint_policy}\`.
    - name: serverTlsPolicy
      value: "{{ serverTlsPolicy }}"
      description: |
        Optional. A URL referring to ServerTlsPolicy resource. ServerTlsPolicy is used to determine the authentication policy to be applied to terminate the inbound traffic at the identified backends. If this field is not set, authentication is disabled(open) for this endpoint.
    - name: trafficPortSelector
      description: |
        Optional. Port selector for the (matched) endpoints. If no port selector is provided, the matched config is applied to all ports.
      value:
        ports:
          - "{{ ports }}"
    - name: type
      value: "{{ type }}"
      description: |
        Required. The type of endpoint policy. This is primarily used to validate the configuration.
      valid_values: ['ENDPOINT_POLICY_TYPE_UNSPECIFIED', 'SIDECAR_PROXY', 'GRPC_SERVER']
    - name: endpoint_policy_id
      value: "{{ endpoint_policy_id }}"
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

Updates the parameters of a single EndpointPolicy.

```sql
UPDATE google.networkservices.endpoint_policies
SET 
data__authorizationPolicy = '{{ authorizationPolicy }}',
data__clientTlsPolicy = '{{ clientTlsPolicy }}',
data__description = '{{ description }}',
data__endpointMatcher = '{{ endpointMatcher }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__serverTlsPolicy = '{{ serverTlsPolicy }}',
data__trafficPortSelector = '{{ trafficPortSelector }}',
data__type = '{{ type }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND endpoint_policies_id = '{{ endpoint_policies_id }}' --required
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

Deletes a single EndpointPolicy.

```sql
DELETE FROM google.networkservices.endpoint_policies
WHERE locations_id = '{{ locations_id }}' --required
AND endpoint_policies_id = '{{ endpoint_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
