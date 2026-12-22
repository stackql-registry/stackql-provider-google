--- 
title: security_profiles_v2
hide_title: false
hide_table_of_contents: false
keywords:
  - security_profiles_v2
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_profiles_v2 resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_profiles_v2</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_profiles_v2" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.security_profiles_v2" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_security_profiles_v2_get"
    values={[
        { label: 'organizations_security_profiles_v2_get', value: 'organizations_security_profiles_v2_get' },
        { label: 'organizations_security_profiles_v2_list', value: 'organizations_security_profiles_v2_list' }
    ]}
>
<TabItem value="organizations_security_profiles_v2_get">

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
    <td>Identifier. Name of the security profile v2 resource. Format: organizations/&#123;org&#125;/securityProfilesV2/&#123;profile&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security profile creation.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the security profile.</td>
</tr>
<tr>
    <td><CopyableCode code="googleDefined" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the security profile is google defined.</td>
</tr>
<tr>
    <td><CopyableCode code="profileAssessmentConfigs" /></td>
    <td><code>object</code></td>
    <td>Required. The configuration for each assessment in this profile. Key is the name/id of the assessment.</td>
</tr>
<tr>
    <td><CopyableCode code="riskAssessmentType" /></td>
    <td><code>string</code></td>
    <td>Optional. The risk assessment type of the security profile. Defaults to ADVANCED_API_SECURITY. (RISK_ASSESSMENT_TYPE_UNSPECIFIED, APIGEE, API_HUB)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security profile update.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_security_profiles_v2_list">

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
    <td>Identifier. Name of the security profile v2 resource. Format: organizations/&#123;org&#125;/securityProfilesV2/&#123;profile&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security profile creation.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the security profile.</td>
</tr>
<tr>
    <td><CopyableCode code="googleDefined" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether the security profile is google defined.</td>
</tr>
<tr>
    <td><CopyableCode code="profileAssessmentConfigs" /></td>
    <td><code>object</code></td>
    <td>Required. The configuration for each assessment in this profile. Key is the name/id of the assessment.</td>
</tr>
<tr>
    <td><CopyableCode code="riskAssessmentType" /></td>
    <td><code>string</code></td>
    <td>Optional. The risk assessment type of the security profile. Defaults to ADVANCED_API_SECURITY. (RISK_ASSESSMENT_TYPE_UNSPECIFIED, APIGEE, API_HUB)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time of the security profile update.</td>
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
    <td><a href="#organizations_security_profiles_v2_get"><CopyableCode code="organizations_security_profiles_v2_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_profiles_v2_id"><code>security_profiles_v2_id</code></a></td>
    <td><a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>Get a security profile v2.</td>
</tr>
<tr>
    <td><a href="#organizations_security_profiles_v2_list"><CopyableCode code="organizations_security_profiles_v2_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>List security profiles v2.</td>
</tr>
<tr>
    <td><a href="#organizations_security_profiles_v2_create"><CopyableCode code="organizations_security_profiles_v2_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-security_profile_v2_id"><code>security_profile_v2_id</code></a></td>
    <td>Create a security profile v2.</td>
</tr>
<tr>
    <td><a href="#organizations_security_profiles_v2_patch"><CopyableCode code="organizations_security_profiles_v2_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_profiles_v2_id"><code>security_profiles_v2_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a security profile V2.</td>
</tr>
<tr>
    <td><a href="#organizations_security_profiles_v2_delete"><CopyableCode code="organizations_security_profiles_v2_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-security_profiles_v2_id"><code>security_profiles_v2_id</code></a></td>
    <td><a href="#parameter-risk_assessment_type"><code>risk_assessment_type</code></a></td>
    <td>Delete a security profile v2.</td>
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
<tr id="parameter-security_profiles_v2_id">
    <td><CopyableCode code="security_profiles_v2_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityProfilesV2Id)</td>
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
<tr id="parameter-security_profile_v2_id">
    <td><CopyableCode code="security_profile_v2_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityProfileV2Id)</td>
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
    defaultValue="organizations_security_profiles_v2_get"
    values={[
        { label: 'organizations_security_profiles_v2_get', value: 'organizations_security_profiles_v2_get' },
        { label: 'organizations_security_profiles_v2_list', value: 'organizations_security_profiles_v2_list' }
    ]}
>
<TabItem value="organizations_security_profiles_v2_get">

Get a security profile v2.

```sql
SELECT
name,
createTime,
description,
googleDefined,
profileAssessmentConfigs,
riskAssessmentType,
updateTime
FROM google.apigee.security_profiles_v2
WHERE organizations_id = '{{ organizations_id }}' -- required
AND security_profiles_v2_id = '{{ security_profiles_v2_id }}' -- required
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
<TabItem value="organizations_security_profiles_v2_list">

List security profiles v2.

```sql
SELECT
name,
createTime,
description,
googleDefined,
profileAssessmentConfigs,
riskAssessmentType,
updateTime
FROM google.apigee.security_profiles_v2
WHERE organizations_id = '{{ organizations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_security_profiles_v2_create"
    values={[
        { label: 'organizations_security_profiles_v2_create', value: 'organizations_security_profiles_v2_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_security_profiles_v2_create">

Create a security profile v2.

```sql
INSERT INTO google.apigee.security_profiles_v2 (
data__description,
data__name,
data__profileAssessmentConfigs,
data__riskAssessmentType,
organizations_id,
security_profile_v2_id
)
SELECT 
'{{ description }}',
'{{ name }}',
'{{ profileAssessmentConfigs }}',
'{{ riskAssessmentType }}',
'{{ organizations_id }}',
'{{ security_profile_v2_id }}'
RETURNING
name,
createTime,
description,
googleDefined,
profileAssessmentConfigs,
riskAssessmentType,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_profiles_v2
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_profiles_v2 resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the security profile.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Name of the security profile v2 resource. Format: organizations/{org}/securityProfilesV2/{profile}
    - name: profileAssessmentConfigs
      value: "{{ profileAssessmentConfigs }}"
      description: |
        Required. The configuration for each assessment in this profile. Key is the name/id of the assessment.
    - name: riskAssessmentType
      value: "{{ riskAssessmentType }}"
      description: |
        Optional. The risk assessment type of the security profile. Defaults to ADVANCED_API_SECURITY.
      valid_values: ['RISK_ASSESSMENT_TYPE_UNSPECIFIED', 'APIGEE', 'API_HUB']
    - name: security_profile_v2_id
      value: "{{ security_profile_v2_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_security_profiles_v2_patch"
    values={[
        { label: 'organizations_security_profiles_v2_patch', value: 'organizations_security_profiles_v2_patch' }
    ]}
>
<TabItem value="organizations_security_profiles_v2_patch">

Update a security profile V2.

```sql
UPDATE google.apigee.security_profiles_v2
SET 
data__description = '{{ description }}',
data__name = '{{ name }}',
data__profileAssessmentConfigs = '{{ profileAssessmentConfigs }}',
data__riskAssessmentType = '{{ riskAssessmentType }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND security_profiles_v2_id = '{{ security_profiles_v2_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
description,
googleDefined,
profileAssessmentConfigs,
riskAssessmentType,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="organizations_security_profiles_v2_delete"
    values={[
        { label: 'organizations_security_profiles_v2_delete', value: 'organizations_security_profiles_v2_delete' }
    ]}
>
<TabItem value="organizations_security_profiles_v2_delete">

Delete a security profile v2.

```sql
DELETE FROM google.apigee.security_profiles_v2
WHERE organizations_id = '{{ organizations_id }}' --required
AND security_profiles_v2_id = '{{ security_profiles_v2_id }}' --required
AND risk_assessment_type = '{{ risk_assessment_type }}'
;
```
</TabItem>
</Tabs>
