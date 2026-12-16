--- 
title: policy_orchestrators
hide_title: false
hide_table_of_contents: false
keywords:
  - policy_orchestrators
  - osconfig
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the policy_orchestrators resource in the google osconfig service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>policy_orchestrators</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="policy_orchestrators" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.osconfig.policy_orchestrators" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_locations_global_policy_orchestrators_get"
    values={[
        { label: 'folders_locations_global_policy_orchestrators_get', value: 'folders_locations_global_policy_orchestrators_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_global_policy_orchestrators_get', value: 'organizations_locations_global_policy_orchestrators_get' },
        { label: 'folders_locations_global_policy_orchestrators_list', value: 'folders_locations_global_policy_orchestrators_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_global_policy_orchestrators_list', value: 'organizations_locations_global_policy_orchestrators_list' }
    ]}
>
<TabItem value="folders_locations_global_policy_orchestrators_get">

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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
</tr>
</tbody>
</table>
</TabItem>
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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_get">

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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="folders_locations_global_policy_orchestrators_list">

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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_list">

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
    <td>Immutable. Identifier. In the following format: * `organizations/&#123;organization_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `folders/&#123;folder_id&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;` * `projects/&#123;project_id_or_number&#125;/locations/global/policyOrchestrators/&#123;orchestrator_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>Required. Action to be done by the orchestrator in `projects/&#123;project_id&#125;/zones/&#123;zone_id&#125;` locations defined by the `orchestration_scope`. Allowed values: - `UPSERT` - Orchestrator will create or update target resources. - `DELETE` - Orchestrator will delete target resources, if they exist</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Freeform text describing the purpose of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="orchestratedResource" /></td>
    <td><code>object</code></td>
    <td>Required. Resource to be orchestrated by the policy orchestrator. (id: GoogleCloudOsconfigV2__OrchestratedResource)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationScope" /></td>
    <td><code>object</code></td>
    <td>Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors. (id: GoogleCloudOsconfigV2__OrchestrationScope)</td>
</tr>
<tr>
    <td><CopyableCode code="orchestrationState" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the orchestration. (id: GoogleCloudOsconfigV2_PolicyOrchestrator_OrchestrationState)</td>
</tr>
<tr>
    <td><CopyableCode code="reconciling" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to true, if there are ongoing changes being applied by the orchestrator.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - `ACTIVE` - orchestrator is actively looking for actions to be taken. - `STOPPED` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the policy orchestrator resource was last modified.</td>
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
    <td><a href="#folders_locations_global_policy_orchestrators_get"><CopyableCode code="folders_locations_global_policy_orchestrators_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td></td>
    <td>Retrieves an existing policy orchestrator, parented by a folder.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td></td>
    <td>Retrieves an existing policy orchestrator, parented by a project.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_global_policy_orchestrators_get"><CopyableCode code="organizations_locations_global_policy_orchestrators_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td></td>
    <td>Retrieves an existing policy orchestrator, parented by an organization.</td>
</tr>
<tr>
    <td><a href="#folders_locations_global_policy_orchestrators_list"><CopyableCode code="folders_locations_global_policy_orchestrators_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the policy orchestrators under the given parent folder resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the policy orchestrators under the given parent project resource.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_global_policy_orchestrators_list"><CopyableCode code="organizations_locations_global_policy_orchestrators_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists the policy orchestrators under the given parent organization resource.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-policy_orchestrator_id"><code>policy_orchestrator_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new policy orchestrator under the given project resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).</td>
</tr>
<tr>
    <td><a href="#folders_locations_global_policy_orchestrators_create"><CopyableCode code="folders_locations_global_policy_orchestrators_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-policy_orchestrator_id"><code>policy_orchestrator_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new policy orchestrator under the given folder resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).</td>
</tr>
<tr>
    <td><a href="#organizations_locations_global_policy_orchestrators_create"><CopyableCode code="organizations_locations_global_policy_orchestrators_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-policy_orchestrator_id"><code>policy_orchestrator_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new policy orchestrator under the given organizations resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).</td>
</tr>
<tr>
    <td><a href="#folders_locations_global_policy_orchestrators_patch"><CopyableCode code="folders_locations_global_policy_orchestrators_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing policy orchestrator, parented by a folder.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_global_policy_orchestrators_patch"><CopyableCode code="organizations_locations_global_policy_orchestrators_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing policy orchestrator, parented by an organization.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing policy orchestrator, parented by a project.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an existing policy orchestrator resource, parented by a project.</td>
</tr>
<tr>
    <td><a href="#folders_locations_global_policy_orchestrators_delete"><CopyableCode code="folders_locations_global_policy_orchestrators_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an existing policy orchestrator resource, parented by a folder.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_global_policy_orchestrators_delete"><CopyableCode code="organizations_locations_global_policy_orchestrators_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-policy_orchestrators_id"><code>policy_orchestrators_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes an existing policy orchestrator resource, parented by an organization.</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-policy_orchestrators_id">
    <td><CopyableCode code="policy_orchestrators_id" /></td>
    <td><code>string</code></td>
    <td> (wire: policyOrchestratorsId)</td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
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
<tr id="parameter-policy_orchestrator_id">
    <td><CopyableCode code="policy_orchestrator_id" /></td>
    <td><code>string</code></td>
    <td> (wire: policyOrchestratorId)</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_locations_global_policy_orchestrators_get"
    values={[
        { label: 'folders_locations_global_policy_orchestrators_get', value: 'folders_locations_global_policy_orchestrators_get' },
        { label: 'get', value: 'get' },
        { label: 'organizations_locations_global_policy_orchestrators_get', value: 'organizations_locations_global_policy_orchestrators_get' },
        { label: 'folders_locations_global_policy_orchestrators_list', value: 'folders_locations_global_policy_orchestrators_list' },
        { label: 'list', value: 'list' },
        { label: 'organizations_locations_global_policy_orchestrators_list', value: 'organizations_locations_global_policy_orchestrators_list' }
    ]}
>
<TabItem value="folders_locations_global_policy_orchestrators_get">

Retrieves an existing policy orchestrator, parented by a folder.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE folders_id = '{{ folders_id }}' -- required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' -- required
;
```
</TabItem>
<TabItem value="get">

Retrieves an existing policy orchestrator, parented by a project.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE projects_id = '{{ projects_id }}' -- required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_get">

Retrieves an existing policy orchestrator, parented by an organization.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE organizations_id = '{{ organizations_id }}' -- required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' -- required
;
```
</TabItem>
<TabItem value="folders_locations_global_policy_orchestrators_list">

Lists the policy orchestrators under the given parent folder resource.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE folders_id = '{{ folders_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="list">

Lists the policy orchestrators under the given parent project resource.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE projects_id = '{{ projects_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_list">

Lists the policy orchestrators under the given parent organization resource.

```sql
SELECT
name,
action,
createTime,
description,
etag,
labels,
orchestratedResource,
orchestrationScope,
orchestrationState,
reconciling,
state,
updateTime
FROM google.osconfig.policy_orchestrators
WHERE organizations_id = '{{ organizations_id }}' -- required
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
        { label: 'folders_locations_global_policy_orchestrators_create', value: 'folders_locations_global_policy_orchestrators_create' },
        { label: 'organizations_locations_global_policy_orchestrators_create', value: 'organizations_locations_global_policy_orchestrators_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new policy orchestrator under the given project resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).

```sql
INSERT INTO google.osconfig.policy_orchestrators (
data__action,
data__description,
data__labels,
data__name,
data__orchestratedResource,
data__orchestrationScope,
data__state,
projects_id,
policy_orchestrator_id,
request_id
)
SELECT 
'{{ action }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ orchestratedResource }}',
'{{ orchestrationScope }}',
'{{ state }}',
'{{ projects_id }}',
'{{ policy_orchestrator_id }}',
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
<TabItem value="folders_locations_global_policy_orchestrators_create">

Creates a new policy orchestrator under the given folder resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).

```sql
INSERT INTO google.osconfig.policy_orchestrators (
data__action,
data__description,
data__labels,
data__name,
data__orchestratedResource,
data__orchestrationScope,
data__state,
folders_id,
policy_orchestrator_id,
request_id
)
SELECT 
'{{ action }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ orchestratedResource }}',
'{{ orchestrationScope }}',
'{{ state }}',
'{{ folders_id }}',
'{{ policy_orchestrator_id }}',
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
<TabItem value="organizations_locations_global_policy_orchestrators_create">

Creates a new policy orchestrator under the given organizations resource. `name` field of the given orchestrator are ignored and instead replaced by a product of `parent` and `policy_orchestrator_id`. Orchestrator state field might be only set to `ACTIVE`, `STOPPED` or omitted (in which case, the created resource will be in `ACTIVE` state anyway).

```sql
INSERT INTO google.osconfig.policy_orchestrators (
data__action,
data__description,
data__labels,
data__name,
data__orchestratedResource,
data__orchestrationScope,
data__state,
organizations_id,
policy_orchestrator_id,
request_id
)
SELECT 
'{{ action }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ orchestratedResource }}',
'{{ orchestrationScope }}',
'{{ state }}',
'{{ organizations_id }}',
'{{ policy_orchestrator_id }}',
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
- name: policy_orchestrators
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the policy_orchestrators resource.
    - name: folders_id
      value: "{{ folders_id }}"
      description: Required parameter for the policy_orchestrators resource.
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the policy_orchestrators resource.
    - name: action
      value: "{{ action }}"
      description: |
        Required. Action to be done by the orchestrator in \`projects/{project_id}/zones/{zone_id}\` locations defined by the \`orchestration_scope\`. Allowed values: - \`UPSERT\` - Orchestrator will create or update target resources. - \`DELETE\` - Orchestrator will delete target resources, if they exist
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Freeform text describing the purpose of the resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. In the following format: * \`organizations/{organization_id}/locations/global/policyOrchestrators/{orchestrator_id}\` * \`folders/{folder_id}/locations/global/policyOrchestrators/{orchestrator_id}\` * \`projects/{project_id_or_number}/locations/global/policyOrchestrators/{orchestrator_id}\`
    - name: orchestratedResource
      description: |
        Required. Resource to be orchestrated by the policy orchestrator.
      value:
        id: "{{ id }}"
        osPolicyAssignmentV1Payload:
          baseline: {{ baseline }}
          deleted: {{ deleted }}
          description: "{{ description }}"
          etag: "{{ etag }}"
          instanceFilter:
            all: {{ all }}
            exclusionLabels:
              - labels: "{{ labels }}"
            inclusionLabels:
              - labels: "{{ labels }}"
            inventories:
              - osShortName: "{{ osShortName }}"
                osVersion: "{{ osVersion }}"
          name: "{{ name }}"
          osPolicies:
            - allowNoResourceGroupMatch: {{ allowNoResourceGroupMatch }}
              description: "{{ description }}"
              id: "{{ id }}"
              mode: "{{ mode }}"
              resourceGroups: "{{ resourceGroups }}"
          reconciling: {{ reconciling }}
          revisionCreateTime: "{{ revisionCreateTime }}"
          revisionId: "{{ revisionId }}"
          rollout:
            disruptionBudget:
              fixed: {{ fixed }}
              percent: {{ percent }}
            minWaitDuration: "{{ minWaitDuration }}"
          rolloutState: "{{ rolloutState }}"
          uid: "{{ uid }}"
    - name: orchestrationScope
      description: |
        Optional. Defines scope for the orchestration, in context of the enclosing PolicyOrchestrator resource. Scope is expanded into a list of pairs, in which the rollout action will take place. Expansion starts with a Folder resource parenting the PolicyOrchestrator resource: - All the descendant projects are listed. - List of project is cross joined with a list of all available zones. - Resulting list of pairs is filtered according to the selectors.
      value:
        selectors:
          - locationSelector:
              includedLocations:
                - "{{ includedLocations }}"
            resourceHierarchySelector:
              includedFolders:
                - "{{ includedFolders }}"
              includedProjects:
                - "{{ includedProjects }}"
    - name: state
      value: "{{ state }}"
      description: |
        Optional. State of the orchestrator. Can be updated to change orchestrator behaviour. Allowed values: - \`ACTIVE\` - orchestrator is actively looking for actions to be taken. - \`STOPPED\` - orchestrator won't make any changes. Note: There might be more states added in the future. We use string here instead of an enum, to avoid the need of propagating new states to all the client code.
    - name: policy_orchestrator_id
      value: "{{ policy_orchestrator_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="folders_locations_global_policy_orchestrators_patch"
    values={[
        { label: 'folders_locations_global_policy_orchestrators_patch', value: 'folders_locations_global_policy_orchestrators_patch' },
        { label: 'organizations_locations_global_policy_orchestrators_patch', value: 'organizations_locations_global_policy_orchestrators_patch' },
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="folders_locations_global_policy_orchestrators_patch">

Updates an existing policy orchestrator, parented by a folder.

```sql
UPDATE google.osconfig.policy_orchestrators
SET 
data__action = '{{ action }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__orchestratedResource = '{{ orchestratedResource }}',
data__orchestrationScope = '{{ orchestrationScope }}',
data__state = '{{ state }}'
WHERE 
folders_id = '{{ folders_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_patch">

Updates an existing policy orchestrator, parented by an organization.

```sql
UPDATE google.osconfig.policy_orchestrators
SET 
data__action = '{{ action }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__orchestratedResource = '{{ orchestratedResource }}',
data__orchestrationScope = '{{ orchestrationScope }}',
data__state = '{{ state }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="patch">

Updates an existing policy orchestrator, parented by a project.

```sql
UPDATE google.osconfig.policy_orchestrators
SET 
data__action = '{{ action }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__orchestratedResource = '{{ orchestratedResource }}',
data__orchestrationScope = '{{ orchestrationScope }}',
data__state = '{{ state }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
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
        { label: 'delete', value: 'delete' },
        { label: 'folders_locations_global_policy_orchestrators_delete', value: 'folders_locations_global_policy_orchestrators_delete' },
        { label: 'organizations_locations_global_policy_orchestrators_delete', value: 'organizations_locations_global_policy_orchestrators_delete' }
    ]}
>
<TabItem value="delete">

Deletes an existing policy orchestrator resource, parented by a project.

```sql
DELETE FROM google.osconfig.policy_orchestrators
WHERE projects_id = '{{ projects_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="folders_locations_global_policy_orchestrators_delete">

Deletes an existing policy orchestrator resource, parented by a folder.

```sql
DELETE FROM google.osconfig.policy_orchestrators
WHERE folders_id = '{{ folders_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
<TabItem value="organizations_locations_global_policy_orchestrators_delete">

Deletes an existing policy orchestrator resource, parented by an organization.

```sql
DELETE FROM google.osconfig.policy_orchestrators
WHERE organizations_id = '{{ organizations_id }}' --required
AND policy_orchestrators_id = '{{ policy_orchestrators_id }}' --required
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
