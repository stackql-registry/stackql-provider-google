--- 
title: autoscaling_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - autoscaling_policies
  - dataproc
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the autoscaling_policies resource in the google dataproc service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>autoscaling_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="autoscaling_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.dataproc.autoscaling_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_autoscaling_policies_get"
    values={[
        { label: 'projects_locations_autoscaling_policies_get', value: 'projects_locations_autoscaling_policies_get' },
        { label: 'projects_regions_autoscaling_policies_get', value: 'projects_regions_autoscaling_policies_get' },
        { label: 'projects_locations_autoscaling_policies_list', value: 'projects_locations_autoscaling_policies_list' },
        { label: 'projects_regions_autoscaling_policies_list', value: 'projects_regions_autoscaling_policies_list' }
    ]}
>
<TabItem value="projects_locations_autoscaling_policies_get">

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
    <td>Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/autoscalingPolicies/&#123;policy_id&#125; For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/locations/&#123;location&#125;/autoscalingPolicies/&#123;policy_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="basicAlgorithm" /></td>
    <td><code>object</code></td>
    <td>Basic algorithm for autoscaling. (id: BasicAutoscalingAlgorithm)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the clusters for which this autoscaling policy is to be configured. (CLUSTER_TYPE_UNSPECIFIED, STANDARD, ZERO_SCALE)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryWorkerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes how the autoscaler will operate for secondary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="workerConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Describes how the autoscaler will operate for primary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_get">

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
    <td>Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/autoscalingPolicies/&#123;policy_id&#125; For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/locations/&#123;location&#125;/autoscalingPolicies/&#123;policy_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="basicAlgorithm" /></td>
    <td><code>object</code></td>
    <td>Basic algorithm for autoscaling. (id: BasicAutoscalingAlgorithm)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the clusters for which this autoscaling policy is to be configured. (CLUSTER_TYPE_UNSPECIFIED, STANDARD, ZERO_SCALE)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryWorkerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes how the autoscaler will operate for secondary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="workerConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Describes how the autoscaler will operate for primary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_autoscaling_policies_list">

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
    <td>Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/autoscalingPolicies/&#123;policy_id&#125; For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/locations/&#123;location&#125;/autoscalingPolicies/&#123;policy_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="basicAlgorithm" /></td>
    <td><code>object</code></td>
    <td>Basic algorithm for autoscaling. (id: BasicAutoscalingAlgorithm)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the clusters for which this autoscaling policy is to be configured. (CLUSTER_TYPE_UNSPECIFIED, STANDARD, ZERO_SCALE)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryWorkerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes how the autoscaler will operate for secondary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="workerConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Describes how the autoscaler will operate for primary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_list">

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
    <td>Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/regions/&#123;region&#125;/autoscalingPolicies/&#123;policy_id&#125; For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/&#123;project_id&#125;/locations/&#123;location&#125;/autoscalingPolicies/&#123;policy_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="basicAlgorithm" /></td>
    <td><code>object</code></td>
    <td>Basic algorithm for autoscaling. (id: BasicAutoscalingAlgorithm)</td>
</tr>
<tr>
    <td><CopyableCode code="clusterType" /></td>
    <td><code>string</code></td>
    <td>Optional. The type of the clusters for which this autoscaling policy is to be configured. (CLUSTER_TYPE_UNSPECIFIED, STANDARD, ZERO_SCALE)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.</td>
</tr>
<tr>
    <td><CopyableCode code="secondaryWorkerConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes how the autoscaler will operate for secondary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="workerConfig" /></td>
    <td><code>object</code></td>
    <td>Required. Describes how the autoscaler will operate for primary workers. (id: InstanceGroupAutoscalingPolicyConfig)</td>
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
    <td><a href="#projects_locations_autoscaling_policies_get"><CopyableCode code="projects_locations_autoscaling_policies_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves autoscaling policy.</td>
</tr>
<tr>
    <td><a href="#projects_regions_autoscaling_policies_get"><CopyableCode code="projects_regions_autoscaling_policies_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Retrieves autoscaling policy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_autoscaling_policies_list"><CopyableCode code="projects_locations_autoscaling_policies_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists autoscaling policies in the project.</td>
</tr>
<tr>
    <td><a href="#projects_regions_autoscaling_policies_list"><CopyableCode code="projects_regions_autoscaling_policies_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists autoscaling policies in the project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_autoscaling_policies_create"><CopyableCode code="projects_locations_autoscaling_policies_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates new autoscaling policy.</td>
</tr>
<tr>
    <td><a href="#projects_regions_autoscaling_policies_create"><CopyableCode code="projects_regions_autoscaling_policies_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates new autoscaling policy.</td>
</tr>
<tr>
    <td><a href="#projects_locations_autoscaling_policies_update"><CopyableCode code="projects_locations_autoscaling_policies_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates (replaces) autoscaling policy.Disabled check for update_mask, because all updates will be full replacements.</td>
</tr>
<tr>
    <td><a href="#projects_regions_autoscaling_policies_update"><CopyableCode code="projects_regions_autoscaling_policies_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Updates (replaces) autoscaling policy.Disabled check for update_mask, because all updates will be full replacements.</td>
</tr>
<tr>
    <td><a href="#projects_locations_autoscaling_policies_delete"><CopyableCode code="projects_locations_autoscaling_policies_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an autoscaling policy. It is an error to delete an autoscaling policy that is in use by one or more clusters.</td>
</tr>
<tr>
    <td><a href="#projects_regions_autoscaling_policies_delete"><CopyableCode code="projects_regions_autoscaling_policies_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-regions_id"><code>regions_id</code></a>, <a href="#parameter-autoscaling_policies_id"><code>autoscaling_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes an autoscaling policy. It is an error to delete an autoscaling policy that is in use by one or more clusters.</td>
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
<tr id="parameter-autoscaling_policies_id">
    <td><CopyableCode code="autoscaling_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: autoscalingPoliciesId)</td>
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
<tr id="parameter-regions_id">
    <td><CopyableCode code="regions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: regionsId)</td>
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
    defaultValue="projects_locations_autoscaling_policies_get"
    values={[
        { label: 'projects_locations_autoscaling_policies_get', value: 'projects_locations_autoscaling_policies_get' },
        { label: 'projects_regions_autoscaling_policies_get', value: 'projects_regions_autoscaling_policies_get' },
        { label: 'projects_locations_autoscaling_policies_list', value: 'projects_locations_autoscaling_policies_list' },
        { label: 'projects_regions_autoscaling_policies_list', value: 'projects_regions_autoscaling_policies_list' }
    ]}
>
<TabItem value="projects_locations_autoscaling_policies_get">

Retrieves autoscaling policy.

```sql
SELECT
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
FROM google.dataproc.autoscaling_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_get">

Retrieves autoscaling policy.

```sql
SELECT
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
FROM google.dataproc.autoscaling_policies
WHERE regions_id = '{{ regions_id }}' -- required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_autoscaling_policies_list">

Lists autoscaling policies in the project.

```sql
SELECT
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
FROM google.dataproc.autoscaling_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_list">

Lists autoscaling policies in the project.

```sql
SELECT
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
FROM google.dataproc.autoscaling_policies
WHERE regions_id = '{{ regions_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_autoscaling_policies_create"
    values={[
        { label: 'projects_locations_autoscaling_policies_create', value: 'projects_locations_autoscaling_policies_create' },
        { label: 'projects_regions_autoscaling_policies_create', value: 'projects_regions_autoscaling_policies_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_autoscaling_policies_create">

Creates new autoscaling policy.

```sql
INSERT INTO google.dataproc.autoscaling_policies (
data__basicAlgorithm,
data__clusterType,
data__id,
data__labels,
data__secondaryWorkerConfig,
data__workerConfig,
locations_id,
projectsId
)
SELECT 
'{{ basicAlgorithm }}',
'{{ clusterType }}',
'{{ id }}',
'{{ labels }}',
'{{ secondaryWorkerConfig }}',
'{{ workerConfig }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
;
```
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_create">

Creates new autoscaling policy.

```sql
INSERT INTO google.dataproc.autoscaling_policies (
data__basicAlgorithm,
data__clusterType,
data__id,
data__labels,
data__secondaryWorkerConfig,
data__workerConfig,
regions_id,
projectsId
)
SELECT 
'{{ basicAlgorithm }}',
'{{ clusterType }}',
'{{ id }}',
'{{ labels }}',
'{{ secondaryWorkerConfig }}',
'{{ workerConfig }}',
'{{ regions_id }}',
'{{ projectsId }}'
RETURNING
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: autoscaling_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the autoscaling_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the autoscaling_policies resource.
    - name: regions_id
      value: "{{ regions_id }}"
      description: Required parameter for the autoscaling_policies resource.
    - name: basicAlgorithm
      description: |
        Basic algorithm for autoscaling.
      value:
        cooldownPeriod: "{{ cooldownPeriod }}"
        sparkStandaloneConfig:
          gracefulDecommissionTimeout: "{{ gracefulDecommissionTimeout }}"
          removeOnlyIdleWorkers: {{ removeOnlyIdleWorkers }}
          scaleDownFactor: {{ scaleDownFactor }}
          scaleDownMinWorkerFraction: {{ scaleDownMinWorkerFraction }}
          scaleUpFactor: {{ scaleUpFactor }}
          scaleUpMinWorkerFraction: {{ scaleUpMinWorkerFraction }}
        yarnConfig:
          gracefulDecommissionTimeout: "{{ gracefulDecommissionTimeout }}"
          scaleDownFactor: {{ scaleDownFactor }}
          scaleDownMinWorkerFraction: {{ scaleDownMinWorkerFraction }}
          scaleUpFactor: {{ scaleUpFactor }}
          scaleUpMinWorkerFraction: {{ scaleUpMinWorkerFraction }}
    - name: clusterType
      value: "{{ clusterType }}"
      description: |
        Optional. The type of the clusters for which this autoscaling policy is to be configured.
      valid_values: ['CLUSTER_TYPE_UNSPECIFIED', 'STANDARD', 'ZERO_SCALE']
    - name: id
      value: "{{ id }}"
      description: |
        Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.
    - name: secondaryWorkerConfig
      description: |
        Optional. Describes how the autoscaler will operate for secondary workers.
      value:
        maxInstances: {{ maxInstances }}
        minInstances: {{ minInstances }}
        weight: {{ weight }}
    - name: workerConfig
      description: |
        Required. Describes how the autoscaler will operate for primary workers.
      value:
        maxInstances: {{ maxInstances }}
        minInstances: {{ minInstances }}
        weight: {{ weight }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="projects_locations_autoscaling_policies_update"
    values={[
        { label: 'projects_locations_autoscaling_policies_update', value: 'projects_locations_autoscaling_policies_update' },
        { label: 'projects_regions_autoscaling_policies_update', value: 'projects_regions_autoscaling_policies_update' }
    ]}
>
<TabItem value="projects_locations_autoscaling_policies_update">

Updates (replaces) autoscaling policy.Disabled check for update_mask, because all updates will be full replacements.

```sql
REPLACE google.dataproc.autoscaling_policies
SET 
data__basicAlgorithm = '{{ basicAlgorithm }}',
data__clusterType = '{{ clusterType }}',
data__id = '{{ id }}',
data__labels = '{{ labels }}',
data__secondaryWorkerConfig = '{{ secondaryWorkerConfig }}',
data__workerConfig = '{{ workerConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig;
```
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_update">

Updates (replaces) autoscaling policy.Disabled check for update_mask, because all updates will be full replacements.

```sql
REPLACE google.dataproc.autoscaling_policies
SET 
data__basicAlgorithm = '{{ basicAlgorithm }}',
data__clusterType = '{{ clusterType }}',
data__id = '{{ id }}',
data__labels = '{{ labels }}',
data__secondaryWorkerConfig = '{{ secondaryWorkerConfig }}',
data__workerConfig = '{{ workerConfig }}'
WHERE 
regions_id = '{{ regions_id }}' --required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
RETURNING
id,
name,
basicAlgorithm,
clusterType,
labels,
secondaryWorkerConfig,
workerConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_autoscaling_policies_delete"
    values={[
        { label: 'projects_locations_autoscaling_policies_delete', value: 'projects_locations_autoscaling_policies_delete' },
        { label: 'projects_regions_autoscaling_policies_delete', value: 'projects_regions_autoscaling_policies_delete' }
    ]}
>
<TabItem value="projects_locations_autoscaling_policies_delete">

Deletes an autoscaling policy. It is an error to delete an autoscaling policy that is in use by one or more clusters.

```sql
DELETE FROM google.dataproc.autoscaling_policies
WHERE locations_id = '{{ locations_id }}' --required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_regions_autoscaling_policies_delete">

Deletes an autoscaling policy. It is an error to delete an autoscaling policy that is in use by one or more clusters.

```sql
DELETE FROM google.dataproc.autoscaling_policies
WHERE regions_id = '{{ regions_id }}' --required
AND autoscaling_policies_id = '{{ autoscaling_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
