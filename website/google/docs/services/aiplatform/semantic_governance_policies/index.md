--- 
title: semantic_governance_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - semantic_governance_policies
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the semantic_governance_policies resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>semantic_governance_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="semantic_governance_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.semantic_governance_policies" /></td></tr>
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
    <td>Identifier. Resource name of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="agent" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the agent in Agent Registry that is affected by this policy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agents/&#123;agent&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the principal of the agent, used by the Policy Decision Point (PDP) for governance checks. For more information, see https://docs.cloud.google.com/agent-builder/agent-engine/agent-identity Format: `principal://TRUST_DOMAIN/NAMESPACE/AGENT_NAME` Example: `principal://agents.global.org-ORGANIZATION_ID.system.id.goog/resources/aiplatform/projects/PROJECT_NUMBER/locations/LOCATION/reasoningEngines/AGENT_ENGINE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="agentResponseCustomization" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for customizing the agent's response to end users when this policy is evaluated, such as messages displayed when the policy denies a request. (id: GoogleCloudAiplatformV1AgentResponseCustomization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this SemanticGovernancePolicy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-defined name of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="dryRun" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, this policy is evaluated and its result is reported, but the policy is not enforced: a violation does not block the agent's action. Use this to validate a policy against real traffic before turning enforcement on. Defaults to `false`, meaning the policy is enforced. This setting applies only to this policy. If the SemanticGovernancePolicyEngine for the project is itself in dry run, every policy behaves as dry run regardless of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used to perform consistent read-modify-write transactions. If provided, the request will only succeed if the etag matches the current value. Otherwise, an ABORTED error will be returned.</td>
</tr>
<tr>
    <td><CopyableCode code="mcpTools" /></td>
    <td><code>array</code></td>
    <td>Optional. The McpTools that are affected by this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageConstraint" /></td>
    <td><code>string</code></td>
    <td>Required. The natural language constraint of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this SemanticGovernancePolicy was last updated.</td>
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
    <td>Identifier. Resource name of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="agent" /></td>
    <td><code>string</code></td>
    <td>Required. The name of the agent in Agent Registry that is affected by this policy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agents/&#123;agent&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. Represents the principal of the agent, used by the Policy Decision Point (PDP) for governance checks. For more information, see https://docs.cloud.google.com/agent-builder/agent-engine/agent-identity Format: `principal://TRUST_DOMAIN/NAMESPACE/AGENT_NAME` Example: `principal://agents.global.org-ORGANIZATION_ID.system.id.goog/resources/aiplatform/projects/PROJECT_NUMBER/locations/LOCATION/reasoningEngines/AGENT_ENGINE_ID`</td>
</tr>
<tr>
    <td><CopyableCode code="agentResponseCustomization" /></td>
    <td><code>object</code></td>
    <td>Optional. Settings for customizing the agent's response to end users when this policy is evaluated, such as messages displayed when the policy denies a request. (id: GoogleCloudAiplatformV1AgentResponseCustomization)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this SemanticGovernancePolicy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. The user-defined name of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="dryRun" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, this policy is evaluated and its result is reported, but the policy is not enforced: a violation does not block the agent's action. Use this to validate a policy against real traffic before turning enforcement on. Defaults to `false`, meaning the policy is enforced. This setting applies only to this policy. If the SemanticGovernancePolicyEngine for the project is itself in dry run, every policy behaves as dry run regardless of this field.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Used to perform consistent read-modify-write transactions. If provided, the request will only succeed if the etag matches the current value. Otherwise, an ABORTED error will be returned.</td>
</tr>
<tr>
    <td><CopyableCode code="mcpTools" /></td>
    <td><code>array</code></td>
    <td>Optional. The McpTools that are affected by this policy.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageConstraint" /></td>
    <td><code>string</code></td>
    <td>Required. The natural language constraint of the SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this SemanticGovernancePolicy was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-semantic_governance_policies_id"><code>semantic_governance_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists SemanticGovernancePolicies in a given location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-semantic_governance_policy_id"><code>semantic_governance_policy_id</code></a></td>
    <td>Creates a SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-semantic_governance_policies_id"><code>semantic_governance_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a SemanticGovernancePolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-semantic_governance_policies_id"><code>semantic_governance_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a SemanticGovernancePolicy.</td>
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
<tr id="parameter-semantic_governance_policies_id">
    <td><CopyableCode code="semantic_governance_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: semanticGovernancePoliciesId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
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
<tr id="parameter-semantic_governance_policy_id">
    <td><CopyableCode code="semantic_governance_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: semanticGovernancePolicyId)</td>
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

Gets a SemanticGovernancePolicy.

```sql
SELECT
name,
agent,
agentIdentity,
agentResponseCustomization,
createTime,
description,
displayName,
dryRun,
etag,
mcpTools,
naturalLanguageConstraint,
updateTime
FROM google.aiplatform.semantic_governance_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND semantic_governance_policies_id = '{{ semantic_governance_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists SemanticGovernancePolicies in a given location.

```sql
SELECT
name,
agent,
agentIdentity,
agentResponseCustomization,
createTime,
description,
displayName,
dryRun,
etag,
mcpTools,
naturalLanguageConstraint,
updateTime
FROM google.aiplatform.semantic_governance_policies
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

Creates a SemanticGovernancePolicy.

```sql
INSERT INTO google.aiplatform.semantic_governance_policies (
data__agent,
data__agentResponseCustomization,
data__description,
data__displayName,
data__dryRun,
data__etag,
data__mcpTools,
data__name,
data__naturalLanguageConstraint,
locations_id,
projectsId,
semantic_governance_policy_id
)
SELECT 
'{{ agent }}',
'{{ agentResponseCustomization }}',
'{{ description }}',
'{{ displayName }}',
{{ dryRun }},
'{{ etag }}',
'{{ mcpTools }}',
'{{ name }}',
'{{ naturalLanguageConstraint }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ semantic_governance_policy_id }}'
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
- name: semantic_governance_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the semantic_governance_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the semantic_governance_policies resource.
    - name: agent
      value: "{{ agent }}"
      description: |
        Required. The name of the agent in Agent Registry that is affected by this policy. Format: \`projects/{project}/locations/{location}/agents/{agent}\`
    - name: agentResponseCustomization
      description: |
        Optional. Settings for customizing the agent's response to end users when this policy is evaluated, such as messages displayed when the policy denies a request.
      value:
        denialMessage: "{{ denialMessage }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the SemanticGovernancePolicy.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. The user-defined name of the SemanticGovernancePolicy.
    - name: dryRun
      value: {{ dryRun }}
      description: |
        Optional. If true, this policy is evaluated and its result is reported, but the policy is not enforced: a violation does not block the agent's action. Use this to validate a policy against real traffic before turning enforcement on. Defaults to \`false\`, meaning the policy is enforced. This setting applies only to this policy. If the SemanticGovernancePolicyEngine for the project is itself in dry run, every policy behaves as dry run regardless of this field.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. Used to perform consistent read-modify-write transactions. If provided, the request will only succeed if the etag matches the current value. Otherwise, an ABORTED error will be returned.
    - name: mcpTools
      description: |
        Optional. The McpTools that are affected by this policy.
      value:
        - mcpServer: "{{ mcpServer }}"
          tools: "{{ tools }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name of the SemanticGovernancePolicy.
    - name: naturalLanguageConstraint
      value: "{{ naturalLanguageConstraint }}"
      description: |
        Required. The natural language constraint of the SemanticGovernancePolicy.
    - name: semantic_governance_policy_id
      value: "{{ semantic_governance_policy_id }}"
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

Updates a SemanticGovernancePolicy.

```sql
UPDATE google.aiplatform.semantic_governance_policies
SET 
data__agent = '{{ agent }}',
data__agentResponseCustomization = '{{ agentResponseCustomization }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__dryRun = {{ dryRun }},
data__etag = '{{ etag }}',
data__mcpTools = '{{ mcpTools }}',
data__name = '{{ name }}',
data__naturalLanguageConstraint = '{{ naturalLanguageConstraint }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND semantic_governance_policies_id = '{{ semantic_governance_policies_id }}' --required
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

Deletes a SemanticGovernancePolicy.

```sql
DELETE FROM google.aiplatform.semantic_governance_policies
WHERE locations_id = '{{ locations_id }}' --required
AND semantic_governance_policies_id = '{{ semantic_governance_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
