--- 
title: applications
hide_title: false
hide_table_of_contents: false
keywords:
  - applications
  - beyondcorp
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the applications resource in the google beyondcorp service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>applications</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="applications" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.beyondcorp.applications" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_security_gateways_applications_get"
    values={[
        { label: 'projects_locations_security_gateways_applications_get', value: 'projects_locations_security_gateways_applications_get' },
        { label: 'projects_locations_security_gateways_applications_list', value: 'projects_locations_security_gateways_applications_list' }
    ]}
>
<TabItem value="projects_locations_security_gateways_applications_get">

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
    <td>Identifier. Name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. An arbitrary user-provided name for the application resource. Cannot exceed 64 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointMatchers" /></td>
    <td><code>array</code></td>
    <td>Optional. An array of conditions to match the application's network endpoint. Each element in the array is an EndpointMatcher object, which defines a specific combination of a hostname pattern and one or more ports. The application is considered matched if at least one of the EndpointMatcher conditions in this array is met (the conditions are combined using OR logic). Each EndpointMatcher must contain a hostname pattern, such as "example.com", and one or more port numbers specified as a string, such as "443". Hostname and port number examples: "*.example.com", "443" "example.com" and "22" "example.com" and "22,33"</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of the external application. (SCHEMA_UNSPECIFIED, PROXY_GATEWAY, API_GATEWAY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the resource was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="upstreams" /></td>
    <td><code>array</code></td>
    <td>Optional. Which upstream resources to forward traffic to.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_security_gateways_applications_list">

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
    <td>Identifier. Name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. An arbitrary user-provided name for the application resource. Cannot exceed 64 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="endpointMatchers" /></td>
    <td><code>array</code></td>
    <td>Optional. An array of conditions to match the application's network endpoint. Each element in the array is an EndpointMatcher object, which defines a specific combination of a hostname pattern and one or more ports. The application is considered matched if at least one of the EndpointMatcher conditions in this array is met (the conditions are combined using OR logic). Each EndpointMatcher must contain a hostname pattern, such as "example.com", and one or more port numbers specified as a string, such as "443". Hostname and port number examples: "*.example.com", "443" "example.com" and "22" "example.com" and "22,33"</td>
</tr>
<tr>
    <td><CopyableCode code="schema" /></td>
    <td><code>string</code></td>
    <td>Optional. Type of the external application. (SCHEMA_UNSPECIFIED, PROXY_GATEWAY, API_GATEWAY)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the resource was last modified.</td>
</tr>
<tr>
    <td><CopyableCode code="upstreams" /></td>
    <td><code>array</code></td>
    <td>Optional. Which upstream resources to forward traffic to.</td>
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
    <td><a href="#projects_locations_security_gateways_applications_get"><CopyableCode code="projects_locations_security_gateways_applications_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_gateways_id"><code>security_gateways_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Application.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_gateways_applications_list"><CopyableCode code="projects_locations_security_gateways_applications_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_gateways_id"><code>security_gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Applications in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_gateways_applications_create"><CopyableCode code="projects_locations_security_gateways_applications_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_gateways_id"><code>security_gateways_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-application_id"><code>application_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new Application in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_gateways_applications_patch"><CopyableCode code="projects_locations_security_gateways_applications_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_gateways_id"><code>security_gateways_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single Application.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_gateways_applications_delete"><CopyableCode code="projects_locations_security_gateways_applications_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_gateways_id"><code>security_gateways_id</code></a>, <a href="#parameter-applications_id"><code>applications_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single application.</td>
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
<tr id="parameter-applications_id">
    <td><CopyableCode code="applications_id" /></td>
    <td><code>string</code></td>
    <td> (wire: applicationsId)</td>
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
<tr id="parameter-security_gateways_id">
    <td><CopyableCode code="security_gateways_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityGatewaysId)</td>
</tr>
<tr id="parameter-application_id">
    <td><CopyableCode code="application_id" /></td>
    <td><code>string</code></td>
    <td> (wire: applicationId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_security_gateways_applications_get"
    values={[
        { label: 'projects_locations_security_gateways_applications_get', value: 'projects_locations_security_gateways_applications_get' },
        { label: 'projects_locations_security_gateways_applications_list', value: 'projects_locations_security_gateways_applications_list' }
    ]}
>
<TabItem value="projects_locations_security_gateways_applications_get">

Gets details of a single Application.

```sql
SELECT
name,
createTime,
displayName,
endpointMatchers,
schema,
updateTime,
upstreams
FROM google.beyondcorp.applications
WHERE locations_id = '{{ locations_id }}' -- required
AND security_gateways_id = '{{ security_gateways_id }}' -- required
AND applications_id = '{{ applications_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_security_gateways_applications_list">

Lists Applications in a given project and location.

```sql
SELECT
name,
createTime,
displayName,
endpointMatchers,
schema,
updateTime,
upstreams
FROM google.beyondcorp.applications
WHERE locations_id = '{{ locations_id }}' -- required
AND security_gateways_id = '{{ security_gateways_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_security_gateways_applications_create"
    values={[
        { label: 'projects_locations_security_gateways_applications_create', value: 'projects_locations_security_gateways_applications_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_security_gateways_applications_create">

Creates a new Application in a given project and location.

```sql
INSERT INTO google.beyondcorp.applications (
data__displayName,
data__endpointMatchers,
data__name,
data__schema,
data__upstreams,
locations_id,
security_gateways_id,
projectsId,
application_id,
request_id
)
SELECT 
'{{ displayName }}',
'{{ endpointMatchers }}',
'{{ name }}',
'{{ schema }}',
'{{ upstreams }}',
'{{ locations_id }}',
'{{ security_gateways_id }}',
'{{ projectsId }}',
'{{ application_id }}',
'{{ request_id }}'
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
- name: applications
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the applications resource.
    - name: security_gateways_id
      value: "{{ security_gateways_id }}"
      description: Required parameter for the applications resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the applications resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. An arbitrary user-provided name for the application resource. Cannot exceed 64 characters.
    - name: endpointMatchers
      description: |
        Optional. An array of conditions to match the application's network endpoint. Each element in the array is an EndpointMatcher object, which defines a specific combination of a hostname pattern and one or more ports. The application is considered matched if at least one of the EndpointMatcher conditions in this array is met (the conditions are combined using OR logic). Each EndpointMatcher must contain a hostname pattern, such as "example.com", and one or more port numbers specified as a string, such as "443". Hostname and port number examples: "*.example.com", "443" "example.com" and "22" "example.com" and "22,33"
      value:
        - hostname: "{{ hostname }}"
          ports: "{{ ports }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the resource.
    - name: schema
      value: "{{ schema }}"
      description: |
        Optional. Type of the external application.
      valid_values: ['SCHEMA_UNSPECIFIED', 'PROXY_GATEWAY', 'API_GATEWAY']
    - name: upstreams
      description: |
        Optional. Which upstream resources to forward traffic to.
      value:
        - egressPolicy:
            regions:
              - "{{ regions }}"
          external:
            endpoints:
              - hostname: "{{ hostname }}"
                port: {{ port }}
          network:
            name: "{{ name }}"
          proxyProtocol:
            allowedClientHeaders:
              - "{{ allowedClientHeaders }}"
            clientIp: {{ clientIp }}
            contextualHeaders:
              deviceInfo:
                outputType: "{{ outputType }}"
              dispatchInfo:
                outputType: "{{ outputType }}"
              groupInfo:
                outputType: "{{ outputType }}"
              outputType: "{{ outputType }}"
              userInfo:
                outputType: "{{ outputType }}"
            gatewayIdentity: "{{ gatewayIdentity }}"
            metadataHeaders: "{{ metadataHeaders }}"
    - name: application_id
      value: "{{ application_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_security_gateways_applications_patch"
    values={[
        { label: 'projects_locations_security_gateways_applications_patch', value: 'projects_locations_security_gateways_applications_patch' }
    ]}
>
<TabItem value="projects_locations_security_gateways_applications_patch">

Updates the parameters of a single Application.

```sql
UPDATE google.beyondcorp.applications
SET 
data__displayName = '{{ displayName }}',
data__endpointMatchers = '{{ endpointMatchers }}',
data__name = '{{ name }}',
data__schema = '{{ schema }}',
data__upstreams = '{{ upstreams }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND security_gateways_id = '{{ security_gateways_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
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
    defaultValue="projects_locations_security_gateways_applications_delete"
    values={[
        { label: 'projects_locations_security_gateways_applications_delete', value: 'projects_locations_security_gateways_applications_delete' }
    ]}
>
<TabItem value="projects_locations_security_gateways_applications_delete">

Deletes a single application.

```sql
DELETE FROM google.beyondcorp.applications
WHERE locations_id = '{{ locations_id }}' --required
AND security_gateways_id = '{{ security_gateways_id }}' --required
AND applications_id = '{{ applications_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
