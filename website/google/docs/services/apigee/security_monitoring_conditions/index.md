--- 
title: security_monitoring_conditions
hide_title: false
hide_table_of_contents: false
keywords:
  - security_monitoring_conditions
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_monitoring_conditions resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_monitoring_conditions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_monitoring_conditions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.security_monitoring_conditions" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_security_monitoring_conditions_get"
    values={[
        { label: 'organizations_security_monitoring_conditions_get', value: 'organizations_security_monitoring_conditions_get' },
        { label: 'organizations_security_monitoring_conditions_list', value: 'organizations_security_monitoring_conditions_list' }
    ]}
>
<TabItem value="organizations_security_monitoring_conditions_get">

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
    <td>Identifier. Name of the security monitoring condition resource. Format: organizations/&#123;org&#125;/securityMonitoringConditions/&#123;security_monitoring_condition&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="apiHubGateway" /></td>
    <td><code>string</code></td>
    <td>Optional. The API Hub gateway monitored by the security monitoring condition. This should only be set if risk_assessment_type is API_HUB. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/plugins/&#123;plugin&#125;/instances/&#123;instance&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security monitoring condition creation.</td>
</tr>
<tr>
    <td><CopyableCode code="include" /></td>
    <td><code>object</code></td>
    <td>Include only these resources. (id: GoogleCloudApigeeV1BatchComputeSecurityAssessmentResultsRequestResourceArray)</td>
</tr>
<tr>
    <td><CopyableCode code="includeAllResources" /></td>
    <td><code>object</code></td>
    <td>Include all resources under the scope. (id: GoogleCloudApigeeV1BatchComputeSecurityAssessmentResultsRequestIncludeAll)</td>
</tr>
<tr>
    <td><CopyableCode code="profile" /></td>
    <td><code>string</code></td>
    <td>Required. ID of security profile of the security monitoring condition.</td>
</tr>
<tr>
    <td><CopyableCode code="riskAssessmentType" /></td>
    <td><code>string</code></td>
    <td>Optional. The risk assessment type of the security monitoring condition. Defaults to ADVANCED_API_SECURITY. (RISK_ASSESSMENT_TYPE_UNSPECIFIED, APIGEE, API_HUB)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Optional. Scope of the security monitoring condition. When RiskAssessmentType is APIGEE, the scope should be set to the environment of the resources. When RiskAssessmentType is API_HUB, the scope should not be set.</td>
</tr>
<tr>
    <td><CopyableCode code="totalDeployedResources" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of deployed resources within scope.</td>
</tr>
<tr>
    <td><CopyableCode code="totalMonitoredResources" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of monitored resources within this condition.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security monitoring condition update.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_security_monitoring_conditions_list">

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
    <td>Identifier. Name of the security monitoring condition resource. Format: organizations/&#123;org&#125;/securityMonitoringConditions/&#123;security_monitoring_condition&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="apiHubGateway" /></td>
    <td><code>string</code></td>
    <td>Optional. The API Hub gateway monitored by the security monitoring condition. This should only be set if risk_assessment_type is API_HUB. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/plugins/&#123;plugin&#125;/instances/&#123;instance&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security monitoring condition creation.</td>
</tr>
<tr>
    <td><CopyableCode code="include" /></td>
    <td><code>object</code></td>
    <td>Include only these resources. (id: GoogleCloudApigeeV1BatchComputeSecurityAssessmentResultsRequestResourceArray)</td>
</tr>
<tr>
    <td><CopyableCode code="includeAllResources" /></td>
    <td><code>object</code></td>
    <td>Include all resources under the scope. (id: GoogleCloudApigeeV1BatchComputeSecurityAssessmentResultsRequestIncludeAll)</td>
</tr>
<tr>
    <td><CopyableCode code="profile" /></td>
    <td><code>string</code></td>
    <td>Required. ID of security profile of the security monitoring condition.</td>
</tr>
<tr>
    <td><CopyableCode code="riskAssessmentType" /></td>
    <td><code>string</code></td>
    <td>Optional. The risk assessment type of the security monitoring condition. Defaults to ADVANCED_API_SECURITY. (RISK_ASSESSMENT_TYPE_UNSPECIFIED, APIGEE, API_HUB)</td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code>string</code></td>
    <td>Optional. Scope of the security monitoring condition. When RiskAssessmentType is APIGEE, the scope should be set to the environment of the resources. When RiskAssessmentType is API_HUB, the scope should not be set.</td>
</tr>
<tr>
    <td><CopyableCode code="totalDeployedResources" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of deployed resources within scope.</td>
</tr>
<tr>
    <td><CopyableCode code="totalMonitoredResources" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total number of monitored resources within this condition.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security monitoring condition update.</td>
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
    <td><a href="#organizations_security_monitoring_conditions_get"><CopyableCode code="organizations_security_monitoring_conditions_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_monitoring_conditions_id"><code>security_monitoring_conditions_id</code></a></td>
    <td><a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>Get a security monitoring condition.</td>
</tr>
<tr>
    <td><a href="#organizations_security_monitoring_conditions_list"><CopyableCode code="organizations_security_monitoring_conditions_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>List security monitoring conditions.</td>
</tr>
<tr>
    <td><a href="#organizations_security_monitoring_conditions_create"><CopyableCode code="organizations_security_monitoring_conditions_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-security_monitoring_condition_id"><code>security_monitoring_condition_id</code></a></td>
    <td>Create a security monitoring condition.</td>
</tr>
<tr>
    <td><a href="#organizations_security_monitoring_conditions_patch"><CopyableCode code="organizations_security_monitoring_conditions_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_monitoring_conditions_id"><code>security_monitoring_conditions_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a security monitoring condition.</td>
</tr>
<tr>
    <td><a href="#organizations_security_monitoring_conditions_delete"><CopyableCode code="organizations_security_monitoring_conditions_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_monitoring_conditions_id"><code>security_monitoring_conditions_id</code></a></td>
    <td><a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>Delete a security monitoring condition.</td>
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
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-security_monitoring_conditions_id">
    <td><CopyableCode code="security_monitoring_conditions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityMonitoringConditionsId)</td>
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
<tr id="parameter-risk_assessment_type">
    <td><CopyableCode code="risk_assessment_type" /></td>
    <td><code>string</code></td>
    <td> (wire: riskAssessmentType)</td>
</tr>
<tr id="parameter-security_monitoring_condition_id">
    <td><CopyableCode code="security_monitoring_condition_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityMonitoringConditionId)</td>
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
    defaultValue="organizations_security_monitoring_conditions_get"
    values={[
        { label: 'organizations_security_monitoring_conditions_get', value: 'organizations_security_monitoring_conditions_get' },
        { label: 'organizations_security_monitoring_conditions_list', value: 'organizations_security_monitoring_conditions_list' }
    ]}
>
<TabItem value="organizations_security_monitoring_conditions_get">

Get a security monitoring condition.

```sql
SELECT
name,
apiHubGateway,
createTime,
include,
includeAllResources,
profile,
riskAssessmentType,
scope,
totalDeployedResources,
totalMonitoredResources,
updateTime
FROM google.apigee.security_monitoring_conditions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND security_monitoring_conditions_id = '{{ security_monitoring_conditions_id }}' -- required
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
<TabItem value="organizations_security_monitoring_conditions_list">

List security monitoring conditions.

```sql
SELECT
name,
apiHubGateway,
createTime,
include,
includeAllResources,
profile,
riskAssessmentType,
scope,
totalDeployedResources,
totalMonitoredResources,
updateTime
FROM google.apigee.security_monitoring_conditions
WHERE organizations_id = '{{ organizations_id }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_security_monitoring_conditions_create"
    values={[
        { label: 'organizations_security_monitoring_conditions_create', value: 'organizations_security_monitoring_conditions_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_security_monitoring_conditions_create">

Create a security monitoring condition.

```sql
INSERT INTO google.apigee.security_monitoring_conditions (
data__apiHubGateway,
data__include,
data__includeAllResources,
data__name,
data__profile,
data__riskAssessmentType,
data__scope,
organizations_id,
security_monitoring_condition_id
)
SELECT 
'{{ apiHubGateway }}',
'{{ include }}',
'{{ includeAllResources }}',
'{{ name }}',
'{{ profile }}',
'{{ riskAssessmentType }}',
'{{ scope }}',
'{{ organizations_id }}',
'{{ security_monitoring_condition_id }}'
RETURNING
name,
apiHubGateway,
createTime,
include,
includeAllResources,
profile,
riskAssessmentType,
scope,
totalDeployedResources,
totalMonitoredResources,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_monitoring_conditions
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_monitoring_conditions resource.
    - name: apiHubGateway
      value: "{{ apiHubGateway }}"
      description: |
        Optional. The API Hub gateway monitored by the security monitoring condition. This should only be set if risk_assessment_type is API_HUB. Format: \`projects/{project}/locations/{location}/plugins/{plugin}/instances/{instance}\`
    - name: include
      description: |
        Include only these resources.
      value:
        resources:
          - name: "{{ name }}"
            type: "{{ type }}"
    - name: includeAllResources
      value: "{{ includeAllResources }}"
      description: |
        Include all resources under the scope.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the security monitoring condition resource. Format: organizations/{org}/securityMonitoringConditions/{security_monitoring_condition}
    - name: profile
      value: "{{ profile }}"
      description: |
        Required. ID of security profile of the security monitoring condition.
    - name: riskAssessmentType
      value: "{{ riskAssessmentType }}"
      description: |
        Optional. The risk assessment type of the security monitoring condition. Defaults to ADVANCED_API_SECURITY.
      valid_values: ['RISK_ASSESSMENT_TYPE_UNSPECIFIED', 'APIGEE', 'API_HUB']
    - name: scope
      value: "{{ scope }}"
      description: |
        Optional. Scope of the security monitoring condition. When RiskAssessmentType is APIGEE, the scope should be set to the environment of the resources. When RiskAssessmentType is API_HUB, the scope should not be set.
    - name: security_monitoring_condition_id
      value: "{{ security_monitoring_condition_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_security_monitoring_conditions_patch"
    values={[
        { label: 'organizations_security_monitoring_conditions_patch', value: 'organizations_security_monitoring_conditions_patch' }
    ]}
>
<TabItem value="organizations_security_monitoring_conditions_patch">

Update a security monitoring condition.

```sql
UPDATE google.apigee.security_monitoring_conditions
SET 
data__apiHubGateway = '{{ apiHubGateway }}',
data__include = '{{ include }}',
data__includeAllResources = '{{ includeAllResources }}',
data__name = '{{ name }}',
data__profile = '{{ profile }}',
data__riskAssessmentType = '{{ riskAssessmentType }}',
data__scope = '{{ scope }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND security_monitoring_conditions_id = '{{ security_monitoring_conditions_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
apiHubGateway,
createTime,
include,
includeAllResources,
profile,
riskAssessmentType,
scope,
totalDeployedResources,
totalMonitoredResources,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_security_monitoring_conditions_delete"
    values={[
        { label: 'organizations_security_monitoring_conditions_delete', value: 'organizations_security_monitoring_conditions_delete' }
    ]}
>
<TabItem value="organizations_security_monitoring_conditions_delete">

Delete a security monitoring condition.

```sql
DELETE FROM google.apigee.security_monitoring_conditions
WHERE organizations_id = '{{ organizations_id }}' --required
AND security_monitoring_conditions_id = '{{ security_monitoring_conditions_id }}' --required
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
</Tabs>
