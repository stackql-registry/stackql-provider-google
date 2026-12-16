--- 
title: agent_admin_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - agent_admin_settings
  - geminicloudassist
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the agent_admin_settings resource in the google geminicloudassist service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>agent_admin_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="agent_admin_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.geminicloudassist.agent_admin_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_agent_admin_settings"
    values={[
        { label: 'get_agent_admin_settings', value: 'get_agent_admin_settings' }
    ]}
>
<TabItem value="get_agent_admin_settings">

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
    <td>Identifier. Name of the AgentAdminSettings singleton resource. Format: organizations/&#123;organization&#125;/locations/&#123;location&#125;/agentAdminSettings</td>
</tr>
<tr>
    <td><CopyableCode code="agentsDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, users in this organization cannot create, update, or invoke Gemini agents. Defaults to false (Gemini agents are enabled by default).</td>
</tr>
<tr>
    <td><CopyableCode code="dataSharingWithGoogleDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, users in this organization cannot enable `data_sharing_with_google_enabled` on new or existing agents, and agents that already enable sharing share no session data with Google. Defaults to false (users may opt their agents into data sharing).</td>
</tr>
<tr>
    <td><CopyableCode code="disableTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When Gemini for Google Cloud operations was turned off for the organization, by an administrator or by Google. Unset if it is on.</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveDataSharingAvailability" /></td>
    <td><code>string</code></td>
    <td>Output only. Effective trajectory data sharing availability for this organization, derived from `data_sharing_with_google_disabled` and regional restrictions. (DATA_SHARING_AVAILABILITY_UNSPECIFIED, AVAILABLE, ADMIN_DISABLED, NOT_AVAILABLE_IN_REGION)</td>
</tr>
<tr>
    <td><CopyableCode code="effectiveMutationMode" /></td>
    <td><code>string</code></td>
    <td>Output only. The mode Gemini for Google Cloud operations enforces: WRITE_WITH_APPROVAL only when `mutation_mode` is WRITE_WITH_APPROVAL and the organization is enrolled in the write private preview, otherwise READ_ONLY. (MUTATION_MODE_UNSPECIFIED, READ_ONLY, WRITE_WITH_APPROVAL)</td>
</tr>
<tr>
    <td><CopyableCode code="enablementState" /></td>
    <td><code>string</code></td>
    <td>Output only. Effective Gemini agent enablement state for this organization. (ENABLEMENT_STATE_UNSPECIFIED, ENABLED, EXCLUDED, DISABLED_BY_ADMIN)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. Etag for optimistic concurrency control.</td>
</tr>
<tr>
    <td><CopyableCode code="exclusionReasons" /></td>
    <td><code>array</code></td>
    <td>Output only. Unordered list. Compliance exclusion criteria matched by this organization. Populated only when `enablement_state` is `EXCLUDED`.</td>
</tr>
<tr>
    <td><CopyableCode code="memoryDisabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If true, memory is disabled for conversations started across all Gemini agents in this organization while the setting is enabled, regardless of per-agent settings: in those conversations, agents neither read existing memories nor form new ones, and users cannot enable memory on existing agents. Conversations already in progress before the setting was enabled retain the memory behavior they started with. Memories already stored are retained while memory is disabled. Defaults to false (memory is allowed and governed by each agent's own `memory_disabled` setting).</td>
</tr>
<tr>
    <td><CopyableCode code="mutationMode" /></td>
    <td><code>string</code></td>
    <td>Optional. The changes Gemini agents in this organization may make. Defaults to READ_ONLY. Only organizations enrolled in the write private preview can set WRITE_WITH_APPROVAL. (MUTATION_MODE_UNSPECIFIED, READ_ONLY, WRITE_WITH_APPROVAL)</td>
</tr>
<tr>
    <td><CopyableCode code="previewAcceptance" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Administrator acceptance of the Pre-GA Offerings Terms and compliance limitation disclaimer. When true, enables Gemini for Google Cloud operations for an excluded organization unless `agents_disabled` is true.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the settings resource was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="writePreviewEnrolled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether this organization is enrolled in the write private preview, and so may set `mutation_mode` to WRITE_WITH_APPROVAL.</td>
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
    <td><a href="#get_agent_admin_settings"><CopyableCode code="get_agent_admin_settings" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td></td>
    <td>Gets the AgentAdminSettings for an organization.</td>
</tr>
<tr>
    <td><a href="#update_agent_admin_settings"><CopyableCode code="update_agent_admin_settings" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the AgentAdminSettings for an organization.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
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
    defaultValue="get_agent_admin_settings"
    values={[
        { label: 'get_agent_admin_settings', value: 'get_agent_admin_settings' }
    ]}
>
<TabItem value="get_agent_admin_settings">

Gets the AgentAdminSettings for an organization.

```sql
SELECT
name,
agentsDisabled,
dataSharingWithGoogleDisabled,
disableTime,
effectiveDataSharingAvailability,
effectiveMutationMode,
enablementState,
etag,
exclusionReasons,
memoryDisabled,
mutationMode,
previewAcceptance,
updateTime,
writePreviewEnrolled
FROM google.geminicloudassist.agent_admin_settings
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update_agent_admin_settings"
    values={[
        { label: 'update_agent_admin_settings', value: 'update_agent_admin_settings' }
    ]}
>
<TabItem value="update_agent_admin_settings">

Updates the AgentAdminSettings for an organization.

```sql
UPDATE google.geminicloudassist.agent_admin_settings
SET 
data__agentsDisabled = {{ agentsDisabled }},
data__dataSharingWithGoogleDisabled = {{ dataSharingWithGoogleDisabled }},
data__etag = '{{ etag }}',
data__memoryDisabled = {{ memoryDisabled }},
data__mutationMode = '{{ mutationMode }}',
data__name = '{{ name }}',
data__previewAcceptance = {{ previewAcceptance }}
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
agentsDisabled,
dataSharingWithGoogleDisabled,
disableTime,
effectiveDataSharingAvailability,
effectiveMutationMode,
enablementState,
etag,
exclusionReasons,
memoryDisabled,
mutationMode,
previewAcceptance,
updateTime,
writePreviewEnrolled;
```
</TabItem>
</Tabs>
