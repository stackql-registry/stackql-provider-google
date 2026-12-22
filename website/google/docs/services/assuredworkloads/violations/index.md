--- 
title: violations
hide_title: false
hide_table_of_contents: false
keywords:
  - violations
  - assuredworkloads
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the violations resource in the google assuredworkloads service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>violations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="violations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.assuredworkloads.violations" /></td></tr>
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
    <td>Output only. Immutable. The resource name of the violation. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/workloads/&#123;workload_id&#125;/violations/&#123;violations_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="acknowledged" /></td>
    <td><code>boolean</code></td>
    <td>Whether the violation has been acknowledged.</td>
</tr>
<tr>
    <td><CopyableCode code="acknowledgementTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when the violation was first acknowledged. To find the most recent time that the violation was acknowledged, check `exception_contexts`. This field is absent when `acknowledged` is `false`.</td>
</tr>
<tr>
    <td><CopyableCode code="affectedFrameworks" /></td>
    <td><code>array</code></td>
    <td>Output only. The IDs of the compliance frameworks that are affected by this violation. For example, `builtin-fedramp-high`. This field is only populated when using `VIOLATION_VIEW_DATA_BOUNDARY`.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedOrgPolicyViolationId" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the ID of the organization policy violation that caused this resource violation. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="auditLogLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A link to the Cloud Audit Logs entries for the violated resource. Format: `https://console.cloud.google.com/logs/query;query=&#123;logName&#125;&#123;protoPayload.resourceName&#125;&#123;timeRange&#125;&#123;folder&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="beginTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the event that triggered the violation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Output only. The category that the violation is mapped to. For example, `Location`, `Service Usage`, `Access`, or `Encryption`.</td>
</tr>
<tr>
    <td><CopyableCode code="childResourceViolationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Output only. For organization policy violations, the number of resource violations that are associated with this violation. This field is `0` for resource violations.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of the violation. For example, `OrgPolicy gcp.resourceLocations has non compliant value.`</td>
</tr>
<tr>
    <td><CopyableCode code="exceptionAuditLogLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A link to the Cloud Audit Logs entries that contain the business justification that was provided when the violation was acknowledged. Format: `https://console.cloud.google.com/logs/query;query=&#123;logName&#125;&#123;protoPayload.resourceName&#125;&#123;protoPayload.methodName&#125;&#123;timeRange&#125;&#123;organization&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="exceptionContexts" /></td>
    <td><code>array</code></td>
    <td>Output only. The details of all of the acknowledgements (exceptions) for the violation.</td>
</tr>
<tr>
    <td><CopyableCode code="nonCompliantOrgPolicy" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The name of the organization policy that was modified with a non-compliant change and resulted in this violation. Formats: * `projects/&#123;project_number&#125;/policies/&#123;constraint_name&#125;` * `folders/&#123;folder_id&#125;/policies/&#123;constraint_name&#125;` * `organizations/&#123;organization_id&#125;/policies/&#123;constraint_name&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="orgPolicyConstraint" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. Deprecated: This field is deprecated and might be removed in a future version of the API. Use `non_compliant_org_policy` instead, which contains the full resource name of the organization policy, including the constraint name. The organization policy constraint that was changed in a non-compliant way, which resulted in this violation.</td>
</tr>
<tr>
    <td><CopyableCode code="parentProjectNumber" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the number of the project that contains the non-compliant resource. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="remediation" /></td>
    <td><code>object</code></td>
    <td>Output only. The remediation guidance for the violation. (id: GoogleCloudAssuredworkloadsV1ViolationRemediation)</td>
</tr>
<tr>
    <td><CopyableCode code="remediationMarkdown" /></td>
    <td><code>string</code></td>
    <td>Output only. The remediation instructions for the violation, in Markdown format. This field is only populated by `GetViolation` when using `VIOLATION_VIEW_DATA_BOUNDARY`. When this field isn't populated, see `remediation` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="resolveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the event that resolved the violation. This field is empty if the violation is unresolved.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the full resource name of the non-compliant resource. For example, `//storage.googleapis.com/myprojectxyz-testbucket`. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the type of the non-compliant resource. For example, `compute.googleapis.com/Disk`. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the violation. (STATE_UNSPECIFIED, RESOLVED, UNRESOLVED, EXCEPTION)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the violation record was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="violationType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the violation. (VIOLATION_TYPE_UNSPECIFIED, ORG_POLICY, RESOURCE)</td>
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
    <td>Output only. Immutable. The resource name of the violation. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/workloads/&#123;workload_id&#125;/violations/&#123;violations_id&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="acknowledged" /></td>
    <td><code>boolean</code></td>
    <td>Whether the violation has been acknowledged.</td>
</tr>
<tr>
    <td><CopyableCode code="acknowledgementTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The time when the violation was first acknowledged. To find the most recent time that the violation was acknowledged, check `exception_contexts`. This field is absent when `acknowledged` is `false`.</td>
</tr>
<tr>
    <td><CopyableCode code="affectedFrameworks" /></td>
    <td><code>array</code></td>
    <td>Output only. The IDs of the compliance frameworks that are affected by this violation. For example, `builtin-fedramp-high`. This field is only populated when using `VIOLATION_VIEW_DATA_BOUNDARY`.</td>
</tr>
<tr>
    <td><CopyableCode code="associatedOrgPolicyViolationId" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the ID of the organization policy violation that caused this resource violation. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="auditLogLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A link to the Cloud Audit Logs entries for the violated resource. Format: `https://console.cloud.google.com/logs/query;query=&#123;logName&#125;&#123;protoPayload.resourceName&#125;&#123;timeRange&#125;&#123;folder&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="beginTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the event that triggered the violation.</td>
</tr>
<tr>
    <td><CopyableCode code="category" /></td>
    <td><code>string</code></td>
    <td>Output only. The category that the violation is mapped to. For example, `Location`, `Service Usage`, `Access`, or `Encryption`.</td>
</tr>
<tr>
    <td><CopyableCode code="childResourceViolationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Optional. Output only. For organization policy violations, the number of resource violations that are associated with this violation. This field is `0` for resource violations.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Output only. A description of the violation. For example, `OrgPolicy gcp.resourceLocations has non compliant value.`</td>
</tr>
<tr>
    <td><CopyableCode code="exceptionAuditLogLink" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A link to the Cloud Audit Logs entries that contain the business justification that was provided when the violation was acknowledged. Format: `https://console.cloud.google.com/logs/query;query=&#123;logName&#125;&#123;protoPayload.resourceName&#125;&#123;protoPayload.methodName&#125;&#123;timeRange&#125;&#123;organization&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="exceptionContexts" /></td>
    <td><code>array</code></td>
    <td>Output only. The details of all of the acknowledgements (exceptions) for the violation.</td>
</tr>
<tr>
    <td><CopyableCode code="nonCompliantOrgPolicy" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The name of the organization policy that was modified with a non-compliant change and resulted in this violation. Formats: * `projects/&#123;project_number&#125;/policies/&#123;constraint_name&#125;` * `folders/&#123;folder_id&#125;/policies/&#123;constraint_name&#125;` * `organizations/&#123;organization_id&#125;/policies/&#123;constraint_name&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="orgPolicyConstraint" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. Deprecated: This field is deprecated and might be removed in a future version of the API. Use `non_compliant_org_policy` instead, which contains the full resource name of the organization policy, including the constraint name. The organization policy constraint that was changed in a non-compliant way, which resulted in this violation.</td>
</tr>
<tr>
    <td><CopyableCode code="parentProjectNumber" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the number of the project that contains the non-compliant resource. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="remediation" /></td>
    <td><code>object</code></td>
    <td>Output only. The remediation guidance for the violation. (id: GoogleCloudAssuredworkloadsV1ViolationRemediation)</td>
</tr>
<tr>
    <td><CopyableCode code="remediationMarkdown" /></td>
    <td><code>string</code></td>
    <td>Output only. The remediation instructions for the violation, in Markdown format. This field is only populated by `GetViolation` when using `VIOLATION_VIEW_DATA_BOUNDARY`. When this field isn't populated, see `remediation` instead.</td>
</tr>
<tr>
    <td><CopyableCode code="resolveTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the event that resolved the violation. This field is empty if the violation is unresolved.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceName" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the full resource name of the non-compliant resource. For example, `//storage.googleapis.com/myprojectxyz-testbucket`. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>Optional. Output only. For resource violations, the type of the non-compliant resource. For example, `compute.googleapis.com/Disk`. This field is empty for organization policy violations.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the violation. (STATE_UNSPECIFIED, RESOLVED, UNRESOLVED, EXCEPTION)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time when the violation record was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="violationType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the violation. (VIOLATION_TYPE_UNSPECIFIED, ORG_POLICY, RESOURCE)</td>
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
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workloads_id"><code>workloads_id</code></a>, <a href="#parameter-violations_id"><code>violations_id</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Retrieves an Assured Workloads violation by its resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workloads_id"><code>workloads_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-interval.end_time"><code>interval.end_time</code></a>, <a href="#parameter-interval.start_time"><code>interval.start_time</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists the Violations in the AssuredWorkload Environment. Callers may also choose to read across multiple Workloads as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of workload-id in the parent. Format `organizations/&#123;org_id&#125;/locations/&#123;location&#125;/workloads/-`</td>
</tr>
<tr>
    <td><a href="#acknowledge"><CopyableCode code="acknowledge" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-workloadsId"><code>workloadsId</code></a>, <a href="#parameter-violationsId"><code>violationsId</code></a></td>
    <td></td>
    <td>Acknowledges an existing violation. By acknowledging a violation, users acknowledge the existence of a compliance violation in their workload and decide to ignore it due to a valid business justification. Acknowledgement is a permanent operation and it cannot be reverted.</td>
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
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-violationsId">
    <td><CopyableCode code="violationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-violations_id">
    <td><CopyableCode code="violations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: violationsId)</td>
</tr>
<tr id="parameter-workloadsId">
    <td><CopyableCode code="workloadsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workloads_id">
    <td><CopyableCode code="workloads_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workloadsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-interval.end_time">
    <td><CopyableCode code="interval.end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.endTime)</td>
</tr>
<tr id="parameter-interval.start_time">
    <td><CopyableCode code="interval.start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.startTime)</td>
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
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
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

Retrieves an Assured Workloads violation by its resource name.

```sql
SELECT
name,
acknowledged,
acknowledgementTime,
affectedFrameworks,
associatedOrgPolicyViolationId,
auditLogLink,
beginTime,
category,
childResourceViolationCount,
description,
exceptionAuditLogLink,
exceptionContexts,
nonCompliantOrgPolicy,
orgPolicyConstraint,
parentProjectNumber,
remediation,
remediationMarkdown,
resolveTime,
resourceName,
resourceType,
state,
updateTime,
violationType
FROM google.assuredworkloads.violations
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND workloads_id = '{{ workloads_id }}' -- required
AND violations_id = '{{ violations_id }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists the Violations in the AssuredWorkload Environment. Callers may also choose to read across multiple Workloads as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of workload-id in the parent. Format `organizations/&#123;org_id&#125;/locations/&#123;location&#125;/workloads/-`

```sql
SELECT
name,
acknowledged,
acknowledgementTime,
affectedFrameworks,
associatedOrgPolicyViolationId,
auditLogLink,
beginTime,
category,
childResourceViolationCount,
description,
exceptionAuditLogLink,
exceptionContexts,
nonCompliantOrgPolicy,
orgPolicyConstraint,
parentProjectNumber,
remediation,
remediationMarkdown,
resolveTime,
resourceName,
resourceType,
state,
updateTime,
violationType
FROM google.assuredworkloads.violations
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND workloads_id = '{{ workloads_id }}' -- required
AND filter = '{{ filter }}'
AND interval.end_time = '{{ interval.end_time }}'
AND interval.start_time = '{{ interval.start_time }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="acknowledge"
    values={[
        { label: 'acknowledge', value: 'acknowledge' }
    ]}
>
<TabItem value="acknowledge">

Acknowledges an existing violation. By acknowledging a violation, users acknowledge the existence of a compliance violation in their workload and decide to ignore it due to a valid business justification. Acknowledgement is a permanent operation and it cannot be reverted.

```sql
EXEC google.assuredworkloads.violations.acknowledge 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required, 
@workloadsId='{{ workloadsId }}' --required, 
@violationsId='{{ violationsId }}' --required 
@@json=
'{
"acknowledgeType": "{{ acknowledgeType }}", 
"comment": "{{ comment }}", 
"nonCompliantOrgPolicy": "{{ nonCompliantOrgPolicy }}", 
"view": "{{ view }}"
}'
;
```
</TabItem>
</Tabs>
