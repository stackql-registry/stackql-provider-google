--- 
title: notebook_runtime_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - notebook_runtime_templates
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the notebook_runtime_templates resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>notebook_runtime_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="notebook_runtime_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.notebook_runtime_templates" /></td></tr>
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
    <td>The resource name of the NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this NotebookRuntimeTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPersistentDiskSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. The specification of persistent disk attached to the runtime as data disk storage. (id: GoogleCloudAiplatformV1PersistentDiskSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the NotebookRuntimeTemplate. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for the notebook runtime. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="eucConfig" /></td>
    <td><code>object</code></td>
    <td>EUC configuration of the NotebookRuntimeTemplate. (id: GoogleCloudAiplatformV1NotebookEucConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="idleShutdownConfig" /></td>
    <td><code>object</code></td>
    <td>The idle shutdown configuration of NotebookRuntimeTemplate. This config will only be set when idle shutdown is enabled. (id: GoogleCloudAiplatformV1NotebookIdleShutdownConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: This field has no behavior. Use notebook_runtime_type = 'ONE_CLICK' instead. The default template to use if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize the NotebookRuntimeTemplates. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="machineSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The specification of a single machine for the template. (id: GoogleCloudAiplatformV1MachineSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="networkSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Network spec. (id: GoogleCloudAiplatformV1NetworkSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="networkTags" /></td>
    <td><code>array</code></td>
    <td>Optional. The Compute Engine tags to add to runtime (see [Tagging instances](https://cloud.google.com/vpc/docs/add-remove-network-tags)).</td>
</tr>
<tr>
    <td><CopyableCode code="notebookRuntimeType" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The type of the notebook runtime template. (NOTEBOOK_RUNTIME_TYPE_UNSPECIFIED, USER_DEFINED, ONE_CLICK)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationAffinity" /></td>
    <td><code>object</code></td>
    <td>Optional. Reservation Affinity of the notebook runtime template. (id: GoogleCloudAiplatformV1NotebookReservationAffinity)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Deprecated: This field is ignored and the "Vertex AI Notebook Service Account" (service-PROJECT_NUMBER@gcp-sa-aiplatform-vm.iam.gserviceaccount.com) is used for the runtime workload identity. See https://cloud.google.com/iam/docs/service-agents#vertex-ai-notebook-service-account for more details. For NotebookExecutionJob, use NotebookExecutionJob.service_account instead. The service account that the runtime workload runs as. You can use any service account within the same project, but you must have the service account user permission to use the instance. If not specified, the [Compute Engine default service account](https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.</td>
</tr>
<tr>
    <td><CopyableCode code="shieldedVmConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Runtime Shielded VM spec. (id: GoogleCloudAiplatformV1ShieldedVmConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="softwareConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The notebook software configuration of the notebook runtime. (id: GoogleCloudAiplatformV1NotebookSoftwareConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this NotebookRuntimeTemplate was most recently updated.</td>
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
    <td>The resource name of the NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this NotebookRuntimeTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataPersistentDiskSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. The specification of persistent disk attached to the runtime as data disk storage. (id: GoogleCloudAiplatformV1PersistentDiskSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The display name of the NotebookRuntimeTemplate. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for the notebook runtime. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="eucConfig" /></td>
    <td><code>object</code></td>
    <td>EUC configuration of the NotebookRuntimeTemplate. (id: GoogleCloudAiplatformV1NotebookEucConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="idleShutdownConfig" /></td>
    <td><code>object</code></td>
    <td>The idle shutdown configuration of NotebookRuntimeTemplate. This config will only be set when idle shutdown is enabled. (id: GoogleCloudAiplatformV1NotebookIdleShutdownConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="isDefault" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Deprecated: This field has no behavior. Use notebook_runtime_type = 'ONE_CLICK' instead. The default template to use if not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize the NotebookRuntimeTemplates. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.</td>
</tr>
<tr>
    <td><CopyableCode code="machineSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. The specification of a single machine for the template. (id: GoogleCloudAiplatformV1MachineSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="networkSpec" /></td>
    <td><code>object</code></td>
    <td>Optional. Network spec. (id: GoogleCloudAiplatformV1NetworkSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="networkTags" /></td>
    <td><code>array</code></td>
    <td>Optional. The Compute Engine tags to add to runtime (see [Tagging instances](https://cloud.google.com/vpc/docs/add-remove-network-tags)).</td>
</tr>
<tr>
    <td><CopyableCode code="notebookRuntimeType" /></td>
    <td><code>string</code></td>
    <td>Optional. Immutable. The type of the notebook runtime template. (NOTEBOOK_RUNTIME_TYPE_UNSPECIFIED, USER_DEFINED, ONE_CLICK)</td>
</tr>
<tr>
    <td><CopyableCode code="reservationAffinity" /></td>
    <td><code>object</code></td>
    <td>Optional. Reservation Affinity of the notebook runtime template. (id: GoogleCloudAiplatformV1NotebookReservationAffinity)</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>Deprecated: This field is ignored and the "Vertex AI Notebook Service Account" (service-PROJECT_NUMBER@gcp-sa-aiplatform-vm.iam.gserviceaccount.com) is used for the runtime workload identity. See https://cloud.google.com/iam/docs/service-agents#vertex-ai-notebook-service-account for more details. For NotebookExecutionJob, use NotebookExecutionJob.service_account instead. The service account that the runtime workload runs as. You can use any service account within the same project, but you must have the service account user permission to use the instance. If not specified, the [Compute Engine default service account](https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.</td>
</tr>
<tr>
    <td><CopyableCode code="shieldedVmConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Immutable. Runtime Shielded VM spec. (id: GoogleCloudAiplatformV1ShieldedVmConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="softwareConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. The notebook software configuration of the notebook runtime. (id: GoogleCloudAiplatformV1NotebookSoftwareConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this NotebookRuntimeTemplate was most recently updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-notebook_runtime_templates_id"><code>notebook_runtime_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists NotebookRuntimeTemplates in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-notebook_runtime_template_id"><code>notebook_runtime_template_id</code></a></td>
    <td>Creates a NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-notebook_runtime_templates_id"><code>notebook_runtime_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-notebook_runtime_templates_id"><code>notebook_runtime_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a NotebookRuntimeTemplate.</td>
</tr>
<tr>
    <td><a href="#set_default"><CopyableCode code="set_default" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Sets the default NotebookRuntimeTemplate for a Location.</td>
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
<tr id="parameter-notebook_runtime_templates_id">
    <td><CopyableCode code="notebook_runtime_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: notebookRuntimeTemplatesId)</td>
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
<tr id="parameter-notebook_runtime_template_id">
    <td><CopyableCode code="notebook_runtime_template_id" /></td>
    <td><code>string</code></td>
    <td> (wire: notebookRuntimeTemplateId)</td>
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
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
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

Gets a NotebookRuntimeTemplate.

```sql
SELECT
name,
createTime,
dataPersistentDiskSpec,
description,
displayName,
encryptionSpec,
etag,
eucConfig,
idleShutdownConfig,
isDefault,
labels,
machineSpec,
networkSpec,
networkTags,
notebookRuntimeType,
reservationAffinity,
serviceAccount,
shieldedVmConfig,
softwareConfig,
updateTime
FROM google.aiplatform.notebook_runtime_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND notebook_runtime_templates_id = '{{ notebook_runtime_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists NotebookRuntimeTemplates in a Location.

```sql
SELECT
name,
createTime,
dataPersistentDiskSpec,
description,
displayName,
encryptionSpec,
etag,
eucConfig,
idleShutdownConfig,
isDefault,
labels,
machineSpec,
networkSpec,
networkTags,
notebookRuntimeType,
reservationAffinity,
serviceAccount,
shieldedVmConfig,
softwareConfig,
updateTime
FROM google.aiplatform.notebook_runtime_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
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

Creates a NotebookRuntimeTemplate.

```sql
INSERT INTO google.aiplatform.notebook_runtime_templates (
data__dataPersistentDiskSpec,
data__description,
data__displayName,
data__encryptionSpec,
data__etag,
data__eucConfig,
data__idleShutdownConfig,
data__labels,
data__machineSpec,
data__name,
data__networkSpec,
data__networkTags,
data__notebookRuntimeType,
data__reservationAffinity,
data__serviceAccount,
data__shieldedVmConfig,
data__softwareConfig,
locations_id,
projectsId,
notebook_runtime_template_id
)
SELECT 
'{{ dataPersistentDiskSpec }}',
'{{ description }}',
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ etag }}',
'{{ eucConfig }}',
'{{ idleShutdownConfig }}',
'{{ labels }}',
'{{ machineSpec }}',
'{{ name }}',
'{{ networkSpec }}',
'{{ networkTags }}',
'{{ notebookRuntimeType }}',
'{{ reservationAffinity }}',
'{{ serviceAccount }}',
'{{ shieldedVmConfig }}',
'{{ softwareConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ notebook_runtime_template_id }}'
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
- name: notebook_runtime_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the notebook_runtime_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the notebook_runtime_templates resource.
    - name: dataPersistentDiskSpec
      description: |
        Optional. The specification of persistent disk attached to the runtime as data disk storage.
      value:
        diskSizeGb: "{{ diskSizeGb }}"
        diskType: "{{ diskType }}"
    - name: description
      value: "{{ description }}"
      description: |
        The description of the NotebookRuntimeTemplate.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The display name of the NotebookRuntimeTemplate. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: encryptionSpec
      description: |
        Customer-managed encryption key spec for the notebook runtime.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: eucConfig
      description: |
        EUC configuration of the NotebookRuntimeTemplate.
      value:
        bypassActasCheck: {{ bypassActasCheck }}
        eucDisabled: {{ eucDisabled }}
    - name: idleShutdownConfig
      description: |
        The idle shutdown configuration of NotebookRuntimeTemplate. This config will only be set when idle shutdown is enabled.
      value:
        idleShutdownDisabled: {{ idleShutdownDisabled }}
        idleTimeout: "{{ idleTimeout }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels with user-defined metadata to organize the NotebookRuntimeTemplates. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. See https://goo.gl/xmQnxf for more information and examples of labels.
    - name: machineSpec
      description: |
        Optional. Immutable. The specification of a single machine for the template.
      value:
        acceleratorCount: {{ acceleratorCount }}
        acceleratorType: "{{ acceleratorType }}"
        gpuPartitionSize: "{{ gpuPartitionSize }}"
        machineType: "{{ machineType }}"
        reservationAffinity:
          key: "{{ key }}"
          reservationAffinityType: "{{ reservationAffinityType }}"
          values:
            - "{{ values }}"
        tpuTopology: "{{ tpuTopology }}"
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the NotebookRuntimeTemplate.
    - name: networkSpec
      description: |
        Optional. Network spec.
      value:
        enableInternetAccess: {{ enableInternetAccess }}
        network: "{{ network }}"
        subnetwork: "{{ subnetwork }}"
    - name: networkTags
      value:
        - "{{ networkTags }}"
      description: |
        Optional. The Compute Engine tags to add to runtime (see [Tagging instances](https://cloud.google.com/vpc/docs/add-remove-network-tags)).
    - name: notebookRuntimeType
      value: "{{ notebookRuntimeType }}"
      description: |
        Optional. Immutable. The type of the notebook runtime template.
      valid_values: ['NOTEBOOK_RUNTIME_TYPE_UNSPECIFIED', 'USER_DEFINED', 'ONE_CLICK']
    - name: reservationAffinity
      description: |
        Optional. Reservation Affinity of the notebook runtime template.
      value:
        consumeReservationType: "{{ consumeReservationType }}"
        key: "{{ key }}"
        values:
          - "{{ values }}"
    - name: serviceAccount
      value: "{{ serviceAccount }}"
      description: |
        Deprecated: This field is ignored and the "Vertex AI Notebook Service Account" (service-PROJECT_NUMBER@gcp-sa-aiplatform-vm.iam.gserviceaccount.com) is used for the runtime workload identity. See https://cloud.google.com/iam/docs/service-agents#vertex-ai-notebook-service-account for more details. For NotebookExecutionJob, use NotebookExecutionJob.service_account instead. The service account that the runtime workload runs as. You can use any service account within the same project, but you must have the service account user permission to use the instance. If not specified, the [Compute Engine default service account](https://cloud.google.com/compute/docs/access/service-accounts#default_service_account) is used.
    - name: shieldedVmConfig
      description: |
        Optional. Immutable. Runtime Shielded VM spec.
      value:
        enableSecureBoot: {{ enableSecureBoot }}
    - name: softwareConfig
      description: |
        Optional. The notebook software configuration of the notebook runtime.
      value:
        colabImage:
          description: "{{ description }}"
          releaseName: "{{ releaseName }}"
        env:
          - name: "{{ name }}"
            value: "{{ value }}"
        postStartupScriptConfig:
          postStartupScript: "{{ postStartupScript }}"
          postStartupScriptBehavior: "{{ postStartupScriptBehavior }}"
          postStartupScriptUrl: "{{ postStartupScriptUrl }}"
    - name: notebook_runtime_template_id
      value: "{{ notebook_runtime_template_id }}"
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

Updates a NotebookRuntimeTemplate.

```sql
UPDATE google.aiplatform.notebook_runtime_templates
SET 
data__dataPersistentDiskSpec = '{{ dataPersistentDiskSpec }}',
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__etag = '{{ etag }}',
data__eucConfig = '{{ eucConfig }}',
data__idleShutdownConfig = '{{ idleShutdownConfig }}',
data__labels = '{{ labels }}',
data__machineSpec = '{{ machineSpec }}',
data__name = '{{ name }}',
data__networkSpec = '{{ networkSpec }}',
data__networkTags = '{{ networkTags }}',
data__notebookRuntimeType = '{{ notebookRuntimeType }}',
data__reservationAffinity = '{{ reservationAffinity }}',
data__serviceAccount = '{{ serviceAccount }}',
data__shieldedVmConfig = '{{ shieldedVmConfig }}',
data__softwareConfig = '{{ softwareConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND notebook_runtime_templates_id = '{{ notebook_runtime_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataPersistentDiskSpec,
description,
displayName,
encryptionSpec,
etag,
eucConfig,
idleShutdownConfig,
isDefault,
labels,
machineSpec,
networkSpec,
networkTags,
notebookRuntimeType,
reservationAffinity,
serviceAccount,
shieldedVmConfig,
softwareConfig,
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

Deletes a NotebookRuntimeTemplate.

```sql
DELETE FROM google.aiplatform.notebook_runtime_templates
WHERE locations_id = '{{ locations_id }}' --required
AND notebook_runtime_templates_id = '{{ notebook_runtime_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="set_default"
    values={[
        { label: 'set_default', value: 'set_default' }
    ]}
>
<TabItem value="set_default">

Sets the default NotebookRuntimeTemplate for a Location.

```sql
EXEC google.aiplatform.notebook_runtime_templates.set_default 
@locationsId='{{ locationsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"name": "{{ name }}"
}'
;
```
</TabItem>
</Tabs>
