--- 
title: commitments
hide_title: false
hide_table_of_contents: false
keywords:
  - commitments
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the commitments resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>commitments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="commitments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.commitments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the commitment. You must specify a name when you purchase the commitment. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="autoRenew" /></td>
    <td><code>boolean</code></td>
    <td>Specifies whether to automatically renew the commitment at the end of its current term. The default value is false. If you set the field to true, each time your commitment reaches the end of its term, Compute Engine automatically renews it for another term. You can update this field anytime before the commitment expires. For example, if the commitment is set to expire at 12 AM UTC-8 on January 3, 2027, you can update this field until 11:59 PM UTC-8 on January 2, 2027.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>The category of the commitment; specifies whether the commitment is for hardware or software resources. Category MACHINE specifies that you are committing to hardware machine resources such asVCPU or MEMORY, listed in resources. Category LICENSE specifies that you are committing to software licenses, listed in licenseResources. Note that if you specify MACHINE commitments, then you must also specify a type to indicate the machine series of the hardware resource that you are committing to. (CATEGORY_UNSPECIFIED, LICENSE, MACHINE)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="customEndTimestamp" /></td>
    <td><code>string</code></td>
    <td>[Input Only] Optional, specifies the requested commitment end time inRFC3339 text format. Use this option when the desired commitment's end date is later than the start date + term duration.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of the commitment. You can provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="endTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Commitment end time inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="existingReservations" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#commitment for commitments. (default: compute#commitment)</td>
</tr>
<tr>
    <td><CopyableCode code="licenseResource" /></td>
    <td><code>object</code></td>
    <td>The license specification required as part of a license commitment. (id: LicenseResourceCommitment)</td>
</tr>
<tr>
    <td><CopyableCode code="mergeSourceCommitments" /></td>
    <td><code>array</code></td>
    <td>The list of source commitments that you are merging to create the new merged commitment. For more information, see Merging commitments.</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. Additional params passed with the request, but not persisted as part of resource payload. (id: CommitmentParams)</td>
</tr>
<tr>
    <td><CopyableCode code="plan" /></td>
    <td><code>string</code></td>
    <td>The minimum time duration that you commit to purchasing resources. The plan that you choose determines the preset term length of the commitment (which is 1 year or 3 years) and affects the discount rate that you receive for your resources. Committing to a longer time duration typically gives you a higher discount rate. The supported values for this field are TWELVE_MONTH (1 year), andTHIRTY_SIX_MONTH (3 years). (INVALID, THIRTY_SIX_MONTH, TWELVE_MONTH)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] URL of the region where the commitment and committed resources are located.</td>
</tr>
<tr>
    <td><CopyableCode code="reservations" /></td>
    <td><code>array</code></td>
    <td>The list of new reservations that you want to create and attach to this commitment.  You must attach reservations to your commitment if your commitment specifies any GPUs or Local SSD disks. For more information, see  Attach reservations to resource-based commitments.  Specify this property only if you want to create new reservations to attach. To attach existing reservations, specify theexistingReservations property instead.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. [Output Only] Status information for Commitment resource. (id: CommitmentResourceStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="resources" /></td>
    <td><code>array</code></td>
    <td>The list of all the hardware resources, with their types and amounts, that you want to commit to. Specify as a separate entry in the list for each individual resource type.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="splitSourceCommitment" /></td>
    <td><code>string</code></td>
    <td>The source commitment from which you are transferring resources to create the new split commitment. For more information, see  Split commitments.</td>
</tr>
<tr>
    <td><CopyableCode code="startTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Commitment start time inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Status of the commitment with regards to eventual expiration (each commitment has an end date defined). Status can be one of the following values: NOT_YET_ACTIVE, ACTIVE, orEXPIRED. (ACTIVE, CANCELLED, CREATING, EXPIRED, NOT_YET_ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="statusMessage" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] An optional, human-readable explanation of the status.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of commitment; specifies the machine series for which you want to commit to purchasing resources. The choice of machine series affects the discount rate and the eligible resource types.   The type must be one of the following:ACCELERATOR_OPTIMIZED, ACCELERATOR_OPTIMIZED_A3,ACCELERATOR_OPTIMIZED_A3_MEGA,COMPUTE_OPTIMIZED, COMPUTE_OPTIMIZED_C2D,  COMPUTE_OPTIMIZED_C3, COMPUTE_OPTIMIZED_C3D,COMPUTE_OPTIMIZED_H3, GENERAL_PURPOSE,GENERAL_PURPOSE_C4, GENERAL_PURPOSE_E2,GENERAL_PURPOSE_E4A, GENERAL_PURPOSE_N2,GENERAL_PURPOSE_N2D, GENERAL_PURPOSE_N4,GENERAL_PURPOSE_T2D, GRAPHICS_OPTIMIZED,GRAPHICS_OPTIMIZED_G4,GRAPHICS_OPTIMIZED_G4_VGPU,MEMORY_OPTIMIZED, MEMORY_OPTIMIZED_M3,MEMORY_OPTIMIZED_X4, STORAGE_OPTIMIZED_Z3,STORAGE_OPTIMIZED_Z4DS, STORAGE_OPTIMIZED_Z4DH,STORAGE_OPTIMIZED_Z4D4T,STORAGE_OPTIMIZED_Z4M. For example, type MEMORY_OPTIMIZED specifies a commitment that applies only to eligible resources of memory optimized M1 and M2 machine series. Type GENERAL_PURPOSE specifies a commitment that applies only to eligible resources of general purpose N1 machine series. (ACCELERATOR_OPTIMIZED, ACCELERATOR_OPTIMIZED_A3, ACCELERATOR_OPTIMIZED_A3_MEGA, ACCELERATOR_OPTIMIZED_A3_ULTRA, ACCELERATOR_OPTIMIZED_A4, COMPUTE_OPTIMIZED, COMPUTE_OPTIMIZED_C2D, COMPUTE_OPTIMIZED_C3, COMPUTE_OPTIMIZED_C3D, COMPUTE_OPTIMIZED_H3, COMPUTE_OPTIMIZED_H4D, GENERAL_PURPOSE, GENERAL_PURPOSE_C4, GENERAL_PURPOSE_C4A, GENERAL_PURPOSE_C4D, GENERAL_PURPOSE_E2, GENERAL_PURPOSE_E4A, GENERAL_PURPOSE_N2, GENERAL_PURPOSE_N2D, GENERAL_PURPOSE_N4, GENERAL_PURPOSE_N4A, GENERAL_PURPOSE_N4D, GENERAL_PURPOSE_T2D, GRAPHICS_OPTIMIZED, GRAPHICS_OPTIMIZED_G4, GRAPHICS_OPTIMIZED_G4_VGPU, MEMORY_OPTIMIZED, MEMORY_OPTIMIZED_M3, MEMORY_OPTIMIZED_M4, MEMORY_OPTIMIZED_M4_6TB, MEMORY_OPTIMIZED_X4_1440_24T, MEMORY_OPTIMIZED_X4_16TB, MEMORY_OPTIMIZED_X4_1920_32T, MEMORY_OPTIMIZED_X4_24TB, MEMORY_OPTIMIZED_X4_32TB, MEMORY_OPTIMIZED_X4_480_6T, MEMORY_OPTIMIZED_X4_480_8T, MEMORY_OPTIMIZED_X4_960_12T, MEMORY_OPTIMIZED_X4_960_16T, MEMORY_OPTIMIZED_X5_1376_24T, MEMORY_OPTIMIZED_X5_1376_32T, MEMORY_OPTIMIZED_X5_2064_48T, MEMORY_OPTIMIZED_X5_688_12T, MEMORY_OPTIMIZED_X5_688_16T, NETWORK_OPTIMIZED_C4N, NETWORK_OPTIMIZED_U4C, NETWORK_OPTIMIZED_U4P, NETWORK_OPTIMIZED_U4S, STORAGE_OPTIMIZED_Z3, STORAGE_OPTIMIZED_Z4D4T, STORAGE_OPTIMIZED_Z4DH, STORAGE_OPTIMIZED_Z4DS, TYPE_UNSPECIFIED)</td>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of Commitment resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#commitmentList for lists of commitments. (default: compute#commitmentList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="aggregated_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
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
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-commitment"><code>commitment</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified commitment resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves a list of commitments contained within<br />the specified region.</td>
</tr>
<tr>
    <td><a href="#aggregated_list"><CopyableCode code="aggregated_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-include_all_scopes"><code>include_all_scopes</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a>, <a href="#parameter-service_project_number"><code>service_project_number</code></a></td>
    <td>Retrieves an aggregated list of commitments by region.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a commitment in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-commitment"><code>commitment</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-paths"><code>paths</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the specified commitment with the data included in the request.<br />Update is performed only on selected fields included as part of<br />update-mask. Only the following fields can be updated: auto_renew and plan.</td>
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
<tr id="parameter-commitment">
    <td><CopyableCode code="commitment" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_all_scopes">
    <td><CopyableCode code="include_all_scopes" /></td>
    <td><code>boolean</code></td>
    <td> (wire: includeAllScopes)</td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-paths">
    <td><CopyableCode code="paths" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
<tr id="parameter-service_project_number">
    <td><CopyableCode code="service_project_number" /></td>
    <td><code>string (int64)</code></td>
    <td> (wire: serviceProjectNumber)</td>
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
        { label: 'list', value: 'list' },
        { label: 'aggregated_list', value: 'aggregated_list' }
    ]}
>
<TabItem value="get">

Returns the specified commitment resource.

```sql
SELECT
id,
name,
autoRenew,
category,
creationTimestamp,
customEndTimestamp,
description,
endTimestamp,
existingReservations,
kind,
licenseResource,
mergeSourceCommitments,
params,
plan,
region,
reservations,
resourceStatus,
resources,
selfLink,
splitSourceCommitment,
startTimestamp,
status,
statusMessage,
type
FROM google.compute.commitments
WHERE region = '{{ region }}' -- required
AND commitment = '{{ commitment }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves a list of commitments contained within<br />the specified region.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.commitments
WHERE region = '{{ region }}' -- required
AND project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
<TabItem value="aggregated_list">

Retrieves an aggregated list of commitments by region.<br /><br />To prevent failure, it is recommended that you set the<br />`returnPartialSuccess` parameter to `true`.

```sql
SELECT
*
FROM google.compute.commitments
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND include_all_scopes = '{{ include_all_scopes }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
AND service_project_number = '{{ service_project_number }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a commitment in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.commitments (
data__autoRenew,
data__category,
data__customEndTimestamp,
data__description,
data__existingReservations,
data__licenseResource,
data__mergeSourceCommitments,
data__name,
data__params,
data__plan,
data__reservations,
data__resources,
data__splitSourceCommitment,
data__type,
region,
project,
request_id
)
SELECT 
{{ autoRenew }},
'{{ category }}',
'{{ customEndTimestamp }}',
'{{ description }}',
'{{ existingReservations }}',
'{{ licenseResource }}',
'{{ mergeSourceCommitments }}',
'{{ name }}',
'{{ params }}',
'{{ plan }}',
'{{ reservations }}',
'{{ resources }}',
'{{ splitSourceCommitment }}',
'{{ type }}',
'{{ region }}',
'{{ project }}',
'{{ request_id }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: commitments
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the commitments resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the commitments resource.
    - name: autoRenew
      value: {{ autoRenew }}
      description: |
        Specifies whether to automatically renew the commitment at the end of its
        current term. The default value is false. If you set the field
        to true, each time your commitment reaches the end of its
        term, Compute Engine automatically renews it for another term. You can
        update this field anytime before the commitment expires. For example, if
        the commitment is set to expire at 12 AM UTC-8 on January 3, 2027, you can
        update this field until 11:59 PM UTC-8 on January 2, 2027.
    - name: category
      value: "{{ category }}"
      description: |
        The category of the commitment; specifies whether the commitment is for
        hardware or software resources. Category MACHINE specifies
        that you are committing to hardware machine resources such asVCPU or MEMORY, listed in resources.
        Category LICENSE specifies that you are committing to software
        licenses, listed in licenseResources.
        Note that if you specify MACHINE commitments, then you must
        also specify a type to indicate the machine series of the
        hardware resource that you are committing to.
      valid_values: ['CATEGORY_UNSPECIFIED', 'LICENSE', 'MACHINE']
    - name: customEndTimestamp
      value: "{{ customEndTimestamp }}"
      description: |
        [Input Only] Optional, specifies the requested commitment end time inRFC3339 text format. Use this option when the desired
        commitment's end date is later than the start date + term duration.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of the commitment. You can provide this property
        when you create the resource.
    - name: existingReservations
      value:
        - "{{ existingReservations }}"
    - name: licenseResource
      description: |
        The license specification required as part of a license commitment.
      value:
        amount: "{{ amount }}"
        coresPerLicense: "{{ coresPerLicense }}"
        license: "{{ license }}"
    - name: mergeSourceCommitments
      value:
        - "{{ mergeSourceCommitments }}"
      description: |
        The list of source commitments that you are merging to create the new
        merged commitment. For more information, see
        Merging commitments.
    - name: name
      value: "{{ name }}"
      description: |
        Name of the commitment. You must specify a name when you purchase the
        commitment. The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\` which means the first
        character must be a lowercase letter, and all following characters must
        be a dash, lowercase letter, or digit, except the last character, which
        cannot be a dash.
    - name: params
      description: |
        Input only. Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: plan
      value: "{{ plan }}"
      description: |
        The minimum time duration that you commit to purchasing resources.
        The plan that you choose determines the preset term length of the
        commitment (which is 1 year or 3 years) and affects the discount rate that
        you receive for your resources. Committing to a longer time duration
        typically gives you a higher discount rate. The supported values for this
        field are TWELVE_MONTH (1 year), andTHIRTY_SIX_MONTH (3 years).
      valid_values: ['INVALID', 'THIRTY_SIX_MONTH', 'TWELVE_MONTH']
    - name: reservations
      description: |
        The list of new reservations that you want to create and attach to this
        commitment.
        You must attach reservations to your commitment if your commitment
        specifies any GPUs or Local SSD disks. For more information, see
        Attach reservations to resource-based commitments.
        Specify this property only if you want to create new
        reservations to attach. To attach existing reservations, specify theexistingReservations property instead.
      value:
        - advancedDeploymentControl:
            reservationOperationalMode: "{{ reservationOperationalMode }}"
          aggregateReservation:
            inUseResources:
              - accelerator:
                  acceleratorCount: {{ acceleratorCount }}
                  acceleratorType: "{{ acceleratorType }}"
            reservedResources:
              - accelerator:
                  acceleratorCount: {{ acceleratorCount }}
                  acceleratorType: "{{ acceleratorType }}"
            vmFamily: "{{ vmFamily }}"
            workloadType: "{{ workloadType }}"
          commitment: "{{ commitment }}"
          confidentialComputeType: "{{ confidentialComputeType }}"
          creationTimestamp: "{{ creationTimestamp }}"
          deleteAfterDuration:
            nanos: {{ nanos }}
            seconds: "{{ seconds }}"
          deleteAtTime: "{{ deleteAtTime }}"
          deploymentType: "{{ deploymentType }}"
          description: "{{ description }}"
          earlyAccessMaintenance: "{{ earlyAccessMaintenance }}"
          enableEmergentMaintenance: {{ enableEmergentMaintenance }}
          id: "{{ id }}"
          kind: "{{ kind }}"
          linkedCommitments: "{{ linkedCommitments }}"
          name: "{{ name }}"
          params:
            resourceManagerTags: "{{ resourceManagerTags }}"
          protectionTier: "{{ protectionTier }}"
          reservationSharingPolicy:
            serviceShareType: "{{ serviceShareType }}"
          resourceMetadata:
            apiVersion: "{{ apiVersion }}"
            resourceType: "{{ resourceType }}"
          resourcePolicies: "{{ resourcePolicies }}"
          resourceStatus:
            healthInfo:
              degradedBlockCount: {{ degradedBlockCount }}
              healthStatus: "{{ healthStatus }}"
              healthyBlockCount: {{ healthyBlockCount }}
            reservationBlockCount: {{ reservationBlockCount }}
            reservationMaintenance:
              instanceMaintenanceOngoingCount: {{ instanceMaintenanceOngoingCount }}
              instanceMaintenancePendingCount: {{ instanceMaintenancePendingCount }}
              maintenanceOngoingCount: {{ maintenanceOngoingCount }}
              maintenancePendingCount: {{ maintenancePendingCount }}
              schedulingType: "{{ schedulingType }}"
              subblockInfraMaintenanceOngoingCount: {{ subblockInfraMaintenanceOngoingCount }}
              subblockInfraMaintenancePendingCount: {{ subblockInfraMaintenancePendingCount }}
              upcomingGroupMaintenance:
                canReschedule: {{ canReschedule }}
                latestWindowStartTime: "{{ latestWindowStartTime }}"
                maintenanceOnShutdown: {{ maintenanceOnShutdown }}
                maintenanceReasons:
                  - "{{ maintenanceReasons }}"
                maintenanceStatus: "{{ maintenanceStatus }}"
                type: "{{ type }}"
                windowEndTime: "{{ windowEndTime }}"
                windowStartTime: "{{ windowStartTime }}"
            specificSkuAllocation:
              sourceInstanceTemplateId: "{{ sourceInstanceTemplateId }}"
              utilizations: "{{ utilizations }}"
          satisfiesPzs: {{ satisfiesPzs }}
          schedulingType: "{{ schedulingType }}"
          selfLink: "{{ selfLink }}"
          shareSettings:
            projectMap: "{{ projectMap }}"
            shareType: "{{ shareType }}"
          specificReservation:
            assuredCount: "{{ assuredCount }}"
            count: "{{ count }}"
            inUseCount: "{{ inUseCount }}"
            instanceProperties:
              guestAccelerators:
                - acceleratorCount: {{ acceleratorCount }}
                  acceleratorType: "{{ acceleratorType }}"
              localSsds:
                - diskSizeGb: "{{ diskSizeGb }}"
                  interface: "{{ interface }}"
              locationHint: "{{ locationHint }}"
              machineType: "{{ machineType }}"
              minCpuPlatform: "{{ minCpuPlatform }}"
            sourceInstanceTemplate: "{{ sourceInstanceTemplate }}"
          specificReservationRequired: {{ specificReservationRequired }}
          status: "{{ status }}"
          zone: "{{ zone }}"
    - name: resources
      description: |
        The list of all the hardware resources, with their types and amounts, that
        you want to commit to. Specify as a separate entry in the list for each
        individual resource type.
      value:
        - acceleratorType: "{{ acceleratorType }}"
          amount: "{{ amount }}"
          type: "{{ type }}"
    - name: splitSourceCommitment
      value: "{{ splitSourceCommitment }}"
      description: |
        The source commitment from which you are transferring resources to create
        the new split commitment. For more information, see
        Split commitments.
    - name: type
      value: "{{ type }}"
      description: |
        The type of commitment; specifies the
        machine series for which you want to commit to purchasing resources.
        The choice of machine series affects the discount rate and the eligible
        resource types.
        The type must be one of the following:ACCELERATOR_OPTIMIZED, ACCELERATOR_OPTIMIZED_A3,ACCELERATOR_OPTIMIZED_A3_MEGA,COMPUTE_OPTIMIZED, COMPUTE_OPTIMIZED_C2D,
        COMPUTE_OPTIMIZED_C3, COMPUTE_OPTIMIZED_C3D,COMPUTE_OPTIMIZED_H3, GENERAL_PURPOSE,GENERAL_PURPOSE_C4, GENERAL_PURPOSE_E2,GENERAL_PURPOSE_E4A, GENERAL_PURPOSE_N2,GENERAL_PURPOSE_N2D, GENERAL_PURPOSE_N4,GENERAL_PURPOSE_T2D, GRAPHICS_OPTIMIZED,GRAPHICS_OPTIMIZED_G4,GRAPHICS_OPTIMIZED_G4_VGPU,MEMORY_OPTIMIZED, MEMORY_OPTIMIZED_M3,MEMORY_OPTIMIZED_X4, STORAGE_OPTIMIZED_Z3,STORAGE_OPTIMIZED_Z4DS, STORAGE_OPTIMIZED_Z4DH,STORAGE_OPTIMIZED_Z4D4T,STORAGE_OPTIMIZED_Z4M. For
        example, type MEMORY_OPTIMIZED specifies a commitment that
        applies only to eligible resources of memory optimized M1 and M2 machine
        series. Type GENERAL_PURPOSE specifies a commitment that
        applies only to eligible resources of general purpose N1 machine series.
      valid_values: ['ACCELERATOR_OPTIMIZED', 'ACCELERATOR_OPTIMIZED_A3', 'ACCELERATOR_OPTIMIZED_A3_MEGA', 'ACCELERATOR_OPTIMIZED_A3_ULTRA', 'ACCELERATOR_OPTIMIZED_A4', 'COMPUTE_OPTIMIZED', 'COMPUTE_OPTIMIZED_C2D', 'COMPUTE_OPTIMIZED_C3', 'COMPUTE_OPTIMIZED_C3D', 'COMPUTE_OPTIMIZED_H3', 'COMPUTE_OPTIMIZED_H4D', 'GENERAL_PURPOSE', 'GENERAL_PURPOSE_C4', 'GENERAL_PURPOSE_C4A', 'GENERAL_PURPOSE_C4D', 'GENERAL_PURPOSE_E2', 'GENERAL_PURPOSE_E4A', 'GENERAL_PURPOSE_N2', 'GENERAL_PURPOSE_N2D', 'GENERAL_PURPOSE_N4', 'GENERAL_PURPOSE_N4A', 'GENERAL_PURPOSE_N4D', 'GENERAL_PURPOSE_T2D', 'GRAPHICS_OPTIMIZED', 'GRAPHICS_OPTIMIZED_G4', 'GRAPHICS_OPTIMIZED_G4_VGPU', 'MEMORY_OPTIMIZED', 'MEMORY_OPTIMIZED_M3', 'MEMORY_OPTIMIZED_M4', 'MEMORY_OPTIMIZED_M4_6TB', 'MEMORY_OPTIMIZED_X4_1440_24T', 'MEMORY_OPTIMIZED_X4_16TB', 'MEMORY_OPTIMIZED_X4_1920_32T', 'MEMORY_OPTIMIZED_X4_24TB', 'MEMORY_OPTIMIZED_X4_32TB', 'MEMORY_OPTIMIZED_X4_480_6T', 'MEMORY_OPTIMIZED_X4_480_8T', 'MEMORY_OPTIMIZED_X4_960_12T', 'MEMORY_OPTIMIZED_X4_960_16T', 'MEMORY_OPTIMIZED_X5_1376_24T', 'MEMORY_OPTIMIZED_X5_1376_32T', 'MEMORY_OPTIMIZED_X5_2064_48T', 'MEMORY_OPTIMIZED_X5_688_12T', 'MEMORY_OPTIMIZED_X5_688_16T', 'NETWORK_OPTIMIZED_C4N', 'NETWORK_OPTIMIZED_U4C', 'NETWORK_OPTIMIZED_U4P', 'NETWORK_OPTIMIZED_U4S', 'STORAGE_OPTIMIZED_Z3', 'STORAGE_OPTIMIZED_Z4D4T', 'STORAGE_OPTIMIZED_Z4DH', 'STORAGE_OPTIMIZED_Z4DS', 'TYPE_UNSPECIFIED']
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates the specified commitment with the data included in the request.<br />Update is performed only on selected fields included as part of<br />update-mask. Only the following fields can be updated: auto_renew and plan.

```sql
UPDATE google.compute.commitments
SET 
data__autoRenew = {{ autoRenew }},
data__category = '{{ category }}',
data__customEndTimestamp = '{{ customEndTimestamp }}',
data__description = '{{ description }}',
data__existingReservations = '{{ existingReservations }}',
data__licenseResource = '{{ licenseResource }}',
data__mergeSourceCommitments = '{{ mergeSourceCommitments }}',
data__name = '{{ name }}',
data__params = '{{ params }}',
data__plan = '{{ plan }}',
data__reservations = '{{ reservations }}',
data__resources = '{{ resources }}',
data__splitSourceCommitment = '{{ splitSourceCommitment }}',
data__type = '{{ type }}'
WHERE 
region = '{{ region }}' --required
AND commitment = '{{ commitment }}' --required
AND project = '{{ project }}' --required
AND paths = '{{ paths}}'
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone;
```
</TabItem>
</Tabs>
