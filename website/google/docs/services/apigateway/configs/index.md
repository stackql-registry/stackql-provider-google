--- 
title: configs
hide_title: false
hide_table_of_contents: false
keywords:
  - configs
  - apigateway
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the configs resource in the google apigateway service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigateway.configs" /></td></tr>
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
    <td>Identifier. Resource name of the API Config. Format: projects/&#123;project&#125;/locations/global/apis/&#123;api&#125;/configs/&#123;api_config&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Created time.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayServiceAccount" /></td>
    <td><code>string</code></td>
    <td>Immutable. The Google Cloud IAM Service Account that Gateways serving this config should use to authenticate to other services. This may either be the Service Account's email (`&#123;ACCOUNT_ID&#125;@&#123;PROJECT&#125;.iam.gserviceaccount.com`) or its full resource name (`projects/&#123;PROJECT&#125;/accounts/&#123;UNIQUE_ID&#125;`). This is most often used when the service is a GCP resource such as a Cloud Run Service or an IAP-secured service.</td>
</tr>
<tr>
    <td><CopyableCode code="grpcServices" /></td>
    <td><code>array</code></td>
    <td>Optional. gRPC service definition files. If specified, openapi_documents must not be included.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources</td>
</tr>
<tr>
    <td><CopyableCode code="managedServiceConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. Service Configuration files. At least one must be included when using gRPC service definitions. See https://cloud.google.com/endpoints/docs/grpc/grpc-service-config#service_configuration_overview for the expected file contents. If multiple files are specified, the files are merged with the following rules: * All singular scalar fields are merged using "last one wins" semantics in the order of the files uploaded. * Repeated fields are concatenated. * Singular embedded messages are merged using these rules for nested fields.</td>
</tr>
<tr>
    <td><CopyableCode code="openapiDocuments" /></td>
    <td><code>array</code></td>
    <td>Optional. OpenAPI specification documents. If specified, grpc_services and managed_service_configs must not be included.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceConfigId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the associated Service Config ( https://cloud.google.com/service-infrastructure/docs/glossary#config).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the API Config. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING, UPDATING, ACTIVATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Updated time.</td>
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
    <td>Identifier. Resource name of the API Config. Format: projects/&#123;project&#125;/locations/global/apis/&#123;api&#125;/configs/&#123;api_config&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Created time.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. Display name.</td>
</tr>
<tr>
    <td><CopyableCode code="gatewayServiceAccount" /></td>
    <td><code>string</code></td>
    <td>Immutable. The Google Cloud IAM Service Account that Gateways serving this config should use to authenticate to other services. This may either be the Service Account's email (`&#123;ACCOUNT_ID&#125;@&#123;PROJECT&#125;.iam.gserviceaccount.com`) or its full resource name (`projects/&#123;PROJECT&#125;/accounts/&#123;UNIQUE_ID&#125;`). This is most often used when the service is a GCP resource such as a Cloud Run Service or an IAP-secured service.</td>
</tr>
<tr>
    <td><CopyableCode code="grpcServices" /></td>
    <td><code>array</code></td>
    <td>Optional. gRPC service definition files. If specified, openapi_documents must not be included.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources</td>
</tr>
<tr>
    <td><CopyableCode code="managedServiceConfigs" /></td>
    <td><code>array</code></td>
    <td>Optional. Service Configuration files. At least one must be included when using gRPC service definitions. See https://cloud.google.com/endpoints/docs/grpc/grpc-service-config#service_configuration_overview for the expected file contents. If multiple files are specified, the files are merged with the following rules: * All singular scalar fields are merged using "last one wins" semantics in the order of the files uploaded. * Repeated fields are concatenated. * Singular embedded messages are merged using these rules for nested fields.</td>
</tr>
<tr>
    <td><CopyableCode code="openapiDocuments" /></td>
    <td><code>array</code></td>
    <td>Optional. OpenAPI specification documents. If specified, grpc_services and managed_service_configs must not be included.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceConfigId" /></td>
    <td><code>string</code></td>
    <td>Output only. The ID of the associated Service Config ( https://cloud.google.com/service-infrastructure/docs/glossary#config).</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. State of the API Config. (STATE_UNSPECIFIED, CREATING, ACTIVE, FAILED, DELETING, UPDATING, ACTIVATING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Updated time.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-configs_id"><code>configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets details of a single ApiConfig.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ApiConfigs in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-api_config_id"><code>api_config_id</code></a></td>
    <td>Creates a new ApiConfig in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-configs_id"><code>configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ApiConfig.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-configs_id"><code>configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single ApiConfig.</td>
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
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
<tr id="parameter-configs_id">
    <td><CopyableCode code="configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: configsId)</td>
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
<tr id="parameter-api_config_id">
    <td><CopyableCode code="api_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apiConfigId)</td>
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
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Gets details of a single ApiConfig.

```sql
SELECT
name,
createTime,
displayName,
gatewayServiceAccount,
grpcServices,
labels,
managedServiceConfigs,
openapiDocuments,
serviceConfigId,
state,
updateTime
FROM google.apigateway.configs
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND configs_id = '{{ configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists ApiConfigs in a given project and location.

```sql
SELECT
name,
createTime,
displayName,
gatewayServiceAccount,
grpcServices,
labels,
managedServiceConfigs,
openapiDocuments,
serviceConfigId,
state,
updateTime
FROM google.apigateway.configs
WHERE locations_id = '{{ locations_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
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

Creates a new ApiConfig in a given project and location.

```sql
INSERT INTO google.apigateway.configs (
data__displayName,
data__gatewayServiceAccount,
data__grpcServices,
data__labels,
data__managedServiceConfigs,
data__name,
data__openapiDocuments,
locations_id,
apis_id,
projectsId,
api_config_id
)
SELECT 
'{{ displayName }}',
'{{ gatewayServiceAccount }}',
'{{ grpcServices }}',
'{{ labels }}',
'{{ managedServiceConfigs }}',
'{{ name }}',
'{{ openapiDocuments }}',
'{{ locations_id }}',
'{{ apis_id }}',
'{{ projectsId }}',
'{{ api_config_id }}'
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
- name: configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the configs resource.
    - name: apis_id
      value: "{{ apis_id }}"
      description: Required parameter for the configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the configs resource.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. Display name.
    - name: gatewayServiceAccount
      value: "{{ gatewayServiceAccount }}"
      description: |
        Immutable. The Google Cloud IAM Service Account that Gateways serving this config should use to authenticate to other services. This may either be the Service Account's email (\`{ACCOUNT_ID}@{PROJECT}.iam.gserviceaccount.com\`) or its full resource name (\`projects/{PROJECT}/accounts/{UNIQUE_ID}\`). This is most often used when the service is a GCP resource such as a Cloud Run Service or an IAP-secured service.
    - name: grpcServices
      description: |
        Optional. gRPC service definition files. If specified, openapi_documents must not be included.
      value:
        - fileDescriptorSet:
            contents: "{{ contents }}"
            path: "{{ path }}"
          source: "{{ source }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Resource labels to represent user-provided metadata. Refer to cloud documentation on labels for more details. https://cloud.google.com/compute/docs/labeling-resources
    - name: managedServiceConfigs
      description: |
        Optional. Service Configuration files. At least one must be included when using gRPC service definitions. See https://cloud.google.com/endpoints/docs/grpc/grpc-service-config#service_configuration_overview for the expected file contents. If multiple files are specified, the files are merged with the following rules: * All singular scalar fields are merged using "last one wins" semantics in the order of the files uploaded. * Repeated fields are concatenated. * Singular embedded messages are merged using these rules for nested fields.
      value:
        - contents: "{{ contents }}"
          path: "{{ path }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the API Config. Format: projects/{project}/locations/global/apis/{api}/configs/{api_config}
    - name: openapiDocuments
      description: |
        Optional. OpenAPI specification documents. If specified, grpc_services and managed_service_configs must not be included.
      value:
        - document:
            contents: "{{ contents }}"
            path: "{{ path }}"
    - name: api_config_id
      value: "{{ api_config_id }}"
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

Updates the parameters of a single ApiConfig.

```sql
UPDATE google.apigateway.configs
SET 
data__displayName = '{{ displayName }}',
data__gatewayServiceAccount = '{{ gatewayServiceAccount }}',
data__grpcServices = '{{ grpcServices }}',
data__labels = '{{ labels }}',
data__managedServiceConfigs = '{{ managedServiceConfigs }}',
data__name = '{{ name }}',
data__openapiDocuments = '{{ openapiDocuments }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND configs_id = '{{ configs_id }}' --required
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

Deletes a single ApiConfig.

```sql
DELETE FROM google.apigateway.configs
WHERE locations_id = '{{ locations_id }}' --required
AND apis_id = '{{ apis_id }}' --required
AND configs_id = '{{ configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
