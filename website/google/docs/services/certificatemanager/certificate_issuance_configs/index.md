--- 
title: certificate_issuance_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - certificate_issuance_configs
  - certificatemanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the certificate_issuance_configs resource in the google certificatemanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>certificate_issuance_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="certificate_issuance_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.certificatemanager.certificate_issuance_configs" /></td></tr>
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
    <td>Identifier. A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificateAuthorityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc. (id: CertificateAuthorityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. One or more paragraphs of text description of a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="keyAlgorithm" /></td>
    <td><code>string</code></td>
    <td>Required. The key algorithm to use when generating the private key. (KEY_ALGORITHM_UNSPECIFIED, RSA_2048, ECDSA_P256)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Workload certificate lifetime requested.</td>
</tr>
<tr>
    <td><CopyableCode code="rotationWindowPercentage" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a CertificateIssuanceConfig.</td>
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
    <td>Identifier. A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificateAuthorityConfig" /></td>
    <td><code>object</code></td>
    <td>Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc. (id: CertificateAuthorityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp of a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. One or more paragraphs of text description of a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="keyAlgorithm" /></td>
    <td><code>string</code></td>
    <td>Required. The key algorithm to use when generating the private key. (KEY_ALGORITHM_UNSPECIFIED, RSA_2048, ECDSA_P256)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Set of labels associated with a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Workload certificate lifetime requested.</td>
</tr>
<tr>
    <td><CopyableCode code="rotationWindowPercentage" /></td>
    <td><code>integer (int32)</code></td>
    <td>Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp of a CertificateIssuanceConfig.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_issuance_configs_id"><code>certificate_issuance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CertificateIssuanceConfigs in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-certificate_issuance_config_id"><code>certificate_issuance_config_id</code></a></td>
    <td>Creates a new CertificateIssuanceConfig in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_issuance_configs_id"><code>certificate_issuance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a CertificateIssuanceConfig.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_issuance_configs_id"><code>certificate_issuance_configs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a single CertificateIssuanceConfig.</td>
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
<tr id="parameter-certificate_issuance_configs_id">
    <td><CopyableCode code="certificate_issuance_configs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateIssuanceConfigsId)</td>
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
<tr id="parameter-certificate_issuance_config_id">
    <td><CopyableCode code="certificate_issuance_config_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateIssuanceConfigId)</td>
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

Gets details of a single CertificateIssuanceConfig.

```sql
SELECT
name,
certificateAuthorityConfig,
createTime,
description,
keyAlgorithm,
labels,
lifetime,
rotationWindowPercentage,
tags,
updateTime
FROM google.certificatemanager.certificate_issuance_configs
WHERE locations_id = '{{ locations_id }}' -- required
AND certificate_issuance_configs_id = '{{ certificate_issuance_configs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CertificateIssuanceConfigs in a given project and location.

```sql
SELECT
name,
certificateAuthorityConfig,
createTime,
description,
keyAlgorithm,
labels,
lifetime,
rotationWindowPercentage,
tags,
updateTime
FROM google.certificatemanager.certificate_issuance_configs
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

Creates a new CertificateIssuanceConfig in a given project and location.

```sql
INSERT INTO google.certificatemanager.certificate_issuance_configs (
data__certificateAuthorityConfig,
data__description,
data__keyAlgorithm,
data__labels,
data__lifetime,
data__name,
data__rotationWindowPercentage,
data__tags,
locations_id,
projectsId,
certificate_issuance_config_id
)
SELECT 
'{{ certificateAuthorityConfig }}',
'{{ description }}',
'{{ keyAlgorithm }}',
'{{ labels }}',
'{{ lifetime }}',
'{{ name }}',
{{ rotationWindowPercentage }},
'{{ tags }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ certificate_issuance_config_id }}'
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
- name: certificate_issuance_configs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the certificate_issuance_configs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the certificate_issuance_configs resource.
    - name: certificateAuthorityConfig
      description: |
        Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.
      value:
        certificateAuthorityServiceConfig:
          caPool: "{{ caPool }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. One or more paragraphs of text description of a CertificateIssuanceConfig.
    - name: keyAlgorithm
      value: "{{ keyAlgorithm }}"
      description: |
        Required. The key algorithm to use when generating the private key.
      valid_values: ['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256']
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Set of labels associated with a CertificateIssuanceConfig.
    - name: lifetime
      value: "{{ lifetime }}"
      description: |
        Required. Workload certificate lifetime requested.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern \`projects/*/locations/*/certificateIssuanceConfigs/*\`.
    - name: rotationWindowPercentage
      value: {{ rotationWindowPercentage }}
      description: |
        Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.
    - name: tags
      value: "{{ tags }}"
      description: |
        Optional. Input only. Immutable. Tag keys/values directly bound to this resource. For example: "123/environment": "production", "123/costCenter": "marketing"
    - name: certificate_issuance_config_id
      value: "{{ certificate_issuance_config_id }}"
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

Updates a CertificateIssuanceConfig.

```sql
UPDATE google.certificatemanager.certificate_issuance_configs
SET 
data__certificateAuthorityConfig = '{{ certificateAuthorityConfig }}',
data__description = '{{ description }}',
data__keyAlgorithm = '{{ keyAlgorithm }}',
data__labels = '{{ labels }}',
data__lifetime = '{{ lifetime }}',
data__name = '{{ name }}',
data__rotationWindowPercentage = {{ rotationWindowPercentage }},
data__tags = '{{ tags }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND certificate_issuance_configs_id = '{{ certificate_issuance_configs_id }}' --required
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

Deletes a single CertificateIssuanceConfig.

```sql
DELETE FROM google.certificatemanager.certificate_issuance_configs
WHERE locations_id = '{{ locations_id }}' --required
AND certificate_issuance_configs_id = '{{ certificate_issuance_configs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
