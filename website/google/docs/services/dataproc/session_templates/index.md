--- 
title: session_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - session_templates
  - dataproc
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the session_templates resource in the google dataproc service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>session_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="session_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataproc.session_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_session_templates_get"
    values={[
        { label: 'projects_locations_session_templates_get', value: 'projects_locations_session_templates_get' },
        { label: 'projects_locations_session_templates_list', value: 'projects_locations_session_templates_list' }
    ]}
>
<TabItem value="projects_locations_session_templates_get">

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
    <td>Required. Identifier. The resource name of the session template.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the template was created.</td>
</tr>
<tr>
    <td><CopyableCode code="creator" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user who created the template.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Brief description of the template.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-friendly display name for the session template. Can be up to 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Environment configuration for session execution. (id: EnvironmentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="jupyterSession" /></td>
    <td><code>object</code></td>
    <td>Optional. Jupyter session config. (id: JupyterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels to associate with sessions created using this template. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty, but, if present, must contain 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a session.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Runtime configuration for session execution. (id: RuntimeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sparkConnectSession" /></td>
    <td><code>object</code></td>
    <td>Optional. Spark connect session config. (id: SparkConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the template was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="uuid" /></td>
    <td><code>string</code></td>
    <td>Output only. A session template UUID (Unique Universal Identifier). The service generates this value when it creates the session template.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_session_templates_list">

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
    <td>Required. Identifier. The resource name of the session template.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the template was created.</td>
</tr>
<tr>
    <td><CopyableCode code="creator" /></td>
    <td><code>string</code></td>
    <td>Output only. The email address of the user who created the template.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Brief description of the template.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Optional. User-friendly display name for the session template. Can be up to 63 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="environmentConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Environment configuration for session execution. (id: EnvironmentConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="jupyterSession" /></td>
    <td><code>object</code></td>
    <td>Optional. Jupyter session config. (id: JupyterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels to associate with sessions created using this template. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty, but, if present, must contain 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a session.</td>
</tr>
<tr>
    <td><CopyableCode code="runtimeConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Runtime configuration for session execution. (id: RuntimeConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="sparkConnectSession" /></td>
    <td><code>object</code></td>
    <td>Optional. Spark connect session config. (id: SparkConnectConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the template was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="uuid" /></td>
    <td><code>string</code></td>
    <td>Output only. A session template UUID (Unique Universal Identifier). The service generates this value when it creates the session template.</td>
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
    <td><a href="#projects_locations_session_templates_get"><CopyableCode code="projects_locations_session_templates_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-session_templates_id"><code>session_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the resource representation for a session template.</td>
</tr>
<tr>
    <td><a href="#projects_locations_session_templates_list"><CopyableCode code="projects_locations_session_templates_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists session templates.</td>
</tr>
<tr>
    <td><a href="#projects_locations_session_templates_create"><CopyableCode code="projects_locations_session_templates_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Create a session template synchronously.</td>
</tr>
<tr>
    <td><a href="#projects_locations_session_templates_patch"><CopyableCode code="projects_locations_session_templates_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-session_templates_id"><code>session_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates the session template synchronously.</td>
</tr>
<tr>
    <td><a href="#projects_locations_session_templates_delete"><CopyableCode code="projects_locations_session_templates_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-session_templates_id"><code>session_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a session template.</td>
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
<tr id="parameter-session_templates_id">
    <td><CopyableCode code="session_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sessionTemplatesId)</td>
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
    defaultValue="projects_locations_session_templates_get"
    values={[
        { label: 'projects_locations_session_templates_get', value: 'projects_locations_session_templates_get' },
        { label: 'projects_locations_session_templates_list', value: 'projects_locations_session_templates_list' }
    ]}
>
<TabItem value="projects_locations_session_templates_get">

Gets the resource representation for a session template.

```sql
SELECT
name,
createTime,
creator,
description,
displayName,
environmentConfig,
jupyterSession,
labels,
runtimeConfig,
sparkConnectSession,
updateTime,
uuid
FROM google.dataproc.session_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND session_templates_id = '{{ session_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_session_templates_list">

Lists session templates.

```sql
SELECT
name,
createTime,
creator,
description,
displayName,
environmentConfig,
jupyterSession,
labels,
runtimeConfig,
sparkConnectSession,
updateTime,
uuid
FROM google.dataproc.session_templates
WHERE locations_id = '{{ locations_id }}' -- required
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
    defaultValue="projects_locations_session_templates_create"
    values={[
        { label: 'projects_locations_session_templates_create', value: 'projects_locations_session_templates_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_session_templates_create">

Create a session template synchronously.

```sql
INSERT INTO google.dataproc.session_templates (
data__description,
data__displayName,
data__environmentConfig,
data__jupyterSession,
data__labels,
data__name,
data__runtimeConfig,
data__sparkConnectSession,
locations_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ environmentConfig }}',
'{{ jupyterSession }}',
'{{ labels }}',
'{{ name }}',
'{{ runtimeConfig }}',
'{{ sparkConnectSession }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
createTime,
creator,
description,
displayName,
environmentConfig,
jupyterSession,
labels,
runtimeConfig,
sparkConnectSession,
updateTime,
uuid
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: session_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the session_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the session_templates resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Brief description of the template.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Optional. User-friendly display name for the session template. Can be up to 63 characters.
    - name: environmentConfig
      description: |
        Optional. Environment configuration for session execution.
      value:
        executionConfig:
          authenticationConfig:
            userWorkloadAuthenticationType: "{{ userWorkloadAuthenticationType }}"
          idleTtl: "{{ idleTtl }}"
          kmsKey: "{{ kmsKey }}"
          networkTags:
            - "{{ networkTags }}"
          networkUri: "{{ networkUri }}"
          resourceManagerTags: "{{ resourceManagerTags }}"
          serviceAccount: "{{ serviceAccount }}"
          stagingBucket: "{{ stagingBucket }}"
          subnetworkUri: "{{ subnetworkUri }}"
          ttl: "{{ ttl }}"
        peripheralsConfig:
          metastoreService: "{{ metastoreService }}"
          sparkHistoryServerConfig:
            dataprocCluster: "{{ dataprocCluster }}"
    - name: jupyterSession
      description: |
        Optional. Jupyter session config.
      value:
        displayName: "{{ displayName }}"
        kernel: "{{ kernel }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels to associate with sessions created using this template. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty, but, if present, must contain 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a session.
    - name: name
      value: "{{ name }}"
      description: |
        Required. Identifier. The resource name of the session template.
    - name: runtimeConfig
      description: |
        Optional. Runtime configuration for session execution.
      value:
        autotuningConfig:
          scenarios:
            - "{{ scenarios }}"
        cohort: "{{ cohort }}"
        containerImage: "{{ containerImage }}"
        properties: "{{ properties }}"
        repositoryConfig:
          pypiRepositoryConfig:
            pypiRepository: "{{ pypiRepository }}"
        version: "{{ version }}"
    - name: sparkConnectSession
      value: "{{ sparkConnectSession }}"
      description: |
        Optional. Spark connect session config.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_session_templates_patch"
    values={[
        { label: 'projects_locations_session_templates_patch', value: 'projects_locations_session_templates_patch' }
    ]}
>
<TabItem value="projects_locations_session_templates_patch">

Updates the session template synchronously.

```sql
UPDATE google.dataproc.session_templates
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__environmentConfig = '{{ environmentConfig }}',
data__jupyterSession = '{{ jupyterSession }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__runtimeConfig = '{{ runtimeConfig }}',
data__sparkConnectSession = '{{ sparkConnectSession }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND session_templates_id = '{{ session_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
name,
createTime,
creator,
description,
displayName,
environmentConfig,
jupyterSession,
labels,
runtimeConfig,
sparkConnectSession,
updateTime,
uuid;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_session_templates_delete"
    values={[
        { label: 'projects_locations_session_templates_delete', value: 'projects_locations_session_templates_delete' }
    ]}
>
<TabItem value="projects_locations_session_templates_delete">

Deletes a session template.

```sql
DELETE FROM google.dataproc.session_templates
WHERE locations_id = '{{ locations_id }}' --required
AND session_templates_id = '{{ session_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
