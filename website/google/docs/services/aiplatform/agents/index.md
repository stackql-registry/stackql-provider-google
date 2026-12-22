--- 
title: agents
hide_title: false
hide_table_of_contents: false
keywords:
  - agents
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the agents resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>agents</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="agents" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.agents" /></td></tr>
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
    <td><code>string</code></td>
    <td>Immutable. The user-specified ID for the agent. This ID becomes the final component of the agent resource name. If not provided, Vertex AI will generate a value for this ID. The ID can be up to 63 characters and must match the regular expression `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the agent. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agents/&#123;agent&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="agentIdentity" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The identity configuration of the agent. Immutable: the agent's own identity determines the A2 (CoWorker) archetype and the minted SPIFFE, so it cannot change after creation (no A1&lt;-&gt;A2 transition). (id: GoogleCloudAiplatformV1AgentIdentity)</td>
</tr>
<tr>
    <td><CopyableCode code="aiApplication" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the AI Application provisioned for this agent. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/aiApplications/&#123;ai_application&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedTeammates" /></td>
    <td><code>object</code></td>
    <td>Optional. The identities this agent is allowed to contact outbound (for example over Gmail or Chat). Stored on the agent and always returned by `GetAgent`; see the field comments on `AllowedTeammates`. (id: GoogleCloudAiplatformV1AllowedTeammates)</td>
</tr>
<tr>
    <td><CopyableCode code="base_agent" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The base agent for the agent. Supported values: * `antigravity-preview-05-2026` Immutable: `UpdateAgent` rejects a change, including clearing it. The kind of agent this is gets derived from this field when the agent is created and is recorded then; nothing recomputes it afterwards, so a later change would leave the agent described as one kind and behaving as another. Create a new agent instead.</td>
</tr>
<tr>
    <td><CopyableCode code="base_environment" /></td>
    <td><code>any</code></td>
    <td>Optional. The base environment configuration for the agent. Valid types: * A string value for the environment ID, or `remote` for the default. * A struct value for the `environment_config`.</td>
</tr>
<tr>
    <td><CopyableCode code="created" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the agent was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. The resolved Agent Identity (SPIFFE principal) of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Customer-managed encryption key spec for an Agent. If set, this agent's user data will be secured by this key; if not set, it is secured by a Google-managed key. Cannot be changed after the agent is created. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="memoryConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Memory settings for the agent. (id: GoogleCloudAiplatformV1AgentMemoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Optional. The metadata for the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="modelConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Model configuration for the agent. When set, tasks running under this agent default to this model configuration if they do not specify their own. (id: GoogleCloudAiplatformV1AgentModelConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="object" /></td>
    <td><code>string</code></td>
    <td>Output only. The object type of the resource. For agents, the value is `agent`.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Observability settings for this agent's sessions. (id: GoogleCloudAiplatformV1ObservabilityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>object</code></td>
    <td>Optional. The human owner (principal) the agent acts on behalf of (A1 Personal). Mutable by design: ownership is meant to be reassignable (e.g. by an admin). On create an A1 (Personal) agent may omit it and the control plane defaults it to the caller; an A2 (CoWorker) agent must set it explicitly. `owner.id` must be an *obfuscated* Gaia id. A raw Gaia id is rejected with INVALID_ARGUMENT naming the rule -- both forms are strings of decimal digits, so the surface would otherwise have two indistinguishable spellings of one identity. Not yet: `UpdateAgent` currently rejects a change to this field. The control plane authorizes every agent method against the owner Gaia id it persists internally at create time, and the update path does not maintain that copy — so a field write here would move the reported owner without moving the one access control uses. The guard comes out once reassignment moves both, along with the Workspace identity provisioned under the owner. (id: GoogleCloudAiplatformV1Principal)</td>
</tr>
<tr>
    <td><CopyableCode code="persona" /></td>
    <td><code>object</code></td>
    <td>Optional. The persona (presentation) of the agent. Mutable: presentation only, not an archetype-derivation signal. (id: GoogleCloudAiplatformV1Persona)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Optional. The current operational state of the agent. (id: GoogleCloudAiplatformV1AgentStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="system_instruction" /></td>
    <td><code>string</code></td>
    <td>Optional. The instructions for the agent to follow. These instructions are passed to the LLM as a system instruction.</td>
</tr>
<tr>
    <td><CopyableCode code="tools" /></td>
    <td><code>array</code></td>
    <td>Optional. The tools available to the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the agent was last updated.</td>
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
    <td><code>string</code></td>
    <td>Immutable. The user-specified ID for the agent. This ID becomes the final component of the agent resource name. If not provided, Vertex AI will generate a value for this ID. The ID can be up to 63 characters and must match the regular expression `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name of the agent. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/agents/&#123;agent&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="agentIdentity" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The identity configuration of the agent. Immutable: the agent's own identity determines the A2 (CoWorker) archetype and the minted SPIFFE, so it cannot change after creation (no A1&lt;-&gt;A2 transition). (id: GoogleCloudAiplatformV1AgentIdentity)</td>
</tr>
<tr>
    <td><CopyableCode code="aiApplication" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the AI Application provisioned for this agent. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/aiApplications/&#123;ai_application&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="allowedTeammates" /></td>
    <td><code>object</code></td>
    <td>Optional. The identities this agent is allowed to contact outbound (for example over Gmail or Chat). Stored on the agent and always returned by `GetAgent`; see the field comments on `AllowedTeammates`. (id: GoogleCloudAiplatformV1AllowedTeammates)</td>
</tr>
<tr>
    <td><CopyableCode code="base_agent" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The base agent for the agent. Supported values: * `antigravity-preview-05-2026` Immutable: `UpdateAgent` rejects a change, including clearing it. The kind of agent this is gets derived from this field when the agent is created and is recorded then; nothing recomputes it afterwards, so a later change would leave the agent described as one kind and behaving as another. Create a new agent instead.</td>
</tr>
<tr>
    <td><CopyableCode code="base_environment" /></td>
    <td><code>any</code></td>
    <td>Optional. The base environment configuration for the agent. Valid types: * A string value for the environment ID, or `remote` for the default. * A struct value for the `environment_config`.</td>
</tr>
<tr>
    <td><CopyableCode code="created" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the agent was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveIdentity" /></td>
    <td><code>string</code></td>
    <td>Output only. The resolved Agent Identity (SPIFFE principal) of the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Customer-managed encryption key spec for an Agent. If set, this agent's user data will be secured by this key; if not set, it is secured by a Google-managed key. Cannot be changed after the agent is created. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="memoryConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Memory settings for the agent. (id: GoogleCloudAiplatformV1AgentMemoryConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Optional. The metadata for the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="modelConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Model configuration for the agent. When set, tasks running under this agent default to this model configuration if they do not specify their own. (id: GoogleCloudAiplatformV1AgentModelConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="object" /></td>
    <td><code>string</code></td>
    <td>Output only. The object type of the resource. For agents, the value is `agent`.</td>
</tr>
<tr>
    <td><CopyableCode code="observabilityConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Observability settings for this agent's sessions. (id: GoogleCloudAiplatformV1ObservabilityConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="owner" /></td>
    <td><code>object</code></td>
    <td>Optional. The human owner (principal) the agent acts on behalf of (A1 Personal). Mutable by design: ownership is meant to be reassignable (e.g. by an admin). On create an A1 (Personal) agent may omit it and the control plane defaults it to the caller; an A2 (CoWorker) agent must set it explicitly. `owner.id` must be an *obfuscated* Gaia id. A raw Gaia id is rejected with INVALID_ARGUMENT naming the rule -- both forms are strings of decimal digits, so the surface would otherwise have two indistinguishable spellings of one identity. Not yet: `UpdateAgent` currently rejects a change to this field. The control plane authorizes every agent method against the owner Gaia id it persists internally at create time, and the update path does not maintain that copy — so a field write here would move the reported owner without moving the one access control uses. The guard comes out once reassignment moves both, along with the Workspace identity provisioned under the owner. (id: GoogleCloudAiplatformV1Principal)</td>
</tr>
<tr>
    <td><CopyableCode code="persona" /></td>
    <td><code>object</code></td>
    <td>Optional. The persona (presentation) of the agent. Mutable: presentation only, not an archetype-derivation signal. (id: GoogleCloudAiplatformV1Persona)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Optional. The current operational state of the agent. (id: GoogleCloudAiplatformV1AgentStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="system_instruction" /></td>
    <td><code>string</code></td>
    <td>Optional. The instructions for the agent to follow. These instructions are passed to the LLM as a system instruction.</td>
</tr>
<tr>
    <td><CopyableCode code="tools" /></td>
    <td><code>array</code></td>
    <td>Optional. The tools available to the agent.</td>
</tr>
<tr>
    <td><CopyableCode code="updated" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the agent was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves an agent.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the agents in a location that belong to the caller. An agent belongs to the end user recorded as its owner when it was created, so the response holds that caller's agents and no others. It is empty for a caller that is not an end user, and an agent with no recorded owner is listed for nobody.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates an agent.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an agent.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-agents_id"><code>agents_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-force"><code>force</code></a></td>
    <td>Deletes an agent.</td>
</tr>
<tr>
    <td><a href="#search"><CopyableCode code="search" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Searches the agents in a location that the caller has access to.</td>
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
<tr id="parameter-agents_id">
    <td><CopyableCode code="agents_id" /></td>
    <td><code>string</code></td>
    <td> (wire: agentsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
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

Retrieves an agent.

```sql
SELECT
id,
name,
agentIdentity,
aiApplication,
allowedTeammates,
base_agent,
base_environment,
created,
description,
effectiveIdentity,
encryptionSpec,
memoryConfig,
metadata,
modelConfig,
object,
observabilityConfig,
owner,
persona,
status,
system_instruction,
tools,
updated
FROM google.aiplatform.agents
WHERE locations_id = '{{ locations_id }}' -- required
AND agents_id = '{{ agents_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists the agents in a location that belong to the caller. An agent belongs to the end user recorded as its owner when it was created, so the response holds that caller's agents and no others. It is empty for a caller that is not an end user, and an agent with no recorded owner is listed for nobody.

```sql
SELECT
id,
name,
agentIdentity,
aiApplication,
allowedTeammates,
base_agent,
base_environment,
created,
description,
effectiveIdentity,
encryptionSpec,
memoryConfig,
metadata,
modelConfig,
object,
observabilityConfig,
owner,
persona,
status,
system_instruction,
tools,
updated
FROM google.aiplatform.agents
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

Creates an agent.

```sql
INSERT INTO google.aiplatform.agents (
data__agentIdentity,
data__allowedTeammates,
data__base_agent,
data__base_environment,
data__description,
data__encryptionSpec,
data__id,
data__memoryConfig,
data__metadata,
data__modelConfig,
data__name,
data__observabilityConfig,
data__owner,
data__persona,
data__status,
data__system_instruction,
data__tools,
locations_id,
projectsId
)
SELECT 
'{{ agentIdentity }}',
'{{ allowedTeammates }}',
'{{ base_agent }}',
'{{ base_environment }}',
'{{ description }}',
'{{ encryptionSpec }}',
'{{ id }}',
'{{ memoryConfig }}',
'{{ metadata }}',
'{{ modelConfig }}',
'{{ name }}',
'{{ observabilityConfig }}',
'{{ owner }}',
'{{ persona }}',
'{{ status }}',
'{{ system_instruction }}',
'{{ tools }}',
'{{ locations_id }}',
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
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: agents
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the agents resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the agents resource.
    - name: agentIdentity
      description: |
        Optional. Immutable. The identity configuration of the agent. Immutable: the agent's own identity determines the A2 (CoWorker) archetype and the minted SPIFFE, so it cannot change after creation (no A1<->A2 transition).
      value:
        email: "{{ email }}"
        gaiaId: "{{ gaiaId }}"
        tenant:
          id: "{{ id }}"
          type: "{{ type }}"
    - name: allowedTeammates
      description: |
        Optional. The identities this agent is allowed to contact outbound (for example over Gmail or Chat). Stored on the agent and always returned by \`GetAgent\`; see the field comments on \`AllowedTeammates\`.
      value:
        teammates:
          - email: "{{ email }}"
            expansionMode: "{{ expansionMode }}"
            gaiaId: "{{ gaiaId }}"
    - name: base_agent
      value: "{{ base_agent }}"
      description: |
        Required. Immutable. The base agent for the agent. Supported values: * \`antigravity-preview-05-2026\` Immutable: \`UpdateAgent\` rejects a change, including clearing it. The kind of agent this is gets derived from this field when the agent is created and is recorded then; nothing recomputes it afterwards, so a later change would leave the agent described as one kind and behaving as another. Create a new agent instead.
    - name: base_environment
      value: "{{ base_environment }}"
      description: |
        Optional. The base environment configuration for the agent. Valid types: * A string value for the environment ID, or \`remote\` for the default. * A struct value for the \`environment_config\`.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the agent.
    - name: encryptionSpec
      description: |
        Optional. Immutable. Customer-managed encryption key spec for an Agent. If set, this agent's user data will be secured by this key; if not set, it is secured by a Google-managed key. Cannot be changed after the agent is created.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: id
      value: "{{ id }}"
      description: |
        Immutable. The user-specified ID for the agent. This ID becomes the final component of the agent resource name. If not provided, Vertex AI will generate a value for this ID. The ID can be up to 63 characters and must match the regular expression \`[a-z]([a-z0-9-]{0,61}[a-z0-9])?\`.
    - name: memoryConfig
      description: |
        Optional. Memory settings for the agent.
      value:
        disableMemory: {{ disableMemory }}
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Optional. The metadata for the agent.
    - name: modelConfig
      description: |
        Optional. Model configuration for the agent. When set, tasks running under this agent default to this model configuration if they do not specify their own.
      value:
        model: "{{ model }}"
        temperature: {{ temperature }}
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the agent. Format: \`projects/{project}/locations/{location}/agents/{agent}\`.
    - name: observabilityConfig
      description: |
        Optional. Observability settings for this agent's sessions.
      value:
        artifactGcsBucket: "{{ artifactGcsBucket }}"
        observabilityEnabled: {{ observabilityEnabled }}
        sensitiveLoggingEnabled: {{ sensitiveLoggingEnabled }}
    - name: owner
      description: |
        Optional. The human owner (principal) the agent acts on behalf of (A1 Personal). Mutable by design: ownership is meant to be reassignable (e.g. by an admin). On create an A1 (Personal) agent may omit it and the control plane defaults it to the caller; an A2 (CoWorker) agent must set it explicitly. \`owner.id\` must be an *obfuscated* Gaia id. A raw Gaia id is rejected with INVALID_ARGUMENT naming the rule -- both forms are strings of decimal digits, so the surface would otherwise have two indistinguishable spellings of one identity. Not yet: \`UpdateAgent\` currently rejects a change to this field. The control plane authorizes every agent method against the owner Gaia id it persists internally at create time, and the update path does not maintain that copy — so a field write here would move the reported owner without moving the one access control uses. The guard comes out once reassignment moves both, along with the Workspace identity provisioned under the owner.
      value:
        id: "{{ id }}"
        type: "{{ type }}"
    - name: persona
      description: |
        Optional. The persona (presentation) of the agent. Mutable: presentation only, not an archetype-derivation signal.
      value:
        avatarUrl: "{{ avatarUrl }}"
        displayName: "{{ displayName }}"
        personality: "{{ personality }}"
        role: "{{ role }}"
    - name: status
      description: |
        Optional. The current operational state of the agent.
      value:
        deleteTime: "{{ deleteTime }}"
        state: "{{ state }}"
        suspensionReason:
          reason: "{{ reason }}"
          suspensionTime: "{{ suspensionTime }}"
    - name: system_instruction
      value: "{{ system_instruction }}"
      description: |
        Optional. The instructions for the agent to follow. These instructions are passed to the LLM as a system instruction.
    - name: tools
      description: |
        Optional. The tools available to the agent.
      value:
        - headers: "{{ headers }}"
          name: "{{ name }}"
          type: "{{ type }}"
          url: "{{ url }}"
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

Updates an agent.

```sql
UPDATE google.aiplatform.agents
SET 
data__agentIdentity = '{{ agentIdentity }}',
data__allowedTeammates = '{{ allowedTeammates }}',
data__base_agent = '{{ base_agent }}',
data__base_environment = '{{ base_environment }}',
data__description = '{{ description }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__id = '{{ id }}',
data__memoryConfig = '{{ memoryConfig }}',
data__metadata = '{{ metadata }}',
data__modelConfig = '{{ modelConfig }}',
data__name = '{{ name }}',
data__observabilityConfig = '{{ observabilityConfig }}',
data__owner = '{{ owner }}',
data__persona = '{{ persona }}',
data__status = '{{ status }}',
data__system_instruction = '{{ system_instruction }}',
data__tools = '{{ tools }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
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

Deletes an agent.

```sql
DELETE FROM google.aiplatform.agents
WHERE locations_id = '{{ locations_id }}' --required
AND agents_id = '{{ agents_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND force = '{{ force }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="search"
    values={[
        { label: 'search', value: 'search' }
    ]}
>
<TabItem value="search">

Searches the agents in a location that the caller has access to.

```sql
EXEC google.aiplatform.agents.search 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@filter='{{ filter }}', 
@orderBy='{{ orderBy }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
</Tabs>
