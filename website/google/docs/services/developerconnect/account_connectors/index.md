--- 
title: account_connectors
hide_title: false
hide_table_of_contents: false
keywords:
  - account_connectors
  - developerconnect
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the account_connectors resource in the google developerconnect service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>account_connectors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="account_connectors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.developerconnect.account_connectors" /></td></tr>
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
    <td>Identifier. The resource name of the accountConnector, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/accountConnectors/&#123;account_connector_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows users to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the accountConnector was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customOauthConfig" /></td>
    <td><code>object</code></td>
    <td>Custom OAuth config. (id: CustomOAuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="oauthStartUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Start OAuth flow by clicking on this URL.</td>
</tr>
<tr>
    <td><CopyableCode code="providerOauthConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Provider OAuth config. (id: ProviderOAuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="proxyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the http and git proxy features. (id: ProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the Account Connector.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the accountConnector was updated.</td>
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
    <td>Identifier. The resource name of the accountConnector, in the format `projects/&#123;project&#125;/locations/&#123;location&#125;/accountConnectors/&#123;account_connector_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. Allows users to store small amounts of arbitrary data.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the accountConnector was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customOauthConfig" /></td>
    <td><code>object</code></td>
    <td>Custom OAuth config. (id: CustomOAuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="oauthStartUri" /></td>
    <td><code>string</code></td>
    <td>Output only. Start OAuth flow by clicking on this URL.</td>
</tr>
<tr>
    <td><CopyableCode code="providerOauthConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Provider OAuth config. (id: ProviderOAuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="proxyConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for the http and git proxy features. (id: ProxyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system-assigned unique identifier for the Account Connector.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when the accountConnector was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-account_connectors_id"><code>account_connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single AccountConnector.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AccountConnectors in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-account_connector_id"><code>account_connector_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new AccountConnector in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-account_connectors_id"><code>account_connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single AccountConnector.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-account_connectors_id"><code>account_connectors_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-force"><code>force</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single AccountConnector.</td>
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
<tr id="parameter-account_connectors_id">
    <td><CopyableCode code="account_connectors_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accountConnectorsId)</td>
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
<tr id="parameter-account_connector_id">
    <td><CopyableCode code="account_connector_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accountConnectorId)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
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
<tr id="parameter-force">
    <td><CopyableCode code="force" /></td>
    <td><code>boolean</code></td>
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
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single AccountConnector.

```sql
SELECT
name,
annotations,
createTime,
customOauthConfig,
etag,
labels,
oauthStartUri,
providerOauthConfig,
proxyConfig,
uid,
updateTime
FROM google.developerconnect.account_connectors
WHERE locations_id = '{{ locations_id }}' -- required
AND account_connectors_id = '{{ account_connectors_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AccountConnectors in a given project and location.

```sql
SELECT
name,
annotations,
createTime,
customOauthConfig,
etag,
labels,
oauthStartUri,
providerOauthConfig,
proxyConfig,
uid,
updateTime
FROM google.developerconnect.account_connectors
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new AccountConnector in a given project and location.

```sql
INSERT INTO google.developerconnect.account_connectors (
data__annotations,
data__customOauthConfig,
data__etag,
data__labels,
data__name,
data__providerOauthConfig,
data__proxyConfig,
locations_id,
projectsId,
account_connector_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ customOauthConfig }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ providerOauthConfig }}',
'{{ proxyConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ account_connector_id }}',
'{{ request_id }}',
'{{ validate_only }}'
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
- name: account_connectors
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the account_connectors resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the account_connectors resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. Allows users to store small amounts of arbitrary data.
    - name: customOauthConfig
      description: |
        Custom OAuth config.
      value:
        authUri: "{{ authUri }}"
        clientId: "{{ clientId }}"
        clientSecret: "{{ clientSecret }}"
        hostUri: "{{ hostUri }}"
        pkceDisabled: {{ pkceDisabled }}
        scmProvider: "{{ scmProvider }}"
        scopes:
          - "{{ scopes }}"
        serverVersion: "{{ serverVersion }}"
        serviceDirectoryConfig:
          service: "{{ service }}"
        sslCaCertificate: "{{ sslCaCertificate }}"
        tokenUri: "{{ tokenUri }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the accountConnector, in the format \`projects/{project}/locations/{location}/accountConnectors/{account_connector_id}\`.
    - name: providerOauthConfig
      description: |
        Optional. Provider OAuth config.
      value:
        scopes:
          - "{{ scopes }}"
        systemProviderId: "{{ systemProviderId }}"
    - name: proxyConfig
      description: |
        Optional. Configuration for the http and git proxy features.
      value:
        enabled: {{ enabled }}
        httpProxyBaseUri: "{{ httpProxyBaseUri }}"
    - name: account_connector_id
      value: "{{ account_connector_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Updates the parameters of a single AccountConnector.

```sql
UPDATE google.developerconnect.account_connectors
SET 
data__annotations = '{{ annotations }}',
data__customOauthConfig = '{{ customOauthConfig }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__providerOauthConfig = '{{ providerOauthConfig }}',
data__proxyConfig = '{{ proxyConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND account_connectors_id = '{{ account_connectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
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

Deletes a single AccountConnector.

```sql
DELETE FROM google.developerconnect.account_connectors
WHERE locations_id = '{{ locations_id }}' --required
AND account_connectors_id = '{{ account_connectors_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
AND force = '{{ force }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
