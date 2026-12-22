--- 
title: instances
hide_title: false
hide_table_of_contents: false
keywords:
  - instances
  - apihub
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the instances resource in the google apihub service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>instances</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="instances" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apihub.instances" /></td></tr>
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
    <td>Identifier. The unique name of the plugin instance resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/plugins/&#123;plugin&#125;/instances/&#123;instance&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Required. The action status for the plugin instance.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The additional information for this plugin instance corresponding to the additional config template of the plugin. This information will be sent to plugin hosting service on each call to plugin hosted service. The key will be the config_variable_template.display_name to uniquely identify the config variable.</td>
</tr>
<tr>
    <td><CopyableCode code="authConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The authentication information for this plugin instance. (id: GoogleCloudApihubV1AuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp indicating when the plugin instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name for this plugin instance. Max length is 500 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Error message describing the failure, if any, during Create, Delete or ApplyConfig operation corresponding to the plugin instance.This field will only be populated if the plugin instance is in the ERROR or FAILED state.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceEnvironmentsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The source environment's config present in the gateway instance linked to the plugin instance. The key is the `source_environment` name from the SourceEnvironment message.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. The source project id of the plugin instance. This will be the id of runtime project in case of Google Cloud based plugins and org id in case of non-Google Cloud based plugins. This field will be a required field for Google provided on-ramp plugins.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the plugin instance (e.g., enabled, disabled, provisioning). (STATE_UNSPECIFIED, CREATING, ACTIVE, APPLYING_CONFIG, ERROR, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp indicating when the plugin instance was last updated.</td>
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
    <td>Identifier. The unique name of the plugin instance resource. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/plugins/&#123;plugin&#125;/instances/&#123;instance&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="actions" /></td>
    <td><code>array</code></td>
    <td>Required. The action status for the plugin instance.</td>
</tr>
<tr>
    <td><CopyableCode code="additionalConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The additional information for this plugin instance corresponding to the additional config template of the plugin. This information will be sent to plugin hosting service on each call to plugin hosted service. The key will be the config_variable_template.display_name to uniquely identify the config variable.</td>
</tr>
<tr>
    <td><CopyableCode code="authConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The authentication information for this plugin instance. (id: GoogleCloudApihubV1AuthConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp indicating when the plugin instance was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name for this plugin instance. Max length is 500 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="errorMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. Error message describing the failure, if any, during Create, Delete or ApplyConfig operation corresponding to the plugin instance.This field will only be populated if the plugin instance is in the ERROR or FAILED state.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceEnvironmentsConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The source environment's config present in the gateway instance linked to the plugin instance. The key is the `source_environment` name from the SourceEnvironment message.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceProjectId" /></td>
    <td><code>string</code></td>
    <td>Optional. The source project id of the plugin instance. This will be the id of runtime project in case of Google Cloud based plugins and org id in case of non-Google Cloud based plugins. This field will be a required field for Google provided on-ramp plugins.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The current state of the plugin instance (e.g., enabled, disabled, provisioning). (STATE_UNSPECIFIED, CREATING, ACTIVE, APPLYING_CONFIG, ERROR, FAILED, DELETING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp indicating when the plugin instance was last updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get an API Hub plugin instance.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all the plugins in a given project and location. `-` can be used as wildcard value for &#123;plugin_id&#125;</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-plugin_instance_id"><code>plugin_instance_id</code></a></td>
    <td>Creates a Plugin instance in the API hub.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a plugin instance in the API hub. The following fields in the plugin_instance can be updated currently: * display_name * schedule_cron_expression The update_mask should be used to specify the fields being updated. To update the auth_config and additional_config of the plugin instance, use the ApplyPluginInstanceConfig method.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-plugins_id"><code>plugins_id</code></a>, <a href="#parameter-instances_id"><code>instances_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a plugin instance in the API hub.</td>
</tr>
<tr>
    <td><a href="#disable_action"><CopyableCode code="disable_action" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-pluginsId"><code>pluginsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disables a plugin instance in the API hub.</td>
</tr>
<tr>
    <td><a href="#enable_action"><CopyableCode code="enable_action" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-pluginsId"><code>pluginsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enables a plugin instance in the API hub.</td>
</tr>
<tr>
    <td><a href="#execute_action"><CopyableCode code="execute_action" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-pluginsId"><code>pluginsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Executes a plugin instance in the API hub.</td>
</tr>
<tr>
    <td><a href="#manage_source_data"><CopyableCode code="manage_source_data" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-pluginsId"><code>pluginsId</code></a>, <a href="#parameter-instancesId"><code>instancesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Manages data for a given plugin instance.</td>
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
<tr id="parameter-instancesId">
    <td><CopyableCode code="instancesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-instances_id">
    <td><CopyableCode code="instances_id" /></td>
    <td><code>string</code></td>
    <td> (wire: instancesId)</td>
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
<tr id="parameter-pluginsId">
    <td><CopyableCode code="pluginsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-plugins_id">
    <td><CopyableCode code="plugins_id" /></td>
    <td><code>string</code></td>
    <td> (wire: pluginsId)</td>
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
<tr id="parameter-plugin_instance_id">
    <td><CopyableCode code="plugin_instance_id" /></td>
    <td><code>string</code></td>
    <td> (wire: pluginInstanceId)</td>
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

Get an API Hub plugin instance.

```sql
SELECT
name,
actions,
additionalConfig,
authConfig,
createTime,
displayName,
errorMessage,
sourceEnvironmentsConfig,
sourceProjectId,
state,
updateTime
FROM google.apihub.instances
WHERE locations_id = '{{ locations_id }}' -- required
AND plugins_id = '{{ plugins_id }}' -- required
AND instances_id = '{{ instances_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List all the plugins in a given project and location. `-` can be used as wildcard value for &#123;plugin_id&#125;

```sql
SELECT
name,
actions,
additionalConfig,
authConfig,
createTime,
displayName,
errorMessage,
sourceEnvironmentsConfig,
sourceProjectId,
state,
updateTime
FROM google.apihub.instances
WHERE locations_id = '{{ locations_id }}' -- required
AND plugins_id = '{{ plugins_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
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
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Plugin instance in the API hub.

```sql
INSERT INTO google.apihub.instances (
data__actions,
data__additionalConfig,
data__authConfig,
data__displayName,
data__name,
data__sourceEnvironmentsConfig,
data__sourceProjectId,
locations_id,
plugins_id,
projectsId,
plugin_instance_id
)
SELECT 
'{{ actions }}',
'{{ additionalConfig }}',
'{{ authConfig }}',
'{{ displayName }}',
'{{ name }}',
'{{ sourceEnvironmentsConfig }}',
'{{ sourceProjectId }}',
'{{ locations_id }}',
'{{ plugins_id }}',
'{{ projectsId }}',
'{{ plugin_instance_id }}'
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
- name: instances
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the instances resource.
    - name: plugins_id
      value: "{{ plugins_id }}"
      description: Required parameter for the instances resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the instances resource.
    - name: actions
      description: |
        Required. The action status for the plugin instance.
      value:
        - actionId: "{{ actionId }}"
          curationConfig:
            curationType: "{{ curationType }}"
            customCuration:
              curation: "{{ curation }}"
          hubInstanceAction:
            currentExecutionState: "{{ currentExecutionState }}"
            lastExecution:
              endTime: "{{ endTime }}"
              errorMessage: "{{ errorMessage }}"
              result: "{{ result }}"
              resultMetadata: "{{ resultMetadata }}"
              startTime: "{{ startTime }}"
          resourceConfig:
            actionType: "{{ actionType }}"
            pubsubTopic: "{{ pubsubTopic }}"
          scheduleCronExpression: "{{ scheduleCronExpression }}"
          scheduleTimeZone: "{{ scheduleTimeZone }}"
          serviceAccount: "{{ serviceAccount }}"
          state: "{{ state }}"
    - name: additionalConfig
      value: "{{ additionalConfig }}"
      description: |
        Optional. The additional information for this plugin instance corresponding to the additional config template of the plugin. This information will be sent to plugin hosting service on each call to plugin hosted service. The key will be the config_variable_template.display_name to uniquely identify the config variable.
    - name: authConfig
      description: |
        Optional. The authentication information for this plugin instance.
      value:
        apiKeyConfig:
          apiKey:
            secretVersion: "{{ secretVersion }}"
          httpElementLocation: "{{ httpElementLocation }}"
          name: "{{ name }}"
        authType: "{{ authType }}"
        googleServiceAccountConfig:
          serviceAccount: "{{ serviceAccount }}"
        oauth2ClientCredentialsConfig:
          clientId: "{{ clientId }}"
          clientSecret:
            secretVersion: "{{ secretVersion }}"
        userPasswordConfig:
          password:
            secretVersion: "{{ secretVersion }}"
          username: "{{ username }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name for this plugin instance. Max length is 500 characters.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The unique name of the plugin instance resource. Format: \`projects/{project}/locations/{location}/plugins/{plugin}/instances/{instance}\`
    - name: sourceEnvironmentsConfig
      value: "{{ sourceEnvironmentsConfig }}"
      description: |
        Optional. The source environment's config present in the gateway instance linked to the plugin instance. The key is the \`source_environment\` name from the SourceEnvironment message.
    - name: sourceProjectId
      value: "{{ sourceProjectId }}"
      description: |
        Optional. The source project id of the plugin instance. This will be the id of runtime project in case of Google Cloud based plugins and org id in case of non-Google Cloud based plugins. This field will be a required field for Google provided on-ramp plugins.
    - name: plugin_instance_id
      value: "{{ plugin_instance_id }}"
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

Updates a plugin instance in the API hub. The following fields in the plugin_instance can be updated currently: * display_name * schedule_cron_expression The update_mask should be used to specify the fields being updated. To update the auth_config and additional_config of the plugin instance, use the ApplyPluginInstanceConfig method.

```sql
UPDATE google.apihub.instances
SET 
data__actions = '{{ actions }}',
data__additionalConfig = '{{ additionalConfig }}',
data__authConfig = '{{ authConfig }}',
data__displayName = '{{ displayName }}',
data__name = '{{ name }}',
data__sourceEnvironmentsConfig = '{{ sourceEnvironmentsConfig }}',
data__sourceProjectId = '{{ sourceProjectId }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND plugins_id = '{{ plugins_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
actions,
additionalConfig,
authConfig,
createTime,
displayName,
errorMessage,
sourceEnvironmentsConfig,
sourceProjectId,
state,
updateTime;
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

Deletes a plugin instance in the API hub.

```sql
DELETE FROM google.apihub.instances
WHERE locations_id = '{{ locations_id }}' --required
AND plugins_id = '{{ plugins_id }}' --required
AND instances_id = '{{ instances_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="disable_action"
    values={[
        { label: 'disable_action', value: 'disable_action' },
        { label: 'enable_action', value: 'enable_action' },
        { label: 'execute_action', value: 'execute_action' },
        { label: 'manage_source_data', value: 'manage_source_data' }
    ]}
>
<TabItem value="disable_action">

Disables a plugin instance in the API hub.

```sql
EXEC google.apihub.instances.disable_action 
@locationsId='{{ locationsId }}' --required, 
@pluginsId='{{ pluginsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"actionId": "{{ actionId }}"
}'
;
```
</TabItem>
<TabItem value="enable_action">

Enables a plugin instance in the API hub.

```sql
EXEC google.apihub.instances.enable_action 
@locationsId='{{ locationsId }}' --required, 
@pluginsId='{{ pluginsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"actionId": "{{ actionId }}"
}'
;
```
</TabItem>
<TabItem value="execute_action">

Executes a plugin instance in the API hub.

```sql
EXEC google.apihub.instances.execute_action 
@locationsId='{{ locationsId }}' --required, 
@pluginsId='{{ pluginsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"actionExecutionDetail": "{{ actionExecutionDetail }}"
}'
;
```
</TabItem>
<TabItem value="manage_source_data">

Manages data for a given plugin instance.

```sql
EXEC google.apihub.instances.manage_source_data 
@locationsId='{{ locationsId }}' --required, 
@pluginsId='{{ pluginsId }}' --required, 
@instancesId='{{ instancesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"action": "{{ action }}", 
"data": "{{ data }}", 
"dataType": "{{ dataType }}", 
"relativePath": "{{ relativePath }}"
}'
;
```
</TabItem>
</Tabs>
