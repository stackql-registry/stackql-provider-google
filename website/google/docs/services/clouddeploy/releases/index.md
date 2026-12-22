--- 
title: releases
hide_title: false
hide_table_of_contents: false
keywords:
  - releases
  - clouddeploy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the releases resource in the google clouddeploy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>releases</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="releases" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouddeploy.releases" /></td></tr>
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
    <td>Identifier. Name of the `Release`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;`. The `release` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="abandoned" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this is an abandoned release.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="buildArtifacts" /></td>
    <td><code>array</code></td>
    <td>Optional. List of artifacts to pass through to Skaffold command.</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>Output only. Information around the state of the Release. (id: ReleaseCondition)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Release` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customTargetTypeSnapshots" /></td>
    <td><code>array</code></td>
    <td>Output only. Snapshot of the custom target types referenced by the targets taken at release creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="deliveryPipelineSnapshot" /></td>
    <td><code>object</code></td>
    <td>A `DeliveryPipeline` resource in the Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress. (id: DeliveryPipeline)</td>
</tr>
<tr>
    <td><CopyableCode code="deployParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. The deploy parameters to use for all targets in this release.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `Release`. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="renderEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the render completed.</td>
</tr>
<tr>
    <td><CopyableCode code="renderStartTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the render began.</td>
</tr>
<tr>
    <td><CopyableCode code="renderState" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the render operation. (RENDER_STATE_UNSPECIFIED, SUCCEEDED, FAILED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldConfigPath" /></td>
    <td><code>string</code></td>
    <td>Optional. Filepath of the Skaffold config inside of the config URI.</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldConfigUri" /></td>
    <td><code>string</code></td>
    <td>Optional. Cloud Storage URI of tar.gz archive containing Skaffold configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="targetArtifacts" /></td>
    <td><code>object</code></td>
    <td>Output only. Map from target ID to the target artifacts created during the render operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetRenders" /></td>
    <td><code>object</code></td>
    <td>Output only. Map from target ID to details of the render operation for that target.</td>
</tr>
<tr>
    <td><CopyableCode code="targetSnapshots" /></td>
    <td><code>array</code></td>
    <td>Output only. Snapshot of the targets taken at release creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="toolVersions" /></td>
    <td><code>object</code></td>
    <td>Optional. The tool versions to use for this release and all subsequent operations involving this release. If unset, tool versions are frozen when the release is created. (id: ToolVersions)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `Release`.</td>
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
    <td>Identifier. Name of the `Release`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deliveryPipelines/&#123;deliveryPipeline&#125;/releases/&#123;release&#125;`. The `release` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="abandoned" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Indicates whether this is an abandoned release.</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.</td>
</tr>
<tr>
    <td><CopyableCode code="buildArtifacts" /></td>
    <td><code>array</code></td>
    <td>Optional. List of artifacts to pass through to Skaffold command.</td>
</tr>
<tr>
    <td><CopyableCode code="condition" /></td>
    <td><code>object</code></td>
    <td>Output only. Information around the state of the Release. (id: ReleaseCondition)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the `Release` was created.</td>
</tr>
<tr>
    <td><CopyableCode code="customTargetTypeSnapshots" /></td>
    <td><code>array</code></td>
    <td>Output only. Snapshot of the custom target types referenced by the targets taken at release creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="deliveryPipelineSnapshot" /></td>
    <td><code>object</code></td>
    <td>A `DeliveryPipeline` resource in the Cloud Deploy API. A `DeliveryPipeline` defines a pipeline through which a Skaffold configuration can progress. (id: DeliveryPipeline)</td>
</tr>
<tr>
    <td><CopyableCode code="deployParameters" /></td>
    <td><code>object</code></td>
    <td>Optional. The deploy parameters to use for all targets in this release.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `Release`. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="renderEndTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the render completed.</td>
</tr>
<tr>
    <td><CopyableCode code="renderStartTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the render began.</td>
</tr>
<tr>
    <td><CopyableCode code="renderState" /></td>
    <td><code>string</code></td>
    <td>Output only. Current state of the render operation. (RENDER_STATE_UNSPECIFIED, SUCCEEDED, FAILED, IN_PROGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldConfigPath" /></td>
    <td><code>string</code></td>
    <td>Optional. Filepath of the Skaffold config inside of the config URI.</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldConfigUri" /></td>
    <td><code>string</code></td>
    <td>Optional. Cloud Storage URI of tar.gz archive containing Skaffold configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="skaffoldVersion" /></td>
    <td><code>string</code></td>
    <td>Optional. The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.</td>
</tr>
<tr>
    <td><CopyableCode code="targetArtifacts" /></td>
    <td><code>object</code></td>
    <td>Output only. Map from target ID to the target artifacts created during the render operation.</td>
</tr>
<tr>
    <td><CopyableCode code="targetRenders" /></td>
    <td><code>object</code></td>
    <td>Output only. Map from target ID to details of the render operation for that target.</td>
</tr>
<tr>
    <td><CopyableCode code="targetSnapshots" /></td>
    <td><code>array</code></td>
    <td>Output only. Snapshot of the targets taken at release creation time.</td>
</tr>
<tr>
    <td><CopyableCode code="toolVersions" /></td>
    <td><code>object</code></td>
    <td>Optional. The tool versions to use for this release and all subsequent operations involving this release. If unset, tool versions are frozen when the release is created. (id: ToolVersions)</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `Release`.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single Release.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Releases in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-delivery_pipelines_id"><code>delivery_pipelines_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-override_deploy_policy"><code>override_deploy_policy</code></a>, <a href="#parameter-release_id"><code>release_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new Release in a given project and location.</td>
</tr>
<tr>
    <td><a href="#abandon"><CopyableCode code="abandon" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-deliveryPipelinesId"><code>deliveryPipelinesId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Abandons a Release in the Delivery Pipeline.</td>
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
<tr id="parameter-deliveryPipelinesId">
    <td><CopyableCode code="deliveryPipelinesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-delivery_pipelines_id">
    <td><CopyableCode code="delivery_pipelines_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deliveryPipelinesId)</td>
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
<tr id="parameter-releasesId">
    <td><CopyableCode code="releasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-releases_id">
    <td><CopyableCode code="releases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: releasesId)</td>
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
<tr id="parameter-override_deploy_policy">
    <td><CopyableCode code="override_deploy_policy" /></td>
    <td><code>string</code></td>
    <td> (wire: overrideDeployPolicy)</td>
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
<tr id="parameter-release_id">
    <td><CopyableCode code="release_id" /></td>
    <td><code>string</code></td>
    <td> (wire: releaseId)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Gets details of a single Release.

```sql
SELECT
name,
abandoned,
annotations,
buildArtifacts,
condition,
createTime,
customTargetTypeSnapshots,
deliveryPipelineSnapshot,
deployParameters,
description,
etag,
labels,
renderEndTime,
renderStartTime,
renderState,
skaffoldConfigPath,
skaffoldConfigUri,
skaffoldVersion,
targetArtifacts,
targetRenders,
targetSnapshots,
toolVersions,
uid
FROM google.clouddeploy.releases
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Releases in a given project and location.

```sql
SELECT
name,
abandoned,
annotations,
buildArtifacts,
condition,
createTime,
customTargetTypeSnapshots,
deliveryPipelineSnapshot,
deployParameters,
description,
etag,
labels,
renderEndTime,
renderStartTime,
renderState,
skaffoldConfigPath,
skaffoldConfigUri,
skaffoldVersion,
targetArtifacts,
targetRenders,
targetSnapshots,
toolVersions,
uid
FROM google.clouddeploy.releases
WHERE locations_id = '{{ locations_id }}' -- required
AND delivery_pipelines_id = '{{ delivery_pipelines_id }}' -- required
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

Creates a new Release in a given project and location.

```sql
INSERT INTO google.clouddeploy.releases (
data__annotations,
data__buildArtifacts,
data__deployParameters,
data__description,
data__etag,
data__labels,
data__name,
data__skaffoldConfigPath,
data__skaffoldConfigUri,
data__skaffoldVersion,
data__toolVersions,
locations_id,
delivery_pipelines_id,
projectsId,
override_deploy_policy,
release_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ buildArtifacts }}',
'{{ deployParameters }}',
'{{ description }}',
'{{ etag }}',
'{{ labels }}',
'{{ name }}',
'{{ skaffoldConfigPath }}',
'{{ skaffoldConfigUri }}',
'{{ skaffoldVersion }}',
'{{ toolVersions }}',
'{{ locations_id }}',
'{{ delivery_pipelines_id }}',
'{{ projectsId }}',
'{{ override_deploy_policy }}',
'{{ release_id }}',
'{{ request_id }}',
'{{ validate_only }}'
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
- name: releases
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the releases resource.
    - name: delivery_pipelines_id
      value: "{{ delivery_pipelines_id }}"
      description: Required parameter for the releases resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the releases resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.
    - name: buildArtifacts
      description: |
        Optional. List of artifacts to pass through to Skaffold command.
      value:
        - image: "{{ image }}"
          tag: "{{ tag }}"
    - name: deployParameters
      value: "{{ deployParameters }}"
      description: |
        Optional. The deploy parameters to use for all targets in this release.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the \`Release\`. Max length is 255 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the \`Release\`. Format is \`projects/{project}/locations/{location}/deliveryPipelines/{deliveryPipeline}/releases/{release}\`. The \`release\` component must match \`[a-z]([a-z0-9-]{0,61}[a-z0-9])?\`
    - name: skaffoldConfigPath
      value: "{{ skaffoldConfigPath }}"
      description: |
        Optional. Filepath of the Skaffold config inside of the config URI.
    - name: skaffoldConfigUri
      value: "{{ skaffoldConfigUri }}"
      description: |
        Optional. Cloud Storage URI of tar.gz archive containing Skaffold configuration.
    - name: skaffoldVersion
      value: "{{ skaffoldVersion }}"
      description: |
        Optional. The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.
    - name: toolVersions
      description: |
        Optional. The tool versions to use for this release and all subsequent operations involving this release. If unset, tool versions are frozen when the release is created.
      value:
        docker: "{{ docker }}"
        helm: "{{ helm }}"
        kpt: "{{ kpt }}"
        kubectl: "{{ kubectl }}"
        kustomize: "{{ kustomize }}"
        skaffold: "{{ skaffold }}"
    - name: override_deploy_policy
      value: "{{ override_deploy_policy }}"
    - name: release_id
      value: "{{ release_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="abandon"
    values={[
        { label: 'abandon', value: 'abandon' }
    ]}
>
<TabItem value="abandon">

Abandons a Release in the Delivery Pipeline.

```sql
EXEC google.clouddeploy.releases.abandon 
@locationsId='{{ locationsId }}' --required, 
@deliveryPipelinesId='{{ deliveryPipelinesId }}' --required, 
@releasesId='{{ releasesId }}' --required, 
@projectsId='{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
