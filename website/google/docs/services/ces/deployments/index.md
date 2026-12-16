--- 
title: deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - deployments
  - ces
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deployments resource in the google ces service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.ces.deployments" /></td></tr>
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
    <td>Identifier. The resource name of the deployment. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/deployments/&#123;deployment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentRegistryDeployment" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for deploying this deployment to Agent Registry. If present, this deployment will be published to Agent Registry. (id: AgentRegistryDeployment)</td>
</tr>
<tr>
    <td><CopyableCode code="appVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the app version to deploy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/versions/&#123;version&#125;` Use `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/versions/-` to use the draft app.</td>
</tr>
<tr>
    <td><CopyableCode code="channelProfile" /></td>
    <td><code>object</code></td>
    <td>Required. The channel profile used in the deployment. (id: ChannelProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this deployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name of the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag used to ensure the object hasn't changed during a read-modify-write operation. If the etag is empty, the update will overwrite any concurrent changes.</td>
</tr>
<tr>
    <td><CopyableCode code="experimentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Experiment configuration for the deployment. (id: ExperimentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="instagramCredentials" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Ephemeral Instagram credentials required when configuring a Instagram channel profile. (id: InstagramCredentials)</td>
</tr>
<tr>
    <td><CopyableCode code="modality" /></td>
    <td><code>string</code></td>
    <td>Optional. The modality of the deployment. Note: Deployment-level modality override is gated behind an allowlist. Contact the CXAS team to enable this field. (MODALITY_UNSPECIFIED, MODALITY_TEXT, MODALITY_VOICE, MODALITY_VIDEO)</td>
</tr>
<tr>
    <td><CopyableCode code="modelSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Model settings for the deployment. Overrides model settings configured at the app/agent levels. Note: Deployment-level model settings override is gated behind an allowlist. Contact the CXAS team to enable this field. (id: ModelSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this deployment was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="whatsappCredentials" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Ephemeral WhatsApp credentials required when configuring a WhatsApp channel profile. (id: WhatsAppCredentials)</td>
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
    <td>Identifier. The resource name of the deployment. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/deployments/&#123;deployment&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="agentRegistryDeployment" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for deploying this deployment to Agent Registry. If present, this deployment will be published to Agent Registry. (id: AgentRegistryDeployment)</td>
</tr>
<tr>
    <td><CopyableCode code="appVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The resource name of the app version to deploy. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/versions/&#123;version&#125;` Use `projects/&#123;project&#125;/locations/&#123;location&#125;/apps/&#123;app&#125;/versions/-` to use the draft app.</td>
</tr>
<tr>
    <td><CopyableCode code="channelProfile" /></td>
    <td><code>object</code></td>
    <td>Required. The channel profile used in the deployment. (id: ChannelProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this deployment was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. Display name of the deployment.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. Etag used to ensure the object hasn't changed during a read-modify-write operation. If the etag is empty, the update will overwrite any concurrent changes.</td>
</tr>
<tr>
    <td><CopyableCode code="experimentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Experiment configuration for the deployment. (id: ExperimentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="instagramCredentials" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Ephemeral Instagram credentials required when configuring a Instagram channel profile. (id: InstagramCredentials)</td>
</tr>
<tr>
    <td><CopyableCode code="modality" /></td>
    <td><code>string</code></td>
    <td>Optional. The modality of the deployment. Note: Deployment-level modality override is gated behind an allowlist. Contact the CXAS team to enable this field. (MODALITY_UNSPECIFIED, MODALITY_TEXT, MODALITY_VOICE, MODALITY_VIDEO)</td>
</tr>
<tr>
    <td><CopyableCode code="modelSettings" /></td>
    <td><code>object</code></td>
    <td>Optional. Model settings for the deployment. Overrides model settings configured at the app/agent levels. Note: Deployment-level model settings override is gated behind an allowlist. Contact the CXAS team to enable this field. (id: ModelSettings)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this deployment was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="whatsappCredentials" /></td>
    <td><code>object</code></td>
    <td>Optional. Input only. Ephemeral WhatsApp credentials required when configuring a WhatsApp channel profile. (id: WhatsAppCredentials)</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of the specified deployment.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists deployments in the given app.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deployment_id"><code>deployment_id</code></a></td>
    <td>Creates a new deployment in the given app.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified deployment.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-deployments_id"><code>deployments_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes the specified deployment.</td>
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
<tr id="parameter-apps_id">
    <td><CopyableCode code="apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appsId)</td>
</tr>
<tr id="parameter-deployments_id">
    <td><CopyableCode code="deployments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentsId)</td>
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
<tr id="parameter-deployment_id">
    <td><CopyableCode code="deployment_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deploymentId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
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

Gets details of the specified deployment.

```sql
SELECT
name,
agentRegistryDeployment,
appVersion,
channelProfile,
createTime,
displayName,
etag,
experimentConfig,
instagramCredentials,
modality,
modelSettings,
updateTime,
whatsappCredentials
FROM google.ces.deployments
WHERE locations_id = '{{ locations_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND deployments_id = '{{ deployments_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists deployments in the given app.

```sql
SELECT
name,
agentRegistryDeployment,
appVersion,
channelProfile,
createTime,
displayName,
etag,
experimentConfig,
instagramCredentials,
modality,
modelSettings,
updateTime,
whatsappCredentials
FROM google.ces.deployments
WHERE locations_id = '{{ locations_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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

Creates a new deployment in the given app.

```sql
INSERT INTO google.ces.deployments (
data__agentRegistryDeployment,
data__appVersion,
data__channelProfile,
data__displayName,
data__experimentConfig,
data__instagramCredentials,
data__modality,
data__modelSettings,
data__name,
data__whatsappCredentials,
locations_id,
apps_id,
projectsId,
deployment_id
)
SELECT 
'{{ agentRegistryDeployment }}',
'{{ appVersion }}',
'{{ channelProfile }}',
'{{ displayName }}',
'{{ experimentConfig }}',
'{{ instagramCredentials }}',
'{{ modality }}',
'{{ modelSettings }}',
'{{ name }}',
'{{ whatsappCredentials }}',
'{{ locations_id }}',
'{{ apps_id }}',
'{{ projectsId }}',
'{{ deployment_id }}'
RETURNING
name,
agentRegistryDeployment,
appVersion,
channelProfile,
createTime,
displayName,
etag,
experimentConfig,
instagramCredentials,
modality,
modelSettings,
updateTime,
whatsappCredentials
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: deployments
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the deployments resource.
    - name: apps_id
      value: "{{ apps_id }}"
      description: Required parameter for the deployments resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the deployments resource.
    - name: agentRegistryDeployment
      description: |
        Optional. Configuration for deploying this deployment to Agent Registry. If present, this deployment will be published to Agent Registry.
      value:
        agentRegistryServiceName: "{{ agentRegistryServiceName }}"
    - name: appVersion
      value: "{{ appVersion }}"
      description: |
        Optional. The resource name of the app version to deploy. Format: \`projects/{project}/locations/{location}/apps/{app}/versions/{version}\` Use \`projects/{project}/locations/{location}/apps/{app}/versions/-\` to use the draft app.
    - name: channelProfile
      description: |
        Required. The channel profile used in the deployment.
      value:
        channelType: "{{ channelType }}"
        disableBargeInControl: {{ disableBargeInControl }}
        disableDtmf: {{ disableDtmf }}
        googleTelephonyConfig:
          countryCode: {{ countryCode }}
          phoneNumber:
            conversationProfile: "{{ conversationProfile }}"
            name: "{{ name }}"
            phoneNumber: "{{ phoneNumber }}"
          phoneNumberType: "{{ phoneNumberType }}"
          region: "{{ region }}"
        instagramConfig:
          description: "{{ description }}"
          displayName: "{{ displayName }}"
          instagramAccountId: "{{ instagramAccountId }}"
          thumbnailUrl: "{{ thumbnailUrl }}"
        noiseSuppressionLevel: "{{ noiseSuppressionLevel }}"
        personaProperty:
          persona: "{{ persona }}"
        profileId: "{{ profileId }}"
        webWidgetConfig:
          modality: "{{ modality }}"
          securitySettings:
            allowedOrigins:
              - "{{ allowedOrigins }}"
            enableOriginCheck: {{ enableOriginCheck }}
            enablePublicAccess: {{ enablePublicAccess }}
            enableRecaptcha: {{ enableRecaptcha }}
          theme: "{{ theme }}"
          webWidgetTitle: "{{ webWidgetTitle }}"
        whatsappConfig:
          description: "{{ description }}"
          displayName: "{{ displayName }}"
          phoneNumber: "{{ phoneNumber }}"
          phoneNumberId: "{{ phoneNumberId }}"
          thumbnailUrl: "{{ thumbnailUrl }}"
          wabaId: "{{ wabaId }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. Display name of the deployment.
    - name: experimentConfig
      description: |
        Optional. Experiment configuration for the deployment.
      value:
        versionRelease:
          state: "{{ state }}"
          trafficAllocations:
            - appVersion: "{{ appVersion }}"
              id: "{{ id }}"
              trafficPercentage: {{ trafficPercentage }}
    - name: instagramCredentials
      description: |
        Optional. Input only. Ephemeral Instagram credentials required when configuring a Instagram channel profile.
      value:
        authCode: "{{ authCode }}"
        conversationProfileId: "{{ conversationProfileId }}"
    - name: modality
      value: "{{ modality }}"
      description: |
        Optional. The modality of the deployment. Note: Deployment-level modality override is gated behind an allowlist. Contact the CXAS team to enable this field.
      valid_values: ['MODALITY_UNSPECIFIED', 'MODALITY_TEXT', 'MODALITY_VOICE', 'MODALITY_VIDEO']
    - name: modelSettings
      description: |
        Optional. Model settings for the deployment. Overrides model settings configured at the app/agent levels. Note: Deployment-level model settings override is gated behind an allowlist. Contact the CXAS team to enable this field.
      value:
        model: "{{ model }}"
        temperature: {{ temperature }}
        thinkingLevel: "{{ thinkingLevel }}"
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name of the deployment. Format: \`projects/{project}/locations/{location}/apps/{app}/deployments/{deployment}\`
    - name: whatsappCredentials
      description: |
        Optional. Input only. Ephemeral WhatsApp credentials required when configuring a WhatsApp channel profile.
      value:
        authCode: "{{ authCode }}"
        businessAccountId: "{{ businessAccountId }}"
        conversationProfileId: "{{ conversationProfileId }}"
        phoneNumber: "{{ phoneNumber }}"
        pin: "{{ pin }}"
        wabaId: "{{ wabaId }}"
    - name: deployment_id
      value: "{{ deployment_id }}"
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

Updates the specified deployment.

```sql
UPDATE google.ces.deployments
SET 
data__agentRegistryDeployment = '{{ agentRegistryDeployment }}',
data__appVersion = '{{ appVersion }}',
data__channelProfile = '{{ channelProfile }}',
data__displayName = '{{ displayName }}',
data__experimentConfig = '{{ experimentConfig }}',
data__instagramCredentials = '{{ instagramCredentials }}',
data__modality = '{{ modality }}',
data__modelSettings = '{{ modelSettings }}',
data__name = '{{ name }}',
data__whatsappCredentials = '{{ whatsappCredentials }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND apps_id = '{{ apps_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
agentRegistryDeployment,
appVersion,
channelProfile,
createTime,
displayName,
etag,
experimentConfig,
instagramCredentials,
modality,
modelSettings,
updateTime,
whatsappCredentials;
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

Deletes the specified deployment.

```sql
DELETE FROM google.ces.deployments
WHERE locations_id = '{{ locations_id }}' --required
AND apps_id = '{{ apps_id }}' --required
AND deployments_id = '{{ deployments_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
