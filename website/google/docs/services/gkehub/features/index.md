--- 
title: features
hide_title: false
hide_table_of_contents: false
keywords:
  - features
  - gkehub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the features resource in the google gkehub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>features</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="features" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.gkehub.features" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_memberships_features_get"
    values={[
        { label: 'projects_locations_memberships_features_get', value: 'projects_locations_memberships_features_get' },
        { label: 'projects_locations_memberships_features_list', value: 'projects_locations_memberships_features_list' }
    ]}
>
<TabItem value="projects_locations_memberships_features_get">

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
    <td>Output only. The resource name of the membershipFeature, in the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/memberships/&#123;membership&#125;/features/&#123;feature&#125;`. Note that `membershipFeatures` is shortened to `features` in the resource name. (see http://go/aip/122#collection-identifiers)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Google Cloud labels for this MembershipFeature.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>object</code></td>
    <td>Output only. Lifecycle information of the resource itself. (id: LifecycleState)</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Optional. Spec of this membershipFeature. (id: FeatureSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the this membershipFeature. (id: FeatureState)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_memberships_features_list">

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
    <td>Output only. The resource name of the membershipFeature, in the format: `projects/&#123;project&#125;/locations/&#123;location&#125;/memberships/&#123;membership&#125;/features/&#123;feature&#125;`. Note that `membershipFeatures` is shortened to `features` in the resource name. (see http://go/aip/122#collection-identifiers)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Google Cloud labels for this MembershipFeature.</td>
</tr>
<tr>
    <td><CopyableCode code="lifecycleState" /></td>
    <td><code>object</code></td>
    <td>Output only. Lifecycle information of the resource itself. (id: LifecycleState)</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Optional. Spec of this membershipFeature. (id: FeatureSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>object</code></td>
    <td>Output only. State of the this membershipFeature. (id: FeatureState)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the MembershipFeature resource was last updated.</td>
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
    <td><a href="#projects_locations_memberships_features_get"><CopyableCode code="projects_locations_memberships_features_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memberships_id"><code>memberships_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>========= MembershipFeature Services ========= Gets details of a membershipFeature.</td>
</tr>
<tr>
    <td><a href="#projects_locations_memberships_features_list"><CopyableCode code="projects_locations_memberships_features_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memberships_id"><code>memberships_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists MembershipFeatures in a given project and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_memberships_features_create"><CopyableCode code="projects_locations_memberships_features_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memberships_id"><code>memberships_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-feature_id"><code>feature_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates membershipFeature under a given parent.</td>
</tr>
<tr>
    <td><a href="#projects_locations_memberships_features_patch"><CopyableCode code="projects_locations_memberships_features_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memberships_id"><code>memberships_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates an existing MembershipFeature.</td>
</tr>
<tr>
    <td><a href="#projects_locations_memberships_features_delete"><CopyableCode code="projects_locations_memberships_features_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-memberships_id"><code>memberships_id</code></a>, <a href="#parameter-features_id"><code>features_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Removes a membershipFeature.</td>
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
<tr id="parameter-features_id">
    <td><CopyableCode code="features_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featuresId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-memberships_id">
    <td><CopyableCode code="memberships_id" /></td>
    <td><code>string</code></td>
    <td> (wire: membershipsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-feature_id">
    <td><CopyableCode code="feature_id" /></td>
    <td><code>string</code></td>
    <td> (wire: featureId)</td>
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
    defaultValue="projects_locations_memberships_features_get"
    values={[
        { label: 'projects_locations_memberships_features_get', value: 'projects_locations_memberships_features_get' },
        { label: 'projects_locations_memberships_features_list', value: 'projects_locations_memberships_features_list' }
    ]}
>
<TabItem value="projects_locations_memberships_features_get">

========= MembershipFeature Services ========= Gets details of a membershipFeature.

```sql
SELECT
name,
createTime,
deleteTime,
labels,
lifecycleState,
spec,
state,
updateTime
FROM google.gkehub.features
WHERE locations_id = '{{ locations_id }}' -- required
AND memberships_id = '{{ memberships_id }}' -- required
AND features_id = '{{ features_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_memberships_features_list">

Lists MembershipFeatures in a given project and location.

```sql
SELECT
name,
createTime,
deleteTime,
labels,
lifecycleState,
spec,
state,
updateTime
FROM google.gkehub.features
WHERE locations_id = '{{ locations_id }}' -- required
AND memberships_id = '{{ memberships_id }}' -- required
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
    defaultValue="projects_locations_memberships_features_create"
    values={[
        { label: 'projects_locations_memberships_features_create', value: 'projects_locations_memberships_features_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_memberships_features_create">

Creates membershipFeature under a given parent.

```sql
INSERT INTO google.gkehub.features (
data__labels,
data__spec,
locations_id,
memberships_id,
projectsId,
feature_id,
request_id
)
SELECT 
'{{ labels }}',
'{{ spec }}',
'{{ locations_id }}',
'{{ memberships_id }}',
'{{ projectsId }}',
'{{ feature_id }}',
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
- name: features
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the features resource.
    - name: memberships_id
      value: "{{ memberships_id }}"
      description: Required parameter for the features resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the features resource.
    - name: labels
      value: "{{ labels }}"
      description: |
        Google Cloud labels for this MembershipFeature.
    - name: spec
      description: |
        Optional. Spec of this membershipFeature.
      value:
        cloudbuild:
          securityPolicy: "{{ securityPolicy }}"
          version: "{{ version }}"
        configmanagement:
          binauthz:
            enabled: {{ enabled }}
          cluster: "{{ cluster }}"
          configSync:
            deploymentOverrides:
              - containers: "{{ containers }}"
                deploymentName: "{{ deploymentName }}"
                deploymentNamespace: "{{ deploymentNamespace }}"
            enabled: {{ enabled }}
            git:
              gcpServiceAccountEmail: "{{ gcpServiceAccountEmail }}"
              httpsProxy: "{{ httpsProxy }}"
              policyDir: "{{ policyDir }}"
              secretType: "{{ secretType }}"
              syncBranch: "{{ syncBranch }}"
              syncRepo: "{{ syncRepo }}"
              syncRev: "{{ syncRev }}"
              syncWaitSecs: "{{ syncWaitSecs }}"
            metricsGcpServiceAccountEmail: "{{ metricsGcpServiceAccountEmail }}"
            oci:
              gcpServiceAccountEmail: "{{ gcpServiceAccountEmail }}"
              policyDir: "{{ policyDir }}"
              secretType: "{{ secretType }}"
              syncRepo: "{{ syncRepo }}"
              syncWaitSecs: "{{ syncWaitSecs }}"
            preventDrift: {{ preventDrift }}
            sourceFormat: "{{ sourceFormat }}"
            stopSyncing: {{ stopSyncing }}
          hierarchyController:
            enableHierarchicalResourceQuota: {{ enableHierarchicalResourceQuota }}
            enablePodTreeLabels: {{ enablePodTreeLabels }}
            enabled: {{ enabled }}
          management: "{{ management }}"
          policyController:
            auditIntervalSeconds: "{{ auditIntervalSeconds }}"
            enabled: {{ enabled }}
            exemptableNamespaces:
              - "{{ exemptableNamespaces }}"
            logDeniesEnabled: {{ logDeniesEnabled }}
            monitoring:
              backends:
                - "{{ backends }}"
            mutationEnabled: {{ mutationEnabled }}
            referentialRulesEnabled: {{ referentialRulesEnabled }}
            templateLibraryInstalled: {{ templateLibraryInstalled }}
            updateTime: "{{ updateTime }}"
          version: "{{ version }}"
        identityservice:
          authMethods:
            - azureadConfig:
                clientId: "{{ clientId }}"
                clientSecret: "{{ clientSecret }}"
                encryptedClientSecret: "{{ encryptedClientSecret }}"
                groupFormat: "{{ groupFormat }}"
                kubectlRedirectUri: "{{ kubectlRedirectUri }}"
                tenant: "{{ tenant }}"
                userClaim: "{{ userClaim }}"
              googleConfig:
                disable: {{ disable }}
              ldapConfig:
                group:
                  baseDn: "{{ baseDn }}"
                  filter: "{{ filter }}"
                  idAttribute: "{{ idAttribute }}"
                server:
                  certificateAuthorityData: "{{ certificateAuthorityData }}"
                  connectionType: "{{ connectionType }}"
                  host: "{{ host }}"
                serviceAccount:
                  simpleBindCredentials: "{{ simpleBindCredentials }}"
                user:
                  baseDn: "{{ baseDn }}"
                  filter: "{{ filter }}"
                  idAttribute: "{{ idAttribute }}"
                  loginAttribute: "{{ loginAttribute }}"
              name: "{{ name }}"
              oidcConfig:
                certificateAuthorityData: "{{ certificateAuthorityData }}"
                clientId: "{{ clientId }}"
                clientSecret: "{{ clientSecret }}"
                deployCloudConsoleProxy: {{ deployCloudConsoleProxy }}
                enableAccessToken: {{ enableAccessToken }}
                encryptedClientSecret: "{{ encryptedClientSecret }}"
                extraParams: "{{ extraParams }}"
                groupPrefix: "{{ groupPrefix }}"
                groupsClaim: "{{ groupsClaim }}"
                issuerUri: "{{ issuerUri }}"
                kubectlRedirectUri: "{{ kubectlRedirectUri }}"
                scopes: "{{ scopes }}"
                userClaim: "{{ userClaim }}"
                userPrefix: "{{ userPrefix }}"
              proxy: "{{ proxy }}"
              samlConfig:
                attributeMapping: "{{ attributeMapping }}"
                groupPrefix: "{{ groupPrefix }}"
                groupsAttribute: "{{ groupsAttribute }}"
                identityProviderCertificates:
                  - "{{ identityProviderCertificates }}"
                identityProviderId: "{{ identityProviderId }}"
                identityProviderSsoUri: "{{ identityProviderSsoUri }}"
                userAttribute: "{{ userAttribute }}"
                userPrefix: "{{ userPrefix }}"
          identityServiceOptions:
            diagnosticInterface:
              enabled: {{ enabled }}
              expirationTime: "{{ expirationTime }}"
            sessionDuration: "{{ sessionDuration }}"
        origin:
          type: "{{ type }}"
        policycontroller:
          policyControllerHubConfig:
            auditIntervalSeconds: "{{ auditIntervalSeconds }}"
            constraintViolationLimit: "{{ constraintViolationLimit }}"
            deploymentConfigs: "{{ deploymentConfigs }}"
            exemptableNamespaces:
              - "{{ exemptableNamespaces }}"
            installSpec: "{{ installSpec }}"
            logDeniesEnabled: {{ logDeniesEnabled }}
            monitoring:
              backends:
                - "{{ backends }}"
            mutationEnabled: {{ mutationEnabled }}
            policyContent:
              bundles: "{{ bundles }}"
              templateLibrary:
                installation: "{{ installation }}"
            referentialRulesEnabled: {{ referentialRulesEnabled }}
          version: "{{ version }}"
        rbacrolebindingactuation: "{{ rbacrolebindingactuation }}"
        servicemesh:
          configApi: "{{ configApi }}"
          controlPlane: "{{ controlPlane }}"
          defaultChannel: "{{ defaultChannel }}"
          management: "{{ management }}"
        workloadcertificate:
          certificateManagement: "{{ certificateManagement }}"
    - name: feature_id
      value: "{{ feature_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_memberships_features_patch"
    values={[
        { label: 'projects_locations_memberships_features_patch', value: 'projects_locations_memberships_features_patch' }
    ]}
>
<TabItem value="projects_locations_memberships_features_patch">

Updates an existing MembershipFeature.

```sql
UPDATE google.gkehub.features
SET 
data__labels = '{{ labels }}',
data__spec = '{{ spec }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND memberships_id = '{{ memberships_id }}' --required
AND features_id = '{{ features_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND request_id = '{{ request_id}}'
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
    defaultValue="projects_locations_memberships_features_delete"
    values={[
        { label: 'projects_locations_memberships_features_delete', value: 'projects_locations_memberships_features_delete' }
    ]}
>
<TabItem value="projects_locations_memberships_features_delete">

Removes a membershipFeature.

```sql
DELETE FROM google.gkehub.features
WHERE locations_id = '{{ locations_id }}' --required
AND memberships_id = '{{ memberships_id }}' --required
AND features_id = '{{ features_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
