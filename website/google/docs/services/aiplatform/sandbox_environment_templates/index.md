--- 
title: sandbox_environment_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - sandbox_environment_templates
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sandbox_environment_templates resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sandbox_environment_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sandbox_environment_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.sandbox_environment_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'reasoning_engines_sandbox_environment_templates_get', value: 'reasoning_engines_sandbox_environment_templates_get' },
        { label: 'reasoning_engines_sandbox_environment_templates_list', value: 'reasoning_engines_sandbox_environment_templates_list' }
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
    <td>Identifier. The resource name of the SandboxEnvironmentTemplate. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentTemplates/&#123;sandbox_environment_template&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for custom container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateCustomContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for default container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateDefaultContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="egressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for egress control of this template. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateEgressControlConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ingressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for private ingress (PSC-E) of this template. When set, the sandbox router is exposed privately via a PSC service attachment so VPC-SC customers can connect from their VPC over a private endpoint instead of the public internet. The resulting service attachment is surfaced on `SandboxEnvironment.connection_info.service_attachment`. Only the PSC-E (service-attachment/ingress) portion of `PrivateServiceConnectConfig` applies here: `enable_private_service_connect` and `project_allowlist` (the consumer projects allowed to connect). The nested `psc_interface_config` (PSC-I / egress) is not used for sandbox ingress; sandbox egress is configured via `egress_control_config` instead. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the sandbox environment template. (UNSPECIFIED, PROVISIONING, ACTIVE, DEPROVISIONING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was most recently updated.</td>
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
    <td>Identifier. The resource name of the SandboxEnvironmentTemplate. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentTemplates/&#123;sandbox_environment_template&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for custom container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateCustomContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for default container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateDefaultContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="egressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for egress control of this template. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateEgressControlConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ingressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for private ingress (PSC-E) of this template. When set, the sandbox router is exposed privately via a PSC service attachment so VPC-SC customers can connect from their VPC over a private endpoint instead of the public internet. The resulting service attachment is surfaced on `SandboxEnvironment.connection_info.service_attachment`. Only the PSC-E (service-attachment/ingress) portion of `PrivateServiceConnectConfig` applies here: `enable_private_service_connect` and `project_allowlist` (the consumer projects allowed to connect). The nested `psc_interface_config` (PSC-I / egress) is not used for sandbox ingress; sandbox egress is configured via `egress_control_config` instead. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the sandbox environment template. (UNSPECIFIED, PROVISIONING, ACTIVE, DEPROVISIONING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was most recently updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_get">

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
    <td>Identifier. The resource name of the SandboxEnvironmentTemplate. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentTemplates/&#123;sandbox_environment_template&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for custom container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateCustomContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for default container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateDefaultContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="egressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for egress control of this template. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateEgressControlConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ingressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for private ingress (PSC-E) of this template. When set, the sandbox router is exposed privately via a PSC service attachment so VPC-SC customers can connect from their VPC over a private endpoint instead of the public internet. The resulting service attachment is surfaced on `SandboxEnvironment.connection_info.service_attachment`. Only the PSC-E (service-attachment/ingress) portion of `PrivateServiceConnectConfig` applies here: `enable_private_service_connect` and `project_allowlist` (the consumer projects allowed to connect). The nested `psc_interface_config` (PSC-I / egress) is not used for sandbox ingress; sandbox egress is configured via `egress_control_config` instead. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the sandbox environment template. (UNSPECIFIED, PROVISIONING, ACTIVE, DEPROVISIONING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was most recently updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_list">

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
    <td>Identifier. The resource name of the SandboxEnvironmentTemplate. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/reasoningEngines/&#123;reasoning_engine&#125;/sandboxEnvironmentTemplates/&#123;sandbox_environment_template&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for custom container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateCustomContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultContainerEnvironment" /></td>
    <td><code>object</code></td>
    <td>The sandbox environment for default container workloads. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateDefaultContainerEnvironment)</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="egressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for egress control of this template. (id: GoogleCloudAiplatformV1SandboxEnvironmentTemplateEgressControlConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="ingressControlConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The configuration for private ingress (PSC-E) of this template. When set, the sandbox router is exposed privately via a PSC service attachment so VPC-SC customers can connect from their VPC over a private endpoint instead of the public internet. The resulting service attachment is surfaced on `SandboxEnvironment.connection_info.service_attachment`. Only the PSC-E (service-attachment/ingress) portion of `PrivateServiceConnectConfig` applies here: `enable_private_service_connect` and `project_allowlist` (the consumer projects allowed to connect). The nested `psc_interface_config` (PSC-I / egress) is not used for sandbox ingress; sandbox egress is configured via `egress_control_config` instead. (id: GoogleCloudAiplatformV1PrivateServiceConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the sandbox environment template. (UNSPECIFIED, PROVISIONING, ACTIVE, DEPROVISIONING, DELETED, FAILED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when this SandboxEnvironmentTemplate was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_templates_id"><code>sandbox_environment_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of the specific SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SandboxEnvironmentTemplates in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_templates_get"><CopyableCode code="reasoning_engines_sandbox_environment_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_templates_id"><code>sandbox_environment_templates_id</code></a></td>
    <td></td>
    <td>Gets details of the specific SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_templates_list"><CopyableCode code="reasoning_engines_sandbox_environment_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SandboxEnvironmentTemplates in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a SandboxEnvironmentTemplate in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_templates_create"><CopyableCode code="reasoning_engines_sandbox_environment_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a></td>
    <td></td>
    <td>Creates a SandboxEnvironmentTemplate in a given reasoning engine.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_templates_id"><code>sandbox_environment_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes the specific SandboxEnvironmentTemplate.</td>
</tr>
<tr>
    <td><a href="#reasoning_engines_sandbox_environment_templates_delete"><CopyableCode code="reasoning_engines_sandbox_environment_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-reasoning_engines_id"><code>reasoning_engines_id</code></a>, <a href="#parameter-sandbox_environment_templates_id"><code>sandbox_environment_templates_id</code></a></td>
    <td></td>
    <td>Deletes the specific SandboxEnvironmentTemplate.</td>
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
<tr id="parameter-reasoning_engines_id">
    <td><CopyableCode code="reasoning_engines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: reasoningEnginesId)</td>
</tr>
<tr id="parameter-sandbox_environment_templates_id">
    <td><CopyableCode code="sandbox_environment_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sandboxEnvironmentTemplatesId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'reasoning_engines_sandbox_environment_templates_get', value: 'reasoning_engines_sandbox_environment_templates_get' },
        { label: 'reasoning_engines_sandbox_environment_templates_list', value: 'reasoning_engines_sandbox_environment_templates_list' }
    ]}
>
<TabItem value="get">

Gets details of the specific SandboxEnvironmentTemplate.

```sql
SELECT
name,
createTime,
customContainerEnvironment,
defaultContainerEnvironment,
displayName,
egressControlConfig,
ingressControlConfig,
state,
updateTime
FROM google.aiplatform.sandbox_environment_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND sandbox_environment_templates_id = '{{ sandbox_environment_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists SandboxEnvironmentTemplates in a given reasoning engine.

```sql
SELECT
name,
createTime,
customContainerEnvironment,
defaultContainerEnvironment,
displayName,
egressControlConfig,
ingressControlConfig,
state,
updateTime
FROM google.aiplatform.sandbox_environment_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_get">

Gets details of the specific SandboxEnvironmentTemplate.

```sql
SELECT
name,
createTime,
customContainerEnvironment,
defaultContainerEnvironment,
displayName,
egressControlConfig,
ingressControlConfig,
state,
updateTime
FROM google.aiplatform.sandbox_environment_templates
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND sandbox_environment_templates_id = '{{ sandbox_environment_templates_id }}' -- required
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_list">

Lists SandboxEnvironmentTemplates in a given reasoning engine.

```sql
SELECT
name,
createTime,
customContainerEnvironment,
defaultContainerEnvironment,
displayName,
egressControlConfig,
ingressControlConfig,
state,
updateTime
FROM google.aiplatform.sandbox_environment_templates
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' -- required
AND filter = '{{ filter }}'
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
        { label: 'reasoning_engines_sandbox_environment_templates_create', value: 'reasoning_engines_sandbox_environment_templates_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a SandboxEnvironmentTemplate in a given reasoning engine.

```sql
INSERT INTO google.aiplatform.sandbox_environment_templates (
data__customContainerEnvironment,
data__defaultContainerEnvironment,
data__displayName,
data__egressControlConfig,
data__ingressControlConfig,
data__name,
locations_id,
reasoning_engines_id,
projectsId
)
SELECT 
'{{ customContainerEnvironment }}',
'{{ defaultContainerEnvironment }}',
'{{ displayName }}',
'{{ egressControlConfig }}',
'{{ ingressControlConfig }}',
'{{ name }}',
'{{ locations_id }}',
'{{ reasoning_engines_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_create">

Creates a SandboxEnvironmentTemplate in a given reasoning engine.

```sql
INSERT INTO google.aiplatform.sandbox_environment_templates (
data__customContainerEnvironment,
data__defaultContainerEnvironment,
data__displayName,
data__egressControlConfig,
data__ingressControlConfig,
data__name,
reasoning_engines_id
)
SELECT 
'{{ customContainerEnvironment }}',
'{{ defaultContainerEnvironment }}',
'{{ displayName }}',
'{{ egressControlConfig }}',
'{{ ingressControlConfig }}',
'{{ name }}',
'{{ reasoning_engines_id }}'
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
- name: sandbox_environment_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the sandbox_environment_templates resource.
    - name: reasoning_engines_id
      value: "{{ reasoning_engines_id }}"
      description: Required parameter for the sandbox_environment_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the sandbox_environment_templates resource.
    - name: customContainerEnvironment
      description: |
        The sandbox environment for custom container workloads.
      value:
        customContainerSpec:
          imageUri: "{{ imageUri }}"
        ports:
          - port: {{ port }}
            protocol: "{{ protocol }}"
        resources:
          limits: "{{ limits }}"
          requests: "{{ requests }}"
    - name: defaultContainerEnvironment
      description: |
        The sandbox environment for default container workloads.
      value:
        defaultContainerCategory: "{{ defaultContainerCategory }}"
        resources:
          limits: "{{ limits }}"
          requests: "{{ requests }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the SandboxEnvironmentTemplate.
    - name: egressControlConfig
      description: |
        Optional. The configuration for egress control of this template.
      value:
        dnsPeeringConfigs:
          - domain: "{{ domain }}"
            targetNetwork: "{{ targetNetwork }}"
            targetProject: "{{ targetProject }}"
        internetAccess: {{ internetAccess }}
        networkAttachment: "{{ networkAttachment }}"
    - name: ingressControlConfig
      description: |
        Optional. The configuration for private ingress (PSC-E) of this template. When set, the sandbox router is exposed privately via a PSC service attachment so VPC-SC customers can connect from their VPC over a private endpoint instead of the public internet. The resulting service attachment is surfaced on \`SandboxEnvironment.connection_info.service_attachment\`. Only the PSC-E (service-attachment/ingress) portion of \`PrivateServiceConnectConfig\` applies here: \`enable_private_service_connect\` and \`project_allowlist\` (the consumer projects allowed to connect). The nested \`psc_interface_config\` (PSC-I / egress) is not used for sandbox ingress; sandbox egress is configured via \`egress_control_config\` instead.
      value:
        enablePrivateServiceConnect: {{ enablePrivateServiceConnect }}
        projectAllowlist:
          - "{{ projectAllowlist }}"
        pscAutomationConfigs:
          - errorMessage: "{{ errorMessage }}"
            forwardingRule: "{{ forwardingRule }}"
            ipAddress: "{{ ipAddress }}"
            network: "{{ network }}"
            projectId: "{{ projectId }}"
            state: "{{ state }}"
        serviceAttachment: "{{ serviceAttachment }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the SandboxEnvironmentTemplate. Format: \`projects/{project}/locations/{location}/reasoningEngines/{reasoning_engine}/sandboxEnvironmentTemplates/{sandbox_environment_template}\`
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'reasoning_engines_sandbox_environment_templates_delete', value: 'reasoning_engines_sandbox_environment_templates_delete' }
    ]}
>
<TabItem value="delete">

Deletes the specific SandboxEnvironmentTemplate.

```sql
DELETE FROM google.aiplatform.sandbox_environment_templates
WHERE locations_id = '{{ locations_id }}' --required
AND reasoning_engines_id = '{{ reasoning_engines_id }}' --required
AND sandbox_environment_templates_id = '{{ sandbox_environment_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="reasoning_engines_sandbox_environment_templates_delete">

Deletes the specific SandboxEnvironmentTemplate.

```sql
DELETE FROM google.aiplatform.sandbox_environment_templates
WHERE reasoning_engines_id = '{{ reasoning_engines_id }}' --required
AND sandbox_environment_templates_id = '{{ sandbox_environment_templates_id }}' --required
;
```
</TabItem>
</Tabs>
