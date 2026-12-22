--- 
title: agent_anomaly_detection_scopes
hide_title: false
hide_table_of_contents: false
keywords:
  - agent_anomaly_detection_scopes
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the agent_anomaly_detection_scopes resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>agent_anomaly_detection_scopes</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="agent_anomaly_detection_scopes" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.agent_anomaly_detection_scopes" /></td></tr>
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
    <td>Identifier. The resource name of the AgentAnomalyDetectionScope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agentAnomalyDetectionScopes/&#123;agent_anomaly_detection_scope&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoEnroll" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When `true`, newly discovered agents that share log and observability buckets with this scope are automatically enrolled as `ACTIVE` MonitoredAgents, up to the project's monitored agent quota. When `false`, newly discovered agents are added as `DISABLED` MonitoredAgents, and you must enable them explicitly through MonitoredAgent operations.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display name of the AgentAnomalyDetectionScope.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Specifies the customer-managed encryption key spec for a Scope. If set, this Scope and all sub-resources will be secured by this key. The key is immutable after the Scope is created and must be a multi-region (`us` or `eu`) key in the same region as the Scope. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="logBuckets" /></td>
    <td><code>array</code></td>
    <td>Required. Customer-owned Cloud Logging bucket resource names attached to this scope. Specify exactly one bucket, in the same project as this scope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/buckets/&#123;bucket&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityBuckets" /></td>
    <td><code>array</code></td>
    <td>Required. Customer-owned Cloud Observability datasets attached to this scope. Each value is the resource name of a dataset in an Observability bucket, such as the `Spans` dataset in the `_Trace` bucket. Specify exactly one dataset, in the same project as this scope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/buckets/&#123;bucket&#125;/datasets/&#123;dataset&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the scope. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, FAILED, UPDATING)</td>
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
    <td>Identifier. The resource name of the AgentAnomalyDetectionScope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agentAnomalyDetectionScopes/&#123;agent_anomaly_detection_scope&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="autoEnroll" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When `true`, newly discovered agents that share log and observability buckets with this scope are automatically enrolled as `ACTIVE` MonitoredAgents, up to the project's monitored agent quota. When `false`, newly discovered agents are added as `DISABLED` MonitoredAgents, and you must enable them explicitly through MonitoredAgent operations.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-provided display name of the AgentAnomalyDetectionScope.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Specifies the customer-managed encryption key spec for a Scope. If set, this Scope and all sub-resources will be secured by this key. The key is immutable after the Scope is created and must be a multi-region (`us` or `eu`) key in the same region as the Scope. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="logBuckets" /></td>
    <td><code>array</code></td>
    <td>Required. Customer-owned Cloud Logging bucket resource names attached to this scope. Specify exactly one bucket, in the same project as this scope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/buckets/&#123;bucket&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityBuckets" /></td>
    <td><code>array</code></td>
    <td>Required. Customer-owned Cloud Observability datasets attached to this scope. Each value is the resource name of a dataset in an Observability bucket, such as the `Spans` dataset in the `_Trace` bucket. Specify exactly one dataset, in the same project as this scope. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/buckets/&#123;bucket&#125;/datasets/&#123;dataset&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the scope. (STATE_UNSPECIFIED, CREATING, ACTIVE, DELETING, FAILED, UPDATING)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agent_anomaly_detection_scopes_id"><code>agent_anomaly_detection_scopes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of a specific AgentAnomalyDetectionScope.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists AgentAnomalyDetectionScopes in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-agent_anomaly_detection_scope_id"><code>agent_anomaly_detection_scope_id</code></a></td>
    <td>Creates a new AgentAnomalyDetectionScope.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agent_anomaly_detection_scopes_id"><code>agent_anomaly_detection_scopes_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a specific AgentAnomalyDetectionScope.</td>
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
<tr id="parameter-agent_anomaly_detection_scopes_id">
    <td><CopyableCode code="agent_anomaly_detection_scopes_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentAnomalyDetectionScopesId)</td>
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
<tr id="parameter-agent_anomaly_detection_scope_id">
    <td><CopyableCode code="agent_anomaly_detection_scope_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentAnomalyDetectionScopeId)</td>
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
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the details of a specific AgentAnomalyDetectionScope.

```sql
SELECT
name,
autoEnroll,
displayName,
encryptionSpec,
logBuckets,
observabilityBuckets,
state
FROM google.aiplatform.agent_anomaly_detection_scopes
WHERE locations_id = '{{ locations_id }}' -- required
AND agent_anomaly_detection_scopes_id = '{{ agent_anomaly_detection_scopes_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists AgentAnomalyDetectionScopes in a Location.

```sql
SELECT
name,
autoEnroll,
displayName,
encryptionSpec,
logBuckets,
observabilityBuckets,
state
FROM google.aiplatform.agent_anomaly_detection_scopes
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
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new AgentAnomalyDetectionScope.

```sql
INSERT INTO google.aiplatform.agent_anomaly_detection_scopes (
data__autoEnroll,
data__displayName,
data__encryptionSpec,
data__logBuckets,
data__name,
data__observabilityBuckets,
locations_id,
projectsId,
agent_anomaly_detection_scope_id
)
SELECT 
{{ autoEnroll }},
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ logBuckets }}',
'{{ name }}',
'{{ observabilityBuckets }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ agent_anomaly_detection_scope_id }}'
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
- name: agent_anomaly_detection_scopes
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the agent_anomaly_detection_scopes resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the agent_anomaly_detection_scopes resource.
    - name: autoEnroll
      value: {{ autoEnroll }}
      description: |
        Optional. When \`true\`, newly discovered agents that share log and observability buckets with this scope are automatically enrolled as \`ACTIVE\` MonitoredAgents, up to the project's monitored agent quota. When \`false\`, newly discovered agents are added as \`DISABLED\` MonitoredAgents, and you must enable them explicitly through MonitoredAgent operations.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User-provided display name of the AgentAnomalyDetectionScope.
    - name: encryptionSpec
      description: |
        Optional. Immutable. Specifies the customer-managed encryption key spec for a Scope. If set, this Scope and all sub-resources will be secured by this key. The key is immutable after the Scope is created and must be a multi-region (\`us\` or \`eu\`) key in the same region as the Scope.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: logBuckets
      value:
        - "{{ logBuckets }}"
      description: |
        Required. Customer-owned Cloud Logging bucket resource names attached to this scope. Specify exactly one bucket, in the same project as this scope. Format: \`projects/{project}/locations/{location}/buckets/{bucket}\`.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the AgentAnomalyDetectionScope. Format: \`projects/{project}/locations/{location}/agentAnomalyDetectionScopes/{agent_anomaly_detection_scope}\`
    - name: observabilityBuckets
      value:
        - "{{ observabilityBuckets }}"
      description: |
        Required. Customer-owned Cloud Observability datasets attached to this scope. Each value is the resource name of a dataset in an Observability bucket, such as the \`Spans\` dataset in the \`_Trace\` bucket. Specify exactly one dataset, in the same project as this scope. Format: \`projects/{project}/locations/{location}/buckets/{bucket}/datasets/{dataset}\`.
    - name: agent_anomaly_detection_scope_id
      value: "{{ agent_anomaly_detection_scope_id }}"
`}</CodeBlock>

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

Deletes a specific AgentAnomalyDetectionScope.

```sql
DELETE FROM google.aiplatform.agent_anomaly_detection_scopes
WHERE locations_id = '{{ locations_id }}' --required
AND agent_anomaly_detection_scopes_id = '{{ agent_anomaly_detection_scopes_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
