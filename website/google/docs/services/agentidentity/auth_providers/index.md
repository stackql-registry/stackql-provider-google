--- 
title: auth_providers
hide_title: false
hide_table_of_contents: false
keywords:
  - auth_providers
  - agentidentity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the auth_providers resource in the google agentidentity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>auth_providers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="auth_providers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.agentidentity.auth_providers" /></td></tr>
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
    <td>Identifier. The full resource name of the auth provider. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/authProviders/&#123;auth_provider&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="allowedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes that are allowed to be requested for this auth provider. If this list is non-empty, only scopes within this list may be requested. If this list is empty, all scopes may be requested. Scopes appearing in `blocked_scopes` are disallowed even if they appear in `allowed_scopes`. The number of allowed scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="authProviderTypeParams" /></td>
    <td><code>object</code></td>
    <td>Required. Parameters specific to the auth provider type. (id: AuthProviderTypeParams)</td>
</tr>
<tr>
    <td><CopyableCode code="blockedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes that are blocked from being requested for this auth provider. If a scope appears in this list, it will not be requested, even if it also appears in `allowed_scopes`. `blocked_scopes` takes precedence over `allowed_scopes`. The number of blocked scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to `true` if the auth provider is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the resource. Must be less than 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the auth provider will expire.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="policyMember" /></td>
    <td><code>object</code></td>
    <td>Output only. The IAM principal identifiers for this auth provider's resource identity, used to represent this resource in IAM policies. (id: ResourcePolicyMember)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the auth provider. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIds" /></td>
    <td><code>array</code></td>
    <td>Optional. Input only. Identifiers for the agents that will use this auth provider, starting with `principal://`. For example: `principal://agents.global.org-$&#123;ORG_ID&#125;.system.id.goog/resources/aiplatform/projects/&#123;PROJECT_ID&#125;/locations/&#123;LOCATIONS&#125;/reasoningEngines/&#123;ID&#125;`</td>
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
    <td>Identifier. The full resource name of the auth provider. Format: projects/&#123;project&#125;/locations/&#123;location&#125;/authProviders/&#123;auth_provider&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="allowedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes that are allowed to be requested for this auth provider. If this list is non-empty, only scopes within this list may be requested. If this list is empty, all scopes may be requested. Scopes appearing in `blocked_scopes` are disallowed even if they appear in `allowed_scopes`. The number of allowed scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="authProviderTypeParams" /></td>
    <td><code>object</code></td>
    <td>Required. Parameters specific to the auth provider type. (id: AuthProviderTypeParams)</td>
</tr>
<tr>
    <td><CopyableCode code="blockedScopes" /></td>
    <td><code>array</code></td>
    <td>Optional. List of scopes that are blocked from being requested for this auth provider. If a scope appears in this list, it will not be requested, even if it also appears in `allowed_scopes`. `blocked_scopes` takes precedence over `allowed_scopes`. The number of blocked scopes is limited to 200.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Set to `true` if the auth provider is deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the resource. Must be less than 256 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the auth provider will expire.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="policyMember" /></td>
    <td><code>object</code></td>
    <td>Output only. The IAM principal identifiers for this auth provider's resource identity, used to represent this resource in IAM policies. (id: ResourcePolicyMember)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the auth provider. (STATE_UNSPECIFIED, ENABLED, DISABLED)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="workloadIds" /></td>
    <td><code>array</code></td>
    <td>Optional. Input only. Identifiers for the agents that will use this auth provider, starting with `principal://`. For example: `principal://agents.global.org-$&#123;ORG_ID&#125;.system.id.goog/resources/aiplatform/projects/&#123;PROJECT_ID&#125;/locations/&#123;LOCATIONS&#125;/reasoningEngines/&#123;ID&#125;`</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auth_providers_id"><code>auth_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single auth provider.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists auth providers in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-auth_provider_id"><code>auth_provider_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new auth provider in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auth_providers_id"><code>auth_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single auth provider.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-auth_providers_id"><code>auth_providers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single auth provider.</td>
</tr>
<tr>
    <td><a href="#disable"><CopyableCode code="disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disables a single auth provider.</td>
</tr>
<tr>
    <td><a href="#enable"><CopyableCode code="enable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enables a single auth provider.</td>
</tr>
<tr>
    <td><a href="#query"><CopyableCode code="query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-workloadId"><code>workloadId</code></a></td>
    <td>Queries which auth providers are used by a given workload ID.</td>
</tr>
<tr>
    <td><a href="#query_workloads"><CopyableCode code="query_workloads" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a></td>
    <td>Queries which workloads are using a given auth provider.</td>
</tr>
<tr>
    <td><a href="#resolve_authorization"><CopyableCode code="resolve_authorization" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Resolves an authorization for a user on an auth provider, creating one if it does not exist or returning an existing one.</td>
</tr>
<tr>
    <td><a href="#revoke_authorization"><CopyableCode code="revoke_authorization" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Revokes all authorizations for a specific user on an auth provider. This deletes all authorization records associated with the user and auth provider, effectively revoking access across all agents.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-authProvidersId"><code>authProvidersId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Undeletes a single auth provider.</td>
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
<tr id="parameter-authProvidersId">
    <td><CopyableCode code="authProvidersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-auth_providers_id">
    <td><CopyableCode code="auth_providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authProvidersId)</td>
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
<tr id="parameter-auth_provider_id">
    <td><CopyableCode code="auth_provider_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authProviderId)</td>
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
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-workloadId">
    <td><CopyableCode code="workloadId" /></td>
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

Gets details of a single auth provider.

```sql
SELECT
name,
allowedScopes,
authProviderTypeParams,
blockedScopes,
createTime,
deleted,
description,
expireTime,
labels,
policyMember,
state,
updateTime,
workloadIds
FROM google.agentidentity.auth_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND auth_providers_id = '{{ auth_providers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists auth providers in a given project and location.

```sql
SELECT
name,
allowedScopes,
authProviderTypeParams,
blockedScopes,
createTime,
deleted,
description,
expireTime,
labels,
policyMember,
state,
updateTime,
workloadIds
FROM google.agentidentity.auth_providers
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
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

Creates a new auth provider in a given project and location.

```sql
INSERT INTO google.agentidentity.auth_providers (
data__allowedScopes,
data__authProviderTypeParams,
data__blockedScopes,
data__description,
data__labels,
data__name,
data__workloadIds,
locations_id,
projectsId,
auth_provider_id,
request_id
)
SELECT 
'{{ allowedScopes }}',
'{{ authProviderTypeParams }}',
'{{ blockedScopes }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ workloadIds }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ auth_provider_id }}',
'{{ request_id }}'
RETURNING
name,
allowedScopes,
authProviderTypeParams,
blockedScopes,
createTime,
deleted,
description,
expireTime,
labels,
policyMember,
state,
updateTime,
workloadIds
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: auth_providers
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the auth_providers resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the auth_providers resource.
    - name: allowedScopes
      value:
        - "{{ allowedScopes }}"
      description: |
        Optional. List of scopes that are allowed to be requested for this auth provider. If this list is non-empty, only scopes within this list may be requested. If this list is empty, all scopes may be requested. Scopes appearing in \`blocked_scopes\` are disallowed even if they appear in \`allowed_scopes\`. The number of allowed scopes is limited to 200.
    - name: authProviderTypeParams
      description: |
        Required. Parameters specific to the auth provider type.
      value:
        apiKey:
          apiKey: "{{ apiKey }}"
          apiKeySecretVersion: "{{ apiKeySecretVersion }}"
        connectorReferenceAuthProvider:
          authorizationDetails: "{{ authorizationDetails }}"
          connector: "{{ connector }}"
        geAuthProvider: "{{ geAuthProvider }}"
        threeLeggedOauth:
          authorizationUrl: "{{ authorizationUrl }}"
          clientId: "{{ clientId }}"
          clientSecret: "{{ clientSecret }}"
          clientSecretSecretVersion: "{{ clientSecretSecretVersion }}"
          defaultContinueUri: "{{ defaultContinueUri }}"
          enablePkce: {{ enablePkce }}
          redirectUrl: "{{ redirectUrl }}"
          tokenUrl: "{{ tokenUrl }}"
        twoLeggedOauth:
          clientId: "{{ clientId }}"
          clientSecret: "{{ clientSecret }}"
          clientSecretSecretVersion: "{{ clientSecretSecretVersion }}"
          tokenUrl: "{{ tokenUrl }}"
        xaaAuthProvider:
          additionalParameters: "{{ additionalParameters }}"
          clientAssertionJwtAuth:
            clientId: "{{ clientId }}"
          clientSecretAuth:
            clientId: "{{ clientId }}"
            clientSecret: "{{ clientSecret }}"
          customIssuer:
            issuer: "{{ issuer }}"
            tokenUrl: "{{ tokenUrl }}"
          googleAccount: "{{ googleAccount }}"
          idJagInput: "{{ idJagInput }}"
          idTokenInput:
            agentIdentityPool: "{{ agentIdentityPool }}"
            idJagAdditionalClaims: "{{ idJagAdditionalClaims }}"
            idJagAuthProvider: "{{ idJagAuthProvider }}"
          workforceIdentityFederation: "{{ workforceIdentityFederation }}"
    - name: blockedScopes
      value:
        - "{{ blockedScopes }}"
      description: |
        Optional. List of scopes that are blocked from being requested for this auth provider. If a scope appears in this list, it will not be requested, even if it also appears in \`allowed_scopes\`. \`blocked_scopes\` takes precedence over \`allowed_scopes\`. The number of blocked scopes is limited to 200.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the resource. Must be less than 256 characters.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key-value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The full resource name of the auth provider. Format: projects/{project}/locations/{location}/authProviders/{auth_provider}
    - name: workloadIds
      value:
        - "{{ workloadIds }}"
      description: |
        Optional. Input only. Identifiers for the agents that will use this auth provider, starting with \`principal://\`. For example: \`principal://agents.global.org-\${ORG_ID}.system.id.goog/resources/aiplatform/projects/{PROJECT_ID}/locations/{LOCATIONS}/reasoningEngines/{ID}\`
    - name: auth_provider_id
      value: "{{ auth_provider_id }}"
    - name: request_id
      value: "{{ request_id }}"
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

Updates the parameters of a single auth provider.

```sql
UPDATE google.agentidentity.auth_providers
SET 
data__allowedScopes = '{{ allowedScopes }}',
data__authProviderTypeParams = '{{ authProviderTypeParams }}',
data__blockedScopes = '{{ blockedScopes }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__workloadIds = '{{ workloadIds }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND auth_providers_id = '{{ auth_providers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
allowedScopes,
authProviderTypeParams,
blockedScopes,
createTime,
deleted,
description,
expireTime,
labels,
policyMember,
state,
updateTime,
workloadIds;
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

Deletes a single auth provider.

```sql
DELETE FROM google.agentidentity.auth_providers
WHERE locations_id = '{{ locations_id }}' --required
AND auth_providers_id = '{{ auth_providers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="disable"
    values={[
        { label: 'disable', value: 'disable' },
        { label: 'enable', value: 'enable' },
        { label: 'query', value: 'query' },
        { label: 'query_workloads', value: 'query_workloads' },
        { label: 'resolve_authorization', value: 'resolve_authorization' },
        { label: 'revoke_authorization', value: 'revoke_authorization' },
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="disable">

Disables a single auth provider.

```sql
EXEC google.agentidentity.auth_providers.disable 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="enable">

Enables a single auth provider.

```sql
EXEC google.agentidentity.auth_providers.enable 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="query">

Queries which auth providers are used by a given workload ID.

```sql
EXEC google.agentidentity.auth_providers.query 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@workloadId='{{ workloadId }}'
;
```
</TabItem>
<TabItem value="query_workloads">

Queries which workloads are using a given auth provider.

```sql
EXEC google.agentidentity.auth_providers.query_workloads 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}'
;
```
</TabItem>
<TabItem value="resolve_authorization">

Resolves an authorization for a user on an auth provider, creating one if it does not exist or returning an existing one.

```sql
EXEC google.agentidentity.auth_providers.resolve_authorization 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"clientUserId": "{{ clientUserId }}"
}'
;
```
</TabItem>
<TabItem value="revoke_authorization">

Revokes all authorizations for a specific user on an auth provider. This deletes all authorization records associated with the user and auth provider, effectively revoking access across all agents.

```sql
EXEC google.agentidentity.auth_providers.revoke_authorization 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"userId": "{{ userId }}"
}'
;
```
</TabItem>
<TabItem value="undelete">

Undeletes a single auth provider.

```sql
EXEC google.agentidentity.auth_providers.undelete 
@locationsId='{{ locationsId }}' --required, 
@authProvidersId='{{ authProvidersId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
