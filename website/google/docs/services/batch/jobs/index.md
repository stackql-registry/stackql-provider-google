--- 
title: jobs
hide_title: false
hide_table_of_contents: false
keywords:
  - jobs
  - batch
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the jobs resource in the google batch service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>jobs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="jobs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.batch.jobs" /></td></tr>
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
    <td>Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".</td>
</tr>
<tr>
    <td><CopyableCode code="allocationPolicy" /></td>
    <td><code>object</code></td>
    <td>Compute resource allocation for all TaskGroups in the Job. (id: AllocationPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the Job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Custom labels to apply to the job and any Cloud Logging [LogEntry](https://cloud.google.com/logging/docs/reference/v2/rest/v2/LogEntry) that it generates. Use labels to group and describe the resources they are applied to. Batch automatically applies predefined labels and supports multiple `labels` fields for each job, which each let you apply custom labels to various resources. Label names that start with "goog-" or "google-" are reserved for predefined labels. For more information about labels with Batch, see [Organize resources using labels](https://cloud.google.com/batch/docs/organize-resources-using-labels).</td>
</tr>
<tr>
    <td><CopyableCode code="logsPolicy" /></td>
    <td><code>object</code></td>
    <td>Log preservation policy for the Job. (id: LogsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="notifications" /></td>
    <td><code>array</code></td>
    <td>Notification configurations.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string (int64)</code></td>
    <td>Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. Job status. It is read only for users. (id: JobStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="taskGroups" /></td>
    <td><code>array</code></td>
    <td>Required. TaskGroups in the Job. Only one TaskGroup is supported now.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system generated unique ID for the Job.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the Job was updated.</td>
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
    <td>Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".</td>
</tr>
<tr>
    <td><CopyableCode code="allocationPolicy" /></td>
    <td><code>object</code></td>
    <td>Compute resource allocation for all TaskGroups in the Job. (id: AllocationPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. When the Job was created.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Custom labels to apply to the job and any Cloud Logging [LogEntry](https://cloud.google.com/logging/docs/reference/v2/rest/v2/LogEntry) that it generates. Use labels to group and describe the resources they are applied to. Batch automatically applies predefined labels and supports multiple `labels` fields for each job, which each let you apply custom labels to various resources. Label names that start with "goog-" or "google-" are reserved for predefined labels. For more information about labels with Batch, see [Organize resources using labels](https://cloud.google.com/batch/docs/organize-resources-using-labels).</td>
</tr>
<tr>
    <td><CopyableCode code="logsPolicy" /></td>
    <td><code>object</code></td>
    <td>Log preservation policy for the Job. (id: LogsPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="notifications" /></td>
    <td><code>array</code></td>
    <td>Notification configurations.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>string (int64)</code></td>
    <td>Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Output only. Job status. It is read only for users. (id: JobStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="taskGroups" /></td>
    <td><code>array</code></td>
    <td>Required. TaskGroups in the Job. Only one TaskGroup is supported now.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. A system generated unique ID for the Job.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last time the Job was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-jobs_id"><code>jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Get a Job specified by its resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all Jobs for a project within a region.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-job_id"><code>job_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a Job.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-jobs_id"><code>jobs_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-reason"><code>reason</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Delete a Job.</td>
</tr>
<tr>
    <td><a href="#cancel"><CopyableCode code="cancel" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-jobsId"><code>jobsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Cancel a Job.</td>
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
<tr id="parameter-jobsId">
    <td><CopyableCode code="jobsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-jobs_id">
    <td><CopyableCode code="jobs_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobsId)</td>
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
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-job_id">
    <td><CopyableCode code="job_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobId)</td>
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
<tr id="parameter-reason">
    <td><CopyableCode code="reason" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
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

Get a Job specified by its resource name.

```sql
SELECT
name,
allocationPolicy,
createTime,
labels,
logsPolicy,
notifications,
priority,
status,
taskGroups,
uid,
updateTime
FROM google.batch.jobs
WHERE locations_id = '{{ locations_id }}' -- required
AND jobs_id = '{{ jobs_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

List all Jobs for a project within a region.

```sql
SELECT
name,
allocationPolicy,
createTime,
labels,
logsPolicy,
notifications,
priority,
status,
taskGroups,
uid,
updateTime
FROM google.batch.jobs
WHERE locations_id = '{{ locations_id }}' -- required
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

Create a Job.

```sql
INSERT INTO google.batch.jobs (
data__allocationPolicy,
data__labels,
data__logsPolicy,
data__notifications,
data__priority,
data__taskGroups,
locations_id,
projectsId,
job_id,
request_id
)
SELECT 
'{{ allocationPolicy }}',
'{{ labels }}',
'{{ logsPolicy }}',
'{{ notifications }}',
'{{ priority }}',
'{{ taskGroups }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ job_id }}',
'{{ request_id }}'
RETURNING
name,
allocationPolicy,
createTime,
labels,
logsPolicy,
notifications,
priority,
status,
taskGroups,
uid,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: jobs
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the jobs resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the jobs resource.
    - name: allocationPolicy
      description: |
        Compute resource allocation for all TaskGroups in the Job.
      value:
        instanceFlexibilityPolicy:
          instanceSelections: "{{ instanceSelections }}"
        instances:
          - blockProjectSshKeys: {{ blockProjectSshKeys }}
            installGpuDrivers: {{ installGpuDrivers }}
            installOpsAgent: {{ installOpsAgent }}
            instanceTemplate: "{{ instanceTemplate }}"
            policy:
              accelerators:
                - count: "{{ count }}"
                  driverVersion: "{{ driverVersion }}"
                  installGpuDrivers: {{ installGpuDrivers }}
                  type: "{{ type }}"
              bootDisk:
                diskInterface: "{{ diskInterface }}"
                image: "{{ image }}"
                sizeGb: "{{ sizeGb }}"
                snapshot: "{{ snapshot }}"
                type: "{{ type }}"
              disks:
                - deviceName: "{{ deviceName }}"
                  existingDisk: "{{ existingDisk }}"
                  newDisk:
                    diskInterface: "{{ diskInterface }}"
                    image: "{{ image }}"
                    sizeGb: "{{ sizeGb }}"
                    snapshot: "{{ snapshot }}"
                    type: "{{ type }}"
              machineType: "{{ machineType }}"
              minCpuPlatform: "{{ minCpuPlatform }}"
              provisioningModel: "{{ provisioningModel }}"
              reservation: "{{ reservation }}"
        labels: "{{ labels }}"
        location:
          allowedLocations:
            - "{{ allowedLocations }}"
        network:
          networkInterfaces:
            - network: "{{ network }}"
              nicType: "{{ nicType }}"
              noExternalIpAddress: {{ noExternalIpAddress }}
              subnetwork: "{{ subnetwork }}"
        placement:
          collocation: "{{ collocation }}"
          maxDistance: "{{ maxDistance }}"
        serviceAccount:
          email: "{{ email }}"
          scopes:
            - "{{ scopes }}"
        tags:
          - "{{ tags }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Custom labels to apply to the job and any Cloud Logging [LogEntry](https://cloud.google.com/logging/docs/reference/v2/rest/v2/LogEntry) that it generates. Use labels to group and describe the resources they are applied to. Batch automatically applies predefined labels and supports multiple \`labels\` fields for each job, which each let you apply custom labels to various resources. Label names that start with "goog-" or "google-" are reserved for predefined labels. For more information about labels with Batch, see [Organize resources using labels](https://cloud.google.com/batch/docs/organize-resources-using-labels).
    - name: logsPolicy
      description: |
        Log preservation policy for the Job.
      value:
        cloudLoggingOption:
          useGenericTaskMonitoredResource: {{ useGenericTaskMonitoredResource }}
        destination: "{{ destination }}"
        logsPath: "{{ logsPath }}"
    - name: notifications
      description: |
        Notification configurations.
      value:
        - message:
            newJobState: "{{ newJobState }}"
            newTaskState: "{{ newTaskState }}"
            type: "{{ type }}"
          pubsubTopic: "{{ pubsubTopic }}"
    - name: priority
      value: "{{ priority }}"
      description: |
        Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.
    - name: taskGroups
      description: |
        Required. TaskGroups in the Job. Only one TaskGroup is supported now.
      value:
        - name: "{{ name }}"
          parallelism: "{{ parallelism }}"
          permissiveSsh: {{ permissiveSsh }}
          requireHostsFile: {{ requireHostsFile }}
          runAsNonRoot: {{ runAsNonRoot }}
          schedulingPolicy: "{{ schedulingPolicy }}"
          taskCount: "{{ taskCount }}"
          taskCountPerNode: "{{ taskCountPerNode }}"
          taskEnvironments: "{{ taskEnvironments }}"
          taskSpec:
            computeResource:
              bootDiskMib: "{{ bootDiskMib }}"
              cpuMilli: "{{ cpuMilli }}"
              memoryMib: "{{ memoryMib }}"
            environment:
              encryptedVariables:
                cipherText: "{{ cipherText }}"
                keyName: "{{ keyName }}"
              secretVariables: "{{ secretVariables }}"
              variables: "{{ variables }}"
            environments: "{{ environments }}"
            lifecyclePolicies:
              - action: "{{ action }}"
                actionCondition:
                  exitCodes:
                    - {{ exitCodes }}
            maxRetryCount: {{ maxRetryCount }}
            maxRunDuration: "{{ maxRunDuration }}"
            runnables:
              - alwaysRun: {{ alwaysRun }}
                background: {{ background }}
                barrier:
                  name: "{{ name }}"
                container:
                  blockExternalNetwork: {{ blockExternalNetwork }}
                  commands:
                    - "{{ commands }}"
                  enableImageStreaming: {{ enableImageStreaming }}
                  entrypoint: "{{ entrypoint }}"
                  imageUri: "{{ imageUri }}"
                  options: "{{ options }}"
                  password: "{{ password }}"
                  username: "{{ username }}"
                  volumes:
                    - "{{ volumes }}"
                displayName: "{{ displayName }}"
                environment:
                  encryptedVariables:
                    cipherText: "{{ cipherText }}"
                    keyName: "{{ keyName }}"
                  secretVariables: "{{ secretVariables }}"
                  variables: "{{ variables }}"
                ignoreExitStatus: {{ ignoreExitStatus }}
                labels: "{{ labels }}"
                script:
                  path: "{{ path }}"
                  text: "{{ text }}"
                timeout: "{{ timeout }}"
            volumes:
              - deviceName: "{{ deviceName }}"
                gcs:
                  remotePath: "{{ remotePath }}"
                mountOptions: "{{ mountOptions }}"
                mountPath: "{{ mountPath }}"
                nfs:
                  remotePath: "{{ remotePath }}"
                  server: "{{ server }}"
    - name: job_id
      value: "{{ job_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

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

Delete a Job.

```sql
DELETE FROM google.batch.jobs
WHERE locations_id = '{{ locations_id }}' --required
AND jobs_id = '{{ jobs_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND reason = '{{ reason }}'
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="cancel"
    values={[
        { label: 'cancel', value: 'cancel' }
    ]}
>
<TabItem value="cancel">

Cancel a Job.

```sql
EXEC google.batch.jobs.cancel 
@locationsId='{{ locationsId }}' --required, 
@jobsId='{{ jobsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
